import { Link } from "react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import ArrowUpRight01Icon from "@hugeicons/core-free-icons/ArrowUpRight01Icon"
import { Badge } from "@/components/ui/badge"
import { useLocale } from "@/lib/locale"
import fastapiIcon from "@/assets/icons/fastapi.svg"
import reactIcon from "@/assets/icons/react.svg"
import nextjsIcon from "@/assets/icons/nextjs.svg"
import htmlIcon from "@/assets/icons/html.svg"
import cssIcon from "@/assets/icons/css.svg"
import javascriptIcon from "@/assets/icons/javascript.svg"
import typescriptIcon from "@/assets/icons/typescript.svg"
import nestjsIcon from "@/assets/icons/nestjs.svg"
import nodejsIcon from "@/assets/icons/nodejs.svg"
import pythonIcon from "@/assets/icons/python.svg"
import microsoftsqlserverIcon from "@/assets/icons/microsoftsqlserver.svg"
import mySqlIcon from "@/assets/icons/my-sql.svg"
import postgresSqlIcon from "@/assets/icons/postgres-sql.svg"
import supabaseIcon from "@/assets/icons/supabase.svg"
import dockerIcon from "@/assets/icons/docker.svg"
import honoIcon from "@/assets/icons/hono.svg"
import tailwindcssIcon from "@/assets/icons/tailwindcss.svg"
import cloudflareworkersIcon from "@/assets/icons/cloudflareworkers.svg"

const logos: Record<string, string> = {
  React: reactIcon,
  FastAPI: fastapiIcon,
  "Next.js": nextjsIcon,
  HTML: htmlIcon,
  CSS: cssIcon,
  JavaScript: javascriptIcon,
  TypeScript: typescriptIcon,
  NestJS: nestjsIcon,
  "Node.js": nodejsIcon,
  Python: pythonIcon,
  "SQL Server": microsoftsqlserverIcon,
  MySQL: mySqlIcon,
  PostgreSQL: postgresSqlIcon,
  Supabase: supabaseIcon,
  Docker: dockerIcon,
  Hono: honoIcon,
  "Tailwind CSS": tailwindcssIcon,
  "Cloudflare Workers": cloudflareworkersIcon,
}

type TechnologyBadgeProps = {
  technology: string
  linked?: boolean
  showArrow?: boolean
}

export function TechnologyBadge({
  technology,
  linked = false,
  showArrow = false,
}: TechnologyBadgeProps) {
  const { t } = useLocale()
  const logo = logos[technology]
  return (
    <Badge
      variant="secondary"
      className="technology-badge"
      data-technology={technology}
      render={
        linked ? (
          <Link
            to={`/projects?tech=${encodeURIComponent(technology)}`}
            aria-label={t(
              `Ver proyectos con ${technology}`,
              `View projects using ${technology}`
            )}
          />
        ) : undefined
      }
    >
      {logo && (
        <img
          src={logo}
          alt=""
          width={18}
          height={18}
          data-icon="inline-start"
          data-tech={technology}
        />
      )}
      {technology}
      {linked && showArrow && (
        <HugeiconsIcon icon={ArrowUpRight01Icon} data-icon="inline-end" />
      )}
    </Badge>
  )
}
