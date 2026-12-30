import { parseAsString, parseAsStringLiteral, useQueryStates } from "nuqs"
import { HugeiconsIcon } from "@hugeicons/react"
import ArrowDown01Icon from "@hugeicons/core-free-icons/ArrowDown01Icon"
import Cancel01Icon from "@hugeicons/core-free-icons/Cancel01Icon"
import Search01Icon from "@hugeicons/core-free-icons/Search01Icon"
import Sorting05Icon from "@hugeicons/core-free-icons/Sorting05Icon"
import { Link } from "react-router"
import { ProjectCover } from "@/components/project-cover"
import { TechnologyBadge } from "@/components/technology-badge"
import { ProjectCard } from "@/components/project-card"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { projects } from "@/data/portfolio"
import { useLocale } from "@/lib/locale"
import "./projects.css"

const categories = ["all", "frontend", "fullstack", "tools"] as const
const sorts = ["featured", "newest", "name"] as const
const searchParsers = {
  q: parseAsString.withDefault(""),
  category: parseAsStringLiteral(categories).withDefault("all"),
  tech: parseAsString.withDefault("all"),
  sort: parseAsStringLiteral(sorts).withDefault("featured"),
}
const technologyOptions = [
  ...new Set(projects.flatMap((project) => project.stack)),
].sort()

function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase()
    .trim()
}

