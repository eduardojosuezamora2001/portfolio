import { TechnologyBadge } from "@/components/technology-badge"
import { projects, technologyGroups } from "@/data/portfolio"
import { useLocale } from "@/lib/locale"

const usedTechnologies = new Set(projects.flatMap((project) => project.stack))

export function TechnologyStack() {
  const { localize } = useLocale()
  return (
    <dl className="technology-stack">
      {technologyGroups.map(({ category, items }) => (
        <div className="technology-group" key={category.en}>
          <dt>{localize(category)}</dt>
          <dd>
            {items.map((tech) => (
              <TechnologyBadge
                key={tech}
                technology={tech}
                linked={usedTechnologies.has(tech)}
                showArrow
              />
            ))}
          </dd>
        </div>
      ))}
    </dl>
  )
}
