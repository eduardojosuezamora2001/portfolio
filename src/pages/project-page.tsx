import { useEffect, useRef, useState } from "react"
import { Link, useParams } from "react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import ArrowDown01Icon from "@hugeicons/core-free-icons/ArrowDown01Icon"
import ArrowLeft01Icon from "@hugeicons/core-free-icons/ArrowLeft01Icon"
import GithubIcon from "@hugeicons/core-free-icons/GithubIcon"
import LinkSquare01Icon from "@hugeicons/core-free-icons/LinkSquare01Icon"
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
import "./projects.css"

// Labels map to the role controls in the Spanish standalone demos.
const demoAccounts: Record<
  string,
  { controls: string; roles: [string, string][] }
> = {
  "edu-mentor": {
    controls: ".edu-modes button",
    roles: [
      ["Docente", "Teacher"],
      ["Estudiante", "Student"],
    ],
  },
  "barber-shop": {
    controls: ".demo-strip nav button",
    roles: [
      ["Mi cuenta", "Customer"],
      ["Barbero", "Barber"],
      ["Encargado", "Manager"],
      ["Administración", "Administration"],
    ],
  },
  "force-gym": {
    controls: "nav button[data-screen]",
    roles: [
      ["Recepción", "Front desk"],
      ["Miembro", "Member"],
      ["Entrenador", "Trainer"],
      ["Administración", "Administration"],
    ],
  },
}

function InteractiveProject({
  id,
  src,
  title,
}: {
  id: string
  src: string
  title: string
}) {
  const { t } = useLocale()
  const accounts = demoAccounts[id]
  const [ready, setReady] = useState(false)
  const [unavailable, setUnavailable] = useState(false)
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

  function enterDemo(role: string) {
    const viewer = frame.current
    const buttons =
      viewer?.contentDocument?.querySelectorAll<HTMLButtonElement>(
        accounts.controls
      )
    const target = Array.from(buttons ?? []).find(
      (button) => button.textContent?.trim() === role
    )
    setUnavailable(!target)
    if (!viewer || !target) return
    target.click()
    viewer.focus({ preventScroll: true })
    viewer.scrollIntoView({
      block: "center",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    })
  }

  return (
    <>
      {accounts && (
        <section
          className="demo-accounts"
          aria-labelledby="demo-accounts-title"
        >
          <div>
            <h2 id="demo-accounts-title">
              {t("Cuentas demo", "Demo accounts")}
            </h2>
            <p>
              {t(
                "Elige un perfil para entrar sin contraseña. Los datos son ficticios y se reinician al recargar.",
                "Choose a profile to enter without a password. The sample data resets on reload."
              )}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {accounts.roles.map(([role, english]) => (
              <Button
                key={role}
                variant="secondary"
                disabled={!ready}
                onClick={() => enterDemo(role)}
                aria-controls="project-preview"
              >
                {t(role, english)}
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  data-icon="inline-end"
                  aria-hidden="true"
                />
              </Button>
            ))}
          </div>
          {unavailable && (
            <p role="alert">
              {t(
                "Usa el menú de la demo para cambiar de perfil.",
                "Use the demo menu to switch profiles."
              )}
            </p>
          )}
        </section>
      )}
      <iframe
        id="project-preview"
        ref={frame}
        className="project-interactive"
        title={title}
        src={src}
        onLoad={() => setReady(true)}
        allowFullScreen
      />
    </>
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
          id={project.id}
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
            {project.liveUrl ? (
              <Button
                render={
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
                size="lg"
              >
                <HugeiconsIcon
                  icon={LinkSquare01Icon}
                  data-icon="inline-start"
                  aria-hidden="true"
                />
                {t("Abrir aplicación", "Open app")}
              </Button>
            ) : null}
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
      </article>
    </div>
  )
}
