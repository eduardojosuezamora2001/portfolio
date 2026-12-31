import LinkSquare01Icon from "@hugeicons/core-free-icons/LinkSquare01Icon"
import { useEffect, useRef, useState } from "react"
import { Link, useParams } from "react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import ArrowLeft01Icon from "@hugeicons/core-free-icons/ArrowLeft01Icon"
import GithubIcon from "@hugeicons/core-free-icons/GithubIcon"
import { Tabs } from "@base-ui/react/tabs"
import Share08Icon from "@hugeicons/core-free-icons/Share08Icon"
import { ProjectGallery } from "@/components/project-gallery"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { TechnologyBadge } from "@/components/technology-badge"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import { InputGroup, InputGroupInput } from "@/components/ui/input-group"
import { projects, profile } from "@/data/portfolio"
import { useLocale } from "@/lib/locale"
import { DemoCredentials } from "@/components/demo-credentials"
import "./projects.css"

function InteractiveProject({ src, title }: { src: string; title: string }) {
  const frame = useRef<HTMLIFrameElement>(null)

  useEffect(() => {
    // The embedded viewer asks the host to expand on browsers without native fullscreen.
    function onMessage(event: MessageEvent) {
      const element = frame.current
      if (
        !element ||
        event.origin !== window.location.origin ||
        event.source !== element.contentWindow
      )
        return
      const action = event.data?.gym
      if (action !== "expand" && action !== "close") return
      const expanded =
        action === "expand" && !element.classList.contains("is-expanded")
      element.classList.toggle("is-expanded", expanded)
      element.contentWindow?.postMessage(
        { gym: "expanded", value: expanded },
        window.location.origin
      )
    }
    window.addEventListener("message", onMessage)
    return () => window.removeEventListener("message", onMessage)
  }, [])

  return (
    <iframe
      ref={frame}
      className="project-interactive"
      title={title}
      src={src}

      allowFullScreen
    />
  )
}

