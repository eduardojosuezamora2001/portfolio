import { Link } from "react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import ArrowUpRight01Icon from "@hugeicons/core-free-icons/ArrowUpRight01Icon"
import type { Project } from "@/data/portfolio"
import { TechnologyBadge } from "@/components/technology-badge"
import { ProjectCover } from "@/components/project-cover"
import { useLocale } from "@/lib/locale"
import { cn } from "@/lib/utils"

export function ProjectCard({
  project,
  compact = false,
}: {
  project: Project
  compact?: boolean
}) {
  const { t, localize } = useLocale()
  return (
    <article className={cn("project-card", compact && "project-card-compact")}>
      <Link to={`/project/${project.id}`} className="project-card-link">
        <ProjectCover project={project} />
        <div className="project-card-info">
          <div className="project-card-heading">
            <h3>{localize(project.title)}</h3>
            <HugeiconsIcon icon={ArrowUpRight01Icon} size={18} />
          </div>
          <p>{localize(project.summary)}</p>
          <div className="project-card-meta">
            <span
              className="project-card-stack"
              aria-label={t("Tecnologías utilizadas", "Technologies used")}
            >
              {project.stack.map((technology) => (
                <TechnologyBadge key={technology} technology={technology} />
              ))}
            </span>
            <span>{project.demo ? t("Demo", "Demo") : project.year}</span>
          </div>
        </div>
      </Link>
    </article>
  )
}