export default function ProjectsPage() {
  const { t, localize, locale } = useLocale()
  const [filters, setFilters] = useQueryStates(searchParsers, {
    history: "replace",
  })
  const query = normalize(filters.q)
  const hasFilters = Boolean(
    filters.q || filters.category !== "all" || filters.tech !== "all"
  )
  const categoryLabels = {
    all: t("Todos", "All"),
    frontend: "Frontend",
    fullstack: "Full stack",
    tools: t("Herramientas", "Tools"),
  }
  const sortLabels = {
    featured: t("Destacados primero", "Featured first"),
    newest: t("Más recientes", "Newest first"),
    name: t("Nombre: A–Z", "Name: A–Z"),
  }
  const visibleProjects = projects
    .filter((project) => {
      if (filters.category !== "all" && project.category !== filters.category)
        return false
      if (filters.tech !== "all" && !project.stack.includes(filters.tech))
        return false
      const searchable = [
        project.title.es,
        project.title.en,
        project.summary.es,
        project.summary.en,
        project.description.es,
        project.description.en,
        ...project.features.flatMap(({ title, detail }) => [
          title.es,
          title.en,
          detail.es,
          detail.en,
        ]),
        project.category,
        ...project.stack,
      ].join(" ")
      return !query || normalize(searchable).includes(query)
    })
    .sort((a, b) => {
      if (filters.sort === "name")
        return localize(a.title).localeCompare(localize(b.title), locale)
      if (filters.sort === "newest")
        return (
          b.year.localeCompare(a.year) ||
          localize(a.title).localeCompare(localize(b.title), locale)
        )
      return Number(b.featured) - Number(a.featured)
    })

  // When there is only one project, give it the full gallery width.
  if (projects.length === 1 && !hasFilters) {
    const project = projects[0]
    const details = `/project/${project.id}`
    return (
      <div className="projects-page">
        <header className="page-header projects-header">
          <h1>{t("Proyectos", "Projects")}</h1>
        </header>
        <article className="project-feature">
          <Link to={details} className="project-card-link">
            <ProjectCover project={project} />
          </Link>
          <div className="project-feature-info">
            <p className="project-detail-meta">{project.year}</p>
            <h2>
              <Link to={details}>{localize(project.title)}</Link>
            </h2>
            <p>{localize(project.summary)}</p>
            <div className="project-detail-stack">
              {project.stack.map((tech) => (
                <TechnologyBadge key={tech} technology={tech} />
              ))}
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                size="lg"
                render={<Link to={details} />}
                nativeButton={false}
              >
                {project.interactiveUrl
                  ? t("Ver demo", "Try without signing in")
                  : t("Ver proyecto", "View project")}
              </Button>
              {project.liveUrl && (
                <Button
                  variant="secondary"
                  size="lg"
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
                </Button>
              )}
            </div>
          </div>
        </article>
      </div>
    )
  }

  return (
    <div className="projects-page">
      <header className="page-header projects-header">
        <h1>{t("Proyectos", "Projects")}</h1>
        <p>
          {t(
            "Ideas que se convierten en interfaces. Explora el proceso detrás de cada proyecto.",
            "Ideas turned into interfaces. Explore the process behind each project."
          )}
        </p>
      </header>

      <div className="projects-filters">
        <div className="projects-category-scroll">
          <ToggleGroup
            aria-label={t("Categoría de proyecto", "Project category")}
            value={[filters.category]}
            onValueChange={(value) => {
              if (value[0])
                void setFilters(
                  { category: value[0] as typeof filters.category },
                  { history: "push" }
                )
            }}
            spacing={2}
          >
            {categories.map((category) => (
              <ToggleGroupItem key={category} value={category}>
                {categoryLabels[category]}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
        </div>

        <div className="projects-toolbar">
          <InputGroup className="projects-search">
            <InputGroupAddon>
              <HugeiconsIcon icon={Search01Icon} aria-hidden="true" />
            </InputGroupAddon>
            <InputGroupInput
              aria-label={t("Buscar entre proyectos", "Search projects")}
              placeholder={t(
                "Busca un proyecto o tecnología",
                "Find a project or technology"
              )}
              value={filters.q}
              onChange={(event) => {
                void setFilters({ q: event.target.value })
              }}
            />
            {filters.q ? (
              <InputGroupAddon align="inline-end">
                <InputGroupButton
                  size="icon-sm"
                  aria-label={t("Borrar búsqueda", "Clear search")}
                  onClick={() => {
                    void setFilters({ q: "" })
                  }}
                >
                  <HugeiconsIcon icon={Cancel01Icon} aria-hidden="true" />
                </InputGroupButton>
              </InputGroupAddon>
            ) : null}
          </InputGroup>

          <div className="projects-toolbar-actions">
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="secondary" size="lg" />}
              >
                {filters.tech === "all"
                  ? t("Tecnología", "Technology")
                  : filters.tech}
                <HugeiconsIcon
                  icon={ArrowDown01Icon}
                  data-icon="inline-end"
                  aria-hidden="true"
                />
              </DropdownMenuTrigger>
              <DropdownMenuContent className="min-w-48">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    {t("Filtrar por tecnología", "Filter by technology")}
                  </DropdownMenuLabel>
                  <DropdownMenuRadioGroup
                    value={filters.tech}
                    onValueChange={(value) => {
                      void setFilters(
                        { tech: String(value) },
                        { history: "push" }
                      )
                    }}
                  >
                    <DropdownMenuRadioItem value="all">
                      {t("Todas las tecnologías", "All technologies")}
                    </DropdownMenuRadioItem>
                    {technologyOptions.map((technology) => (
                      <DropdownMenuRadioItem
                        key={technology}
                        value={technology}
                      >
                        {technology}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
            <DropdownMenu>
              <DropdownMenuTrigger
                render={<Button variant="ghost" size="lg" />}
                aria-label={t("Ordenar proyectos", "Sort projects")}
              >
                <HugeiconsIcon
                  icon={Sorting05Icon}
                  data-icon="inline-start"
                  aria-hidden="true"
                />
                {sortLabels[filters.sort]}
              </DropdownMenuTrigger>
              <DropdownMenuContent className="min-w-48" align="end">
                <DropdownMenuGroup>
                  <DropdownMenuLabel>
                    {t("Ordenar proyectos", "Sort projects")}
                  </DropdownMenuLabel>
                  <DropdownMenuRadioGroup
                    value={filters.sort}
                    onValueChange={(value) => {
                      void setFilters(
                        { sort: value as typeof filters.sort },
                        { history: "push" }
                      )
                    }}
                  >
                    {sorts.map((sort) => (
                      <DropdownMenuRadioItem key={sort} value={sort}>
                        {sortLabels[sort]}
                      </DropdownMenuRadioItem>
                    ))}
                  </DropdownMenuRadioGroup>
                </DropdownMenuGroup>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      <div className="projects-results-meta">
        <p role="status" aria-live="polite">
          {visibleProjects.length}{" "}
          {visibleProjects.length === 1
            ? t("proyecto", "project")
            : t("proyectos", "projects")}
          {query
            ? ` · ${t("Resultados para", "Results for")} “${filters.q}”`
            : ""}
        </p>
        {hasFilters ? (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              void setFilters(
                { q: "", category: "all", tech: "all" },
                { history: "push" }
              )
            }}
          >
            {t("Limpiar filtros", "Clear filters")}
          </Button>
        ) : null}
      </div>

      {visibleProjects.length ? (
        <div className="project-grid projects-grid">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <Empty className="projects-empty">
          <EmptyHeader>
            <EmptyTitle>
              {t("No encontramos proyectos", "No projects found")}
            </EmptyTitle>
            <EmptyDescription>
              {t(
                "Prueba otra búsqueda o elimina los filtros para explorar todos los proyectos.",
                "Try a different search or clear the filters to explore every project."
              )}
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button
              onClick={() => {
                void setFilters(
                  { q: "", category: "all", tech: "all" },
                  { history: "push" }
                )
              }}
            >
              {t("Ver todos los proyectos", "Show all projects")}
            </Button>
          </EmptyContent>
        </Empty>
      )}
    </div>
  )
}
