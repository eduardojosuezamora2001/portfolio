import { useEffect, useRef, useState } from "react"
import {
  getDocument,
  GlobalWorkerOptions,
  type PDFDocumentLoadingTask,
  type PDFDocumentProxy,
  type RenderTask,
} from "pdfjs-dist"
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import { Skeleton } from "@/components/ui/skeleton"
import { profile } from "@/data/portfolio"
import { useLocale } from "@/lib/locale"
import "./documents.css"

GlobalWorkerOptions.workerSrc = pdfWorkerUrl

type DocumentState =
  | { status: "loading" }
  | { status: "ready"; url: string; pdf: PDFDocumentProxy }
  | { status: "error" }

function PdfPage({
  pdf,
  pageNumber,
  retry,
}: {
  pdf: PDFDocumentProxy
  pageNumber: number
  retry: () => void
}) {
  const { t } = useLocale()
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const renderTaskRef = useRef<RenderTask | null>(null)
  const [width, setWidth] = useState(0)
  const [rendered, setRendered] = useState<{
    status: "loading" | "ready" | "error"
    text: string
  }>({ status: "loading", text: "" })

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    let measuredWidth = 0
    const observer = new ResizeObserver(([entry]) => {
      const nextWidth = Math.max(1, Math.floor(entry.contentRect.width))
      if (nextWidth === measuredWidth) return
      measuredWidth = nextWidth
      setRendered({ status: "loading", text: "" })
      setWidth(nextWidth)
    })
    observer.observe(container)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!width) return
    let cancelled = false
    let activeTask: RenderTask | undefined

    async function renderPage() {
      try {
        // Wait for cancellation before reusing a canvas after a resize.
        const previousTask = renderTaskRef.current
        previousTask?.cancel()
        await previousTask?.promise.catch(() => undefined)
        const canvas = canvasRef.current
        if (cancelled || !canvas) return

        const page = await pdf.getPage(pageNumber)
        if (cancelled) return
        const unscaledViewport = page.getViewport({ scale: 1 })
        const viewport = page.getViewport({
          scale: width / unscaledViewport.width,
        })
        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2)
        const context = canvas.getContext("2d", { alpha: false })
        if (!context) throw new Error("Canvas is unavailable")

        canvas.width = Math.floor(viewport.width * pixelRatio)
        canvas.height = Math.floor(viewport.height * pixelRatio)
        canvas.style.aspectRatio = `${viewport.width} / ${viewport.height}`
        activeTask = page.render({
          canvas,
          canvasContext: context,
          viewport,
          transform:
            pixelRatio === 1 ? undefined : [pixelRatio, 0, 0, pixelRatio, 0, 0],
        })
        renderTaskRef.current = activeTask
        const [, textContent] = await Promise.all([
          activeTask.promise,
          page.getTextContent().catch(() => ({ items: [] })),
        ])
        if (cancelled) return
        const text = textContent.items
          .map((item) =>
            "str" in item ? `${item.str}${item.hasEOL ? "\n" : " "}` : ""
          )
          .join("")
        setRendered({ status: "ready", text })
      } catch {
        if (!cancelled) setRendered({ status: "error", text: "" })
      }
    }

    void renderPage()
    return () => {
      cancelled = true
      activeTask?.cancel()
    }
  }, [pdf, pageNumber, width])

  return (
    <>
      <div
        className="doc-pdf-paper"
        ref={containerRef}
        aria-busy={rendered.status === "loading"}
        data-rendered={rendered.status === "ready" ? "true" : "false"}
      >
        <canvas
          ref={canvasRef}
          className="doc-pdf-canvas"
          width={595}
          height={842}
          role="img"
          aria-label={t(
            `Página ${pageNumber} de ${pdf.numPages} del currículum`,
            `Résumé page ${pageNumber} of ${pdf.numPages}`
          )}
          hidden={rendered.status === "error"}
        />
        {rendered.status === "loading" ? (
          <p className="doc-pdf-render-status" role="status">
            {t("Preparando página…", "Preparing page…")}
          </p>
        ) : null}
        {rendered.status === "error" ? (
          <Empty>
            <EmptyHeader>
              <EmptyTitle>
                {t(
                  "No se pudo mostrar esta página",
                  "This page could not be displayed"
                )}
              </EmptyTitle>
              <EmptyDescription>
                {t(
                  "Puedes reintentar o abrir el PDF original.",
                  "Try again or open the original PDF."
                )}
              </EmptyDescription>
            </EmptyHeader>
            <Button variant="secondary" onClick={retry}>
              {t("Reintentar", "Try again")}
            </Button>
          </Empty>
        ) : null}
      </div>
      {rendered.text.trim() ? (
        <details className="doc-pdf-text">
          <summary>
            {t("Leer el texto de esta página", "Read this page as text")}
          </summary>
          <div>{rendered.text}</div>
        </details>
      ) : null}
    </>
  )
}

