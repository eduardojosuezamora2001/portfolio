import { useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import ArrowLeft01Icon from "@hugeicons/core-free-icons/ArrowLeft01Icon"
import { ProjectCover } from "@/components/project-cover"
import { Button } from "@/components/ui/button"
import type { Project, ProjectMedia } from "@/data/portfolio"
import { useLocale } from "@/lib/locale"

function getMedia(project: Project): ProjectMedia[] {
  const media: ProjectMedia[] = project.gallery?.length ? [...project.gallery] : []
  if (!media.length && project.image) {
    media.push({
      type: "image",
      src: project.image,
      alt: {
        es: `Vista principal de ${project.title.es}`,
        en: `Main view of ${project.title.en}`,
      },
    })
  }
  if (project.video && !media.some((item) => item.src === project.video)) {
    media.push({
      type: "video",
      src: project.video,
      poster: project.image,
      alt: {
        es: `Video de ${project.title.es}`,
        en: `Video of ${project.title.en}`,
      },
    })
  }
  return media
}

export function ProjectGallery({ project }: { project: Project }) {
  const { t, localize } = useLocale()
  const media = getMedia(project)
  const [selected, setSelected] = useState(0)
  const [failedVideo, setFailedVideo] = useState<string>()
  const count = media.length
  const current = media[selected]

  if (!current) {
    return (
      <div className="project-gallery-fallback">
        <ProjectCover project={project} />
      </div>
    )
  }

  function go(direction: -1 | 1) {
    setSelected((index) => (index + direction + count) % count)
  }

  function preview(item: ProjectMedia, alt = "") {
    const src = item.type === "image" ? item.src : item.poster
    return src ? (
      <img src={src} alt={alt} loading="lazy" decoding="async" />
    ) : (
      <span className="project-gallery-video-placeholder" aria-hidden="true">
        ▶
      </span>
    )
  }

  return (
    <section
      className="project-gallery"
      aria-label={t(
        `Galería de ${project.title.es}`,
        `${project.title.en} gallery`
      )}
      onKeyDown={(event) => {
        if (event.target instanceof HTMLVideoElement || count < 2) return
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault()
          go(event.key === "ArrowLeft" ? -1 : 1)
        }
      }}
    >
      <div className="project-gallery-grid" data-single={count === 1}>
        {count > 1 ? (
          <div
            className="project-gallery-thumbs"
            aria-label={t("Seleccionar contenido", "Select media")}
          >
            {media.map((item, index) => (
              <button
                key={`${item.src}-${index}`}
                type="button"
                className="project-gallery-thumb"
                aria-label={t(
                  `Ver elemento ${index + 1} de ${count}: ${item.alt.es}`,
                  `View item ${index + 1} of ${count}: ${item.alt.en}`
                )}
                aria-current={index === selected ? "true" : undefined}
                onClick={() => setSelected(index)}
              >
                {preview(item)}
                {item.type === "video" ? (
                  <span className="project-gallery-play" aria-hidden="true">
                    ▶
                  </span>
                ) : null}
              </button>
            ))}
          </div>
        ) : null}

        <div className="project-gallery-stage">
          {current.type === "image" ? (
            <img
              key={current.src}
              className="project-gallery-image"
              src={current.src}
              alt={localize(current.alt)}
              decoding="async"
            />
          ) : failedVideo === current.src ? (
            <div className="project-gallery-video-error" role="status">
              <p>
                {t(
                  "No se pudo reproducir el video.",
                  "The video could not be played."
                )}
              </p>
              <Button
                variant="outline"
                render={
                  <a
                    href={current.src}
                    target="_blank"
                    rel="noopener noreferrer"
                  />
                }
                nativeButton={false}
              >
                {t("Abrir video", "Open video")}
              </Button>
            </div>
          ) : (
            <video
              key={current.src}
              src={current.src}
              poster={current.poster}
              controls
              preload="none"
              aria-label={localize(current.alt)}
              onError={() => setFailedVideo(current.src)}
            />
          )}
          {count > 1 ? (
            <div className="project-gallery-arrows">
              <Button
                variant="default"
                size="icon-lg"
                aria-label={t("Anterior", "Previous")}
                onClick={() => go(-1)}
              >
                <HugeiconsIcon icon={ArrowLeft01Icon} aria-hidden="true" />
              </Button>
              <Button
                variant="default"
                size="icon-lg"
                aria-label={t("Siguiente", "Next")}
                onClick={() => go(1)}
              >
                <HugeiconsIcon
                  icon={ArrowLeft01Icon}
                  className="project-gallery-arrow-next"
                  aria-hidden="true"
                />
              </Button>
            </div>
          ) : null}
        </div>
      </div>
      {count > 1 ? (
        <p className="project-gallery-caption" aria-live="polite">
          <span>
            {selected + 1} / {count}
          </span>
          <span>{localize(current.alt)}</span>
        </p>
      ) : null}
    </section>
  )
}