export default function ProjectPage() {
  const { id } = useParams()
  const { t, localize } = useLocale()
  const project = projects.find((item) => item.id === id)
  const [copyState, setCopyState] = useState<{
    id: string
    status: "copied" | "error"
  }>({ id: "", status: "copied" })

  if (!project) {
    return (
      <div className="projects-page">
        <header className="page-header">
          <h1>{t("Proyecto no encontrado", "Project not found")}</h1>
        </header>
        <Empty className="projects-empty">
          <EmptyHeader>
            <EmptyTitle>
              {t(
                "Este proyecto no está disponible",
                "This project is unavailable"
              )}
            </EmptyTitle>
            <EmptyDescription>
              {t(
                "Puede que el enlace haya cambiado. Encuentra el resto de proyectos en el catálogo.",
                "The link may have changed. Explore the remaining projects in the catalog."
              )}
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button render={<Link to="/projects" />} nativeButton={false}>
              {t("Explorar proyectos", "Browse projects")}
            </Button>
          </EmptyContent>
        </Empty>
      </div>
    )
  }

  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
  const shared = copyState.id === project.id ? copyState.status : null

  async function copyLink() {
    if (!project) return
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopyState({ id: project.id, status: "copied" })
    } catch {
      setCopyState({ id: project.id, status: "error" })
    }
  }

  return (
    <div className="project-detail-page">
      <div className="project-detail-back">
        <Button
          variant="ghost"
          render={<Link to="/projects" />}
          nativeButton={false}
        >
          <HugeiconsIcon
            icon={ArrowLeft01Icon}
            data-icon="inline-start"
            aria-hidden="true"
          />
          {t("Todos los proyectos", "All projects")}
        </Button>
      </div>
      {project.interactiveUrl ? (
        <InteractiveProject
          key={project.id}
          title={t(
            `Vista interactiva de ${project.title.es}`,
            `Interactive preview of ${project.title.en}`
          )}
          src={project.interactiveUrl}
        />
      ) : (
        <ProjectGallery key={project.id} project={project} />
      )}
      <article className="project-detail-main">
        <header className="project-detail-heading">
          <div className="project-detail-meta">
            <span>
              {project.category === "tools"
                ? t("Herramientas", "Tools")
                : project.category === "fullstack"
                  ? "Full stack"
                  : "Frontend"}
            </span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            {project.demo ? (
              <Badge variant="secondary">
                {t("Proyecto de ejemplo", "Example project")}
              </Badge>
            ) : null}
          </div>
          <h1>{localize(project.title)}</h1>
          <p>{localize(project.summary)}</p>
        </header>

        <div className="project-detail-author-row">
          <Link className="project-detail-author" to="/">
            <Avatar size="lg">
              {profile.avatar ? (
                <AvatarImage src={profile.avatar} alt="" />
              ) : null}
              <AvatarFallback>{initials}</AvatarFallback>
            </Avatar>
            <div>
              <span>{profile.name}</span>
              <small>{localize(profile.role)}</small>
            </div>
          </Link>
          <div className="project-detail-actions">
            {project.repoUrl ? (
              <Button
                variant="secondary"
                render={
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
                size="lg"
              >
                <HugeiconsIcon
                  icon={GithubIcon}
                  data-icon="inline-start"
                  aria-hidden="true"
                />
                {t("Código", "Source")}
              </Button>
            ) : null}
            <Button
              variant="secondary"
              size="lg"
              onClick={() => {
                void copyLink()
              }}
            >
              <HugeiconsIcon
                icon={Share08Icon}
                data-icon="inline-start"
                aria-hidden="true"
              />
              {shared === "copied"
                ? t("Enlace copiado", "Link copied")
                : t("Compartir", "Share")}
            </Button>
          </div>
        </div>
        <p className="sr-only" role="status">
          {shared === "copied"
            ? t("Enlace copiado al portapapeles", "Link copied to clipboard")
            : ""}
        </p>
        {shared === "error" ? (
          <div className="project-detail-share-fallback">
            <label htmlFor="project-share-url">
              {t(
                "Copia este enlace para compartir el proyecto:",
                "Copy this link to share the project:"
              )}
            </label>
            <InputGroup>
              <InputGroupInput
                id="project-share-url"
                value={window.location.href}
                readOnly
                onFocus={(event) => event.target.select()}
              />
            </InputGroup>
          </div>
        ) : null}

        <Tabs.Root key={project.id} defaultValue="info">
          <Tabs.List
            className="project-detail-tabs"
            aria-label={t("Detalles del proyecto", "Project details")}
          >
            <Tabs.Tab value="info">{t("Información", "Information")}</Tabs.Tab>
            <Tabs.Tab value="access">{t("Ver página", "View site")}</Tabs.Tab>
          </Tabs.List>
          <Tabs.Panel value="info">
            <section
              className="project-detail-description"
              aria-labelledby="project-description-title"
            >
              <h2 id="project-description-title">
                {t("Acerca del proyecto", "About this project")}
              </h2>
              <p>{localize(project.description)}</p>
              <ul
                className="project-features"
                aria-label={t("Funciones principales", "Key features")}
              >
                {project.features.map(({ title, detail }) => (
                  <li key={title.en}>
                    <strong>{localize(title)}.</strong> {localize(detail)}
                  </li>
                ))}
              </ul>
              <div
                className="project-detail-stack"
                aria-label={t("Tecnologías utilizadas", "Technologies used")}
              >
                {project.stack.map((technology) => (
                  <TechnologyBadge
                    key={technology}
                    technology={technology}
                    linked
                  />
                ))}
              </div>
            </section>

            <div className="project-detail-story">
              <section>
                <h2>{t("El desafío", "The challenge")}</h2>
                <p>{localize(project.challenge)}</p>
              </section>
              <section>
                <h2>{t("La solución", "The solution")}</h2>
                <p>{localize(project.solution)}</p>
              </section>
              <section>
                <h2>{t("Lo que aprendí", "What I learned")}</h2>
                <p>{localize(project.learnings)}</p>
              </section>
            </div>
          </Tabs.Panel>
          <Tabs.Panel value="access">
            {project.id === "tico-app" ? (
              <section
                className="project-detail-description"
                aria-labelledby="tico-access"
              >
                <h2 id="tico-access">
                  {t("TicoApp en línea", "TicoApp online")}
                </h2>
                <Button
                  className="mt-4"
                  nativeButton={false}
                  render={
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  {t("Abrir aplicación", "Open app")}
                  <HugeiconsIcon
                    icon={LinkSquare01Icon}
                    data-icon="inline-end"
                    aria-hidden="true"
                  />
                </Button>
                <h3 className="mt-6 font-semibold">
                  {t("Demo interactiva", "Interactive demo")}
                </h3>
                <p>
                  {t(
                    "Entrá sin cuenta. La demo usa comercios y ventas ficticias y se reinicia al recargar la página.",
                    "No account required. The Spanish demo uses fictional stores and sales. Reload to reset it."
                  )}
                </p>
                <ol className="mt-4 list-decimal space-y-2 pl-5 text-sm leading-relaxed">
                  <li>
                    {t(
                      "Cliente: abrí Café Niebla, agregá un producto y enviá el pedido para retirar.",
                      "Customer: open Café Niebla, add an item and send a pickup order."
                    )}
                  </li>
                  <li>
                    {t(
                      "Comerciante: en Mi negocio, aceptá el pedido y marcalo como listo. Consultá el código en Mis pedidos y volvé al negocio para verificarlo.",
                      "Merchant: in Mi negocio, accept the order and mark it ready. Find the pickup code in Mis pedidos and return to the shop to verify it."
                    )}
                  </li>
                  <li>
                    {t(
                      "Soporte: enviá una consulta desde Mensajes y respondela en Administración, en la barra inferior.",
                      "Support: send a question from Mensajes and reply from Administración in the bottom bar."
                    )}
                  </li>
                </ol>
                <Button
                  variant="secondary"
                  className="mt-5"
                  nativeButton={false}
                  render={
                    <a
                      href={project.interactiveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    />
                  }
                >
                  {t("Abrir demo de TicoApp", "Open TicoApp demo")}
                  <HugeiconsIcon
                    icon={LinkSquare01Icon}
                    data-icon="inline-end"
                    aria-hidden="true"
                  />
                </Button>
              </section>
            ) : (
              <DemoCredentials project={project} />
            )}
          </Tabs.Panel>
        </Tabs.Root>
      </article>
    </div>
  )
}
