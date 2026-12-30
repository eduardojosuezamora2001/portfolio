import { lazy, Suspense, useEffect } from "react"
import { BrowserRouter, Route, Routes, useLocation } from "react-router"
import { NuqsAdapter } from "nuqs/adapters/react-router/v8"
import { profile } from "@/data/portfolio"
import { LocaleProvider, useLocale } from "@/lib/locale"
import { Layout } from "@/components/layout"
import { Skeleton } from "@/components/ui/skeleton"
import HomePage from "@/pages/home-page"

const ProjectsPage = lazy(() => import("@/pages/projects-page"))
const ProjectPage = lazy(() => import("@/pages/project-page"))
const CredentialsPage = lazy(() => import("@/pages/credentials-page"))
const CvPage = lazy(() => import("@/pages/cv-page"))
const AboutPage = lazy(() => import("@/pages/about-page"))
const ContactPage = lazy(() => import("@/pages/contact-page"))
const NotFoundPage = lazy(() => import("@/pages/not-found-page"))

function RouteEffects() {
  const { pathname } = useLocation()
  const { t } = useLocale()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" })
    document
      .querySelector<HTMLElement>("#main-content")
      ?.focus({ preventScroll: true })
  }, [pathname])
  useEffect(() => {
    const labels: Record<string, string> = {
      "/": t("Inicio", "Home"),
      "/projects": t("Proyectos", "Projects"),
      "/certificates": t("Formación", "Education"),
      "/cv": "CV",
      "/about": t("Sobre mí", "About"),
      "/contact": t("Contacto", "Contact"),
    }
    document.title = `${labels[pathname] ?? t("Proyecto", "Project")} · ${profile.name} · DevTube`
  }, [pathname, t])
  return null
}

function RouteLoading() {
  const { t } = useLocale()
  return (
    <div
      className="route-loading"
      role="status"
      aria-label={t("Cargando página", "Loading page")}
    >
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-5 w-72 max-w-full" />
      <Skeleton className="h-72 w-full" />
    </div>
  )
}

export default function App() {
  return (
    <LocaleProvider>
      <BrowserRouter>
        <NuqsAdapter>
          <RouteEffects />
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<HomePage />} />
              <Route
                path="projects"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <ProjectsPage />
                  </Suspense>
                }
              />
              <Route
                path="project/:id"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <ProjectPage />
                  </Suspense>
                }
              />
              <Route
                path="certificates"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <CredentialsPage />
                  </Suspense>
                }
              />
              <Route
                path="cv"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <CvPage />
                  </Suspense>
                }
              />
              <Route
                path="about"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <AboutPage />
                  </Suspense>
                }
              />
              <Route
                path="contact"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <ContactPage />
                  </Suspense>
                }
              />
              <Route
                path="*"
                element={
                  <Suspense fallback={<RouteLoading />}>
                    <NotFoundPage />
                  </Suspense>
                }
              />
            </Route>
          </Routes>
        </NuqsAdapter>
      </BrowserRouter>
    </LocaleProvider>
  )
}
