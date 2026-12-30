import { Link, NavLink } from "react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import ArrowRight01Icon from "@hugeicons/core-free-icons/ArrowRight01Icon"
import Mail01Icon from "@hugeicons/core-free-icons/Mail01Icon"
import File01Icon from "@hugeicons/core-free-icons/File01Icon"
import CodeIcon from "@hugeicons/core-free-icons/CodeIcon"
import ArrowUpRight01Icon from "@hugeicons/core-free-icons/ArrowUpRight01Icon"
import { profile, projects } from "@/data/portfolio"
import { useLocale } from "@/lib/locale"
import { Button } from "@/components/ui/button"
import { TechnologyStack } from "@/components/technology-stack"
import { Identity } from "@/components/identity"
import { ProjectCard } from "@/components/project-card"

export default function HomePage() {
  const { t, localize } = useLocale()
  const featured = projects.filter((project) => project.featured).slice(0, 3)
  const remaining = projects.filter((project) => !featured.includes(project))
  return (
    <div className="channel-page">
      <div className="channel-banner">
        <div className="banner-copy">
          <p>
            {t("Ideas claras.", "Clear ideas.")}
            <br />
            {t("Código que funciona.", "Code that works.")}
          </p>
          <span>
            {t(
              "Un espacio para lo que me gusta construir.",
              "A space for the things I love to build."
            )}
          </span>
        </div>
        <div className="banner-art" aria-hidden="true">
          <div className="banner-code">
            <div className="code-window-top">
              <span />
              <span />
              <span />
              <span className="code-filename">hello.tsx</span>
            </div>
            <pre className="code-window-body">
              <code>
                <span>const developer = {"{"}</span>
                <span>
                  &nbsp; curiosity: <em>Infinity</em>,
                </span>
                <span>
                  &nbsp; coffee: <em>true</em>,
                </span>
                <span>
                  &nbsp; next: <em>'your idea'</em>
                </span>
                <span>{"}"};</span>
              </code>
            </pre>
          </div>
          <div className="banner-bracket">{"</>"}</div>
        </div>
      </div>
      <section className="channel-profile" aria-labelledby="channel-name">
        <Identity large />
        <div className="channel-profile-content">
          <div className="channel-title">
            <h1 id="channel-name">{profile.name}</h1>
          </div>
          <div className="channel-meta">
            <span>{localize(profile.role)}</span>
            <a className="hover:underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
          </div>
          <p className="channel-bio">{localize(profile.bio)}</p>
          <div className="channel-actions">
            <Button render={<Link to="/contact" />} nativeButton={false}>
              <HugeiconsIcon icon={Mail01Icon} data-icon="inline-start" />
              {t("Contacto", "Contact")}
            </Button>
            <Button
              variant="secondary"
              render={<Link to="/cv" />}
              nativeButton={false}
            >
              <HugeiconsIcon icon={File01Icon} data-icon="inline-start" />
              {t("Ver currículum", "View résumé")}
            </Button>
            <Link className="profile-more" to="/about">
              {t("Más sobre mí", "More about me")}
              <HugeiconsIcon icon={ArrowRight01Icon} size={16} />
            </Link>
          </div>
        </div>
      </section>
      <nav
        className="channel-tabs"
        aria-label={t("Secciones del portfolio", "Portfolio sections")}
      >
        <NavLink to="/" end>
          {t("Inicio", "Home")}
        </NavLink>
        <NavLink to="/projects">{t("Proyectos", "Projects")}</NavLink>
        <NavLink to="/certificates">{t("Formación", "Education")}</NavLink>
        <NavLink to="/about">{t("Sobre mí", "About")}</NavLink>
      </nav>
      <section className="home-section" aria-labelledby="featured-title">
        <div className="section-heading">
          <div>
            <h2 id="featured-title">
              {featured.length === 1
                ? t("Proyecto destacado", "Featured project")
                : t("Proyectos destacados", "Featured projects")}
            </h2>
            <p>
              {t(
                "De una idea a algo que puedes explorar.",
                "From an idea to something you can explore."
              )}
            </p>
          </div>
          {projects.length > 1 && (
            <Link className="text-link" to="/projects">
              {t("Ver todos", "View all")}
              <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
            </Link>
          )}
        </div>
        <div className="project-grid">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
      <section className="stack-section" aria-labelledby="stack-title">
        <div className="stack-intro">
          <HugeiconsIcon icon={CodeIcon} size={24} />
          <h2 id="stack-title">{t("Stack tecnológico", "Technology stack")}</h2>
        </div>
        <TechnologyStack />
      </section>
      {remaining.length > 0 && (
        <section className="home-section" aria-labelledby="more-title">
          <div className="section-heading">
            <h2 id="more-title">{t("Otros proyectos", "Other projects")}</h2>
          </div>
          <div className="project-grid">
            {remaining.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </section>
      )}
      <section className="contact-strip" aria-labelledby="contact-title">
        <div>
          <h2 id="contact-title">
            {t("¿Construimos algo juntos?", "Let’s build something together.")}
          </h2>
          <p>
            {t(
              "Una buena conversación puede ser el inicio de un gran proyecto.",
              "A good conversation can be the start of a great project."
            )}
          </p>
        </div>
        <Button render={<Link to="/contact" />} nativeButton={false}>
          {t("Hablemos", "Let’s talk")}
          <HugeiconsIcon icon={ArrowUpRight01Icon} data-icon="inline-end" />
        </Button>
      </section>
      {projects.some((project) => project.demo) ? (
        <p className="content-note">
          {t(
            "Este portfolio incluye contenido de ejemplo. Un espacio listo para contar tu historia.",
            "This portfolio includes sample content. A space ready to tell your story."
          )}
        </p>
      ) : null}
    </div>
  )
}
