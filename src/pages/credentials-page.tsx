import { useState } from "react"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyTitle,
} from "@/components/ui/empty"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { credentials, profile } from "@/data/portfolio"
import { useLocale } from "@/lib/locale"
import "./documents.css"

export default function CredentialsPage() {
  const { t, localize } = useLocale()
  const [filter, setFilter] = useState("all")
  if (credentials.length === 0) {
    return (
      <div className="doc-page">
        <header className="doc-heading">
          <h1>{t("Formación y certificados", "Education & certificates")}</h1>
          <p>
            {t(
              "Aún no hay títulos ni certificados publicados.",
              "No degrees or certificates have been published yet."
            )}
          </p>
        </header>
      </div>
    )
  }

  const visible = credentials.filter(
    (credential) => filter === "all" || credential.type === filter
  )

  return (
    <div className="doc-page">
      <header className="doc-heading">
        <h1>{t("Formación y certificados", "Education & certificates")}</h1>
        <p>
          {t(
            "El aprendizaje detrás de cada proyecto.",
            "The learning behind every project."
          )}
        </p>
      </header>

      <div className="doc-filter-row">
        <ToggleGroup
          aria-label={t("Filtrar formación", "Filter education")}
          value={[filter]}
          onValueChange={(value) => setFilter(String(value[0] ?? "all"))}
          spacing={2}
        >
          <ToggleGroupItem value="all">{t("Todo", "All")}</ToggleGroupItem>
          <ToggleGroupItem value="degree">
            {t("Títulos", "Degrees")}
          </ToggleGroupItem>
          <ToggleGroupItem value="certificate">
            {t("Certificados", "Certificates")}
          </ToggleGroupItem>
        </ToggleGroup>
        <span className="doc-result-count" aria-live="polite">
          {visible.length} {t("credenciales", "credentials")}
        </span>
      </div>

      {visible.length > 0 ? (
        <div className="doc-credential-list">
          {visible.map((credential) => (
            <article className="doc-credential" key={credential.id}>
              <div className="doc-certificate-cover" aria-hidden="true">
                <span className="doc-certificate-mark">
                  {credential.demo
                    ? "dt"
                    : profile.name
                        .split(" ")
                        .map((part) => part[0])
                        .slice(0, 2)
                        .join("")
                        .toLowerCase()}
                  .
                </span>
                <span className="doc-certificate-kind">
                  {credential.type === "degree"
                    ? t("Título académico", "Academic degree")
                    : t("Certificado", "Certificate")}
                </span>
                <strong>{localize(credential.title)}</strong>
                {!credential.demo && (
                  <span className="doc-certificate-name">{profile.name}</span>
                )}
                {credential.demo ? (
                  <span className="doc-certificate-demo">
                    {t("Documento de ejemplo", "Sample document")}
                  </span>
                ) : null}
              </div>
              <div className="doc-credential-body">
                <div className="doc-inline">
                  <Badge variant="secondary">
                    {credential.type === "degree"
                      ? t("Título", "Degree")
                      : t("Certificado", "Certificate")}
                  </Badge>
                  {credential.demo ? (
                    <Badge variant="outline">{t("Ejemplo", "Sample")}</Badge>
                  ) : null}
                </div>
                <h2>{localize(credential.title)}</h2>
                <p>{localize(credential.issuer)}</p>
                <span className="doc-credential-date">{credential.date}</span>
                {credential.url || credential.file ? (
                  <div className="doc-credential-actions">
                    {credential.url ? (
                      <Button
                        variant="outline"
                        nativeButton={false}
                        render={
                          <a
                            href={credential.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                      >
                        {t("Ver credencial", "View credential")}
                      </Button>
                    ) : null}
                    {credential.file ? (
                      <Button
                        variant="secondary"
                        nativeButton={false}
                        render={
                          <a
                            href={credential.file}
                            target="_blank"
                            rel="noopener noreferrer"
                          />
                        }
                      >
                        {t("Abrir certificado", "Open certificate")}
                      </Button>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <Empty>
          <EmptyHeader>
            <EmptyTitle>
              {t("Aún no hay credenciales aquí", "No credentials here yet")}
            </EmptyTitle>
            <EmptyDescription>
              {t(
                "Prueba otra categoría para seguir explorando.",
                "Try another category to keep exploring."
              )}
            </EmptyDescription>
          </EmptyHeader>
          <Button variant="secondary" onClick={() => setFilter("all")}>
            {t("Ver todo", "View all")}
          </Button>
        </Empty>
      )}
      {credentials.some((credential) => credential.demo) ? (
        <p className="doc-note">
          {t(
            "Estas credenciales son ejemplos de presentación, no acreditaciones reales.",
            "These credentials are presentation samples, not actual qualifications."
          )}
        </p>
      ) : null}
    </div>
  )
}
