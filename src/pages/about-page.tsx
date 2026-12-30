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
              "Me gusta entender cómo trabaja la gente antes de diseñar una pantalla. Disfruto simplificando formularios y probando distintas formas de organizar la información para que sea fácil encontrar un dato entre cientos de registros.",
              "I like to understand how people work before I design a screen. I enjoy simplifying forms and trying different ways to organize information so people can easily find what they need among hundreds of records."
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