export default function CvPage() {
  const { t } = useLocale()
  const [document, setDocument] = useState<DocumentState>({ status: "loading" })
  const [attempt, setAttempt] = useState(0)
  const [pageNumber, setPageNumber] = useState(1)

  useEffect(() => {
    const controller = new AbortController()
    let objectUrl: string | undefined
    let loadingTask: PDFDocumentLoadingTask | undefined

    async function loadDocument() {
      try {
        const response = await fetch(profile.cvUrl, {
          signal: controller.signal,
        })
        if (!response.ok) throw new Error("Document unavailable")
        const contentType = response.headers
          .get("content-type")
          ?.split(";")[0]
          .trim()
        if (
          contentType !== "application/pdf" &&
          contentType !== "application/octet-stream"
        ) {
          throw new Error("Unexpected document type")
        }
        const blob = await response.blob()
        const signature = await blob.slice(0, 5).text()
        if (signature !== "%PDF-") throw new Error("Invalid PDF document")
        const data = new Uint8Array(await blob.arrayBuffer())
        if (controller.signal.aborted) return
        objectUrl = URL.createObjectURL(
          new Blob([blob], { type: "application/pdf" })
        )
        loadingTask = getDocument({ data })
        const pdf = await loadingTask.promise
        if (controller.signal.aborted) return
        setDocument({ status: "ready", url: objectUrl, pdf })
      } catch {
        if (!controller.signal.aborted) setDocument({ status: "error" })
      }
    }

    void loadDocument()
    return () => {
      controller.abort()
      if (objectUrl) URL.revokeObjectURL(objectUrl)
      void loadingTask?.destroy().catch(() => undefined)
    }
  }, [attempt])

  function retry() {
    setDocument({ status: "loading" })
    setPageNumber(1)
    setAttempt((value) => value + 1)
  }

  return (
    <div className="doc-page">
      <header className="doc-heading doc-heading-with-actions">
        <div>
          <h1>{t("Mi currículum", "My résumé")}</h1>
          <p>
            {t(
              "Perfil, tecnologías y proyecto destacado en español e inglés.",
              "Profile, technology stack and featured project in Spanish and English."
            )}
          </p>
        </div>
        {document.status === "ready" ? (
          <div className="doc-inline">
            <Button
              variant="outline"
              nativeButton={false}
              render={
                <a
                  href={document.url}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              }
            >
              {t("Abrir PDF", "Open PDF")}
            </Button>
            <Button
              nativeButton={false}
              render={
                <a
                  href={document.url}
                  download={`${profile.name.replaceAll(" ", "-")}-CV.pdf`}
                />
              }
            >
              {t("Descargar CV", "Download résumé")}
            </Button>
          </div>
        ) : null}
      </header>


      {document.status === "loading" ? (
        <div className="doc-pdf-loading" role="status">
          <p>{t("Cargando documento…", "Loading document…")}</p>
          <Skeleton className="h-96 w-full" />
        </div>
      ) : document.status === "ready" ? (
        <>
          <section
            className="doc-pdf-viewer"
            aria-label={t("Visor de currículum", "Résumé viewer")}
          >
            <nav
              className="doc-pdf-toolbar"
              aria-label={t("Páginas del documento", "Document pages")}
            >
              <Button
                variant="secondary"
                disabled={pageNumber <= 1}
                onClick={() => setPageNumber((page) => page - 1)}
              >
                {t("Anterior", "Previous")}
              </Button>
              <span aria-live="polite">
                {t("Página", "Page")} {pageNumber} / {document.pdf.numPages}
              </span>
              <Button
                variant="secondary"
                disabled={pageNumber >= document.pdf.numPages}
                onClick={() => setPageNumber((page) => page + 1)}
              >
                {t("Siguiente", "Next")}
              </Button>
            </nav>
            <div className="doc-pdf-stage">
              <PdfPage
                key={`${attempt}-${pageNumber}`}
                pdf={document.pdf}
                pageNumber={pageNumber}
                retry={retry}
              />
            </div>
          </section>
          <p className="doc-note">
            {t(
              "También puedes abrir el PDF original o descargarlo con los botones de arriba.",
              "You can also open the original PDF or download it using the buttons above."
            )}
          </p>
        </>
      ) : (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>
              {t(
                "No se pudo cargar el currículum",
                "The résumé could not be loaded"
              )}
            </EmptyTitle>
            <EmptyDescription>
              {t(
                "El documento no está disponible en este momento. Inténtalo de nuevo.",
                "The document is currently unavailable. Please try again."
              )}
            </EmptyDescription>
          </EmptyHeader>
          <Button variant="secondary" onClick={retry}>
            {t("Reintentar", "Try again")}
          </Button>
        </Empty>
      )}
    </div>
  )
}
