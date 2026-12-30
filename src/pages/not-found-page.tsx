import { Link } from "react-router"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyHeader,
  EmptyTitle,
  EmptyDescription,
  EmptyContent,
} from "@/components/ui/empty"
import { useLocale } from "@/lib/locale"

export default function NotFoundPage() {
  const { t } = useLocale()
  return (
    <Empty className="not-found">
      <EmptyHeader>
        <h1>404</h1>
        <EmptyTitle>
          {t(
            "Esta página no está en el canal",
            "This page isn’t on the channel"
          )}
        </EmptyTitle>
        <EmptyDescription>
          {t(
            "El enlace puede haber cambiado. Puedes volver al inicio o explorar los proyectos.",
            "The link may have changed. Go back home or explore the projects."
          )}
        </EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button render={<Link to="/projects" />} nativeButton={false}>
          {t("Explorar proyectos", "Explore projects")}
        </Button>
      </EmptyContent>
    </Empty>
  )
}
