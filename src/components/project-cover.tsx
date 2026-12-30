import { useState } from "react"
import type { Project } from "@/data/portfolio"
import { useLocale } from "@/lib/locale"
import { cn } from "@/lib/utils"

export function ProjectCover({
  project,
  className,
}: {
  project: Project
  className?: string
}) {
  const { t, localize } = useLocale()
  const [failedImage, setFailedImage] = useState<string>()
  const category =
    project.category === "fullstack"
      ? "Full stack"
      : project.category === "tools"
        ? t("Herramienta", "Tool")
        : "Frontend"
  if (project.image && failedImage !== project.image)
    return (
      <div className={cn("project-cover", className)}>
        <img
          src={project.image}
          alt={t(
            `Vista previa de ${project.title.es}`,
            `${project.title.en} preview`
          )}
          loading="lazy"
          decoding="async"
          width={800}
          height={450}
          onError={() => setFailedImage(project.image)}
        />
        <span className="cover-type">{category}</span>
      </div>
    )
  return (
    <div
      className={cn(
        "project-cover grid place-items-center bg-muted",
        className
      )}
    >
      <strong>{localize(project.title)}</strong>
      <span className="cover-type">{category}</span>
    </div>
  )
}
