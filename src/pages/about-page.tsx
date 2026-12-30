import { Link, Navigate, useLocation } from "react-router"
import { profile } from "@/data/portfolio"
import { useLocale } from "@/lib/locale"
import { Button } from "@/components/ui/button"
import { Identity } from "@/components/identity"
import { TechnologyStack } from "@/components/technology-stack"

export default function AboutPage() {
  const { t, localize } = useLocale()
  const { hash } = useLocation()
  if (hash === "#contact") return <Navigate to="/contact" replace />
  return (
    <div className="about-page">
      <header className="page-header">
        <h1>{t("Un poco más sobre mí", "A little more about me")}</h1>
        <p>
          {t(
            "La persona detrás de los proyectos.",
            "The person behind the projects."
          )}
        </p>
      </header>
      <div className="about-layout">
        <section className="about-story">
          <Identity large />
          <h2>{profile.name}</h2>
          <p>{localize(profile.bio)}</p>
          <p>
            {t(
              "En recepción, una de las tareas más frecuentes es verificar si una persona puede entrar. En Force Gym, un código de seis dígitos permite consultar el estado de su membresía y revisar sus últimos pagos.",
              "At the front desk, staff often need to check whether a member can enter. In Force Gym, a six-digit code brings up the member’s status and payment history."
            )}
          </p>
          <Button
            variant="secondary"
            render={<Link to="/cv" />}
            nativeButton={false}
          >
            {t("Explorar mi currículum", "Explore my résumé")}
          </Button>
        </section>
        <div className="about-details">
          <section>
            <h2>{t("Stack tecnológico", "Technology stack")}</h2>
            <TechnologyStack />
          </section>
        </div>
      </div>
    </div>
  )
}
