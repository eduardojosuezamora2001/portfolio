import { useEffect, useState } from "react"
import { HugeiconsIcon } from "@hugeicons/react"
import Copy01Icon from "@hugeicons/core-free-icons/Copy01Icon"
import Tick02Icon from "@hugeicons/core-free-icons/Tick02Icon"
import LinkSquare01Icon from "@hugeicons/core-free-icons/LinkSquare01Icon"
import { Button } from "@/components/ui/button"
import { useLocale } from "@/lib/locale"
import type { Project } from "@/data/portfolio"

type DemoAccount = {
  role: string
  email: string
  password: string
  code?: string
  group?: string
}

function CopyValue({ value, label }: { value: string; label: string }) {
  const { t } = useLocale()
  const [result, setResult] = useState<"idle" | "copied" | "error">("idle")
  useEffect(() => {
    if (result === "idle") return
    const handle = window.setTimeout(() => setResult("idle"), 1800)
    return () => window.clearTimeout(handle)
  }, [result])
  async function copy() {
    try {
      await navigator.clipboard.writeText(value)
      setResult("copied")
    } catch {
      setResult("error")
    }
  }
  return (
    <div className="credential-value">
      <code>{value}</code>
      <Button
        type="button"
        size="icon-sm"
        variant="ghost"
        title={label}
        aria-label={label}
        onClick={copy}
      >
        <HugeiconsIcon
          icon={result === "copied" ? Tick02Icon : Copy01Icon}
          aria-hidden="true"
        />
      </Button>
      <span
        role="status"
        className={result === "error" ? "text-xs" : "sr-only"}
      >
        {result === "copied" && t("Copiado", "Copied")}
        {result === "error" &&
          t("Copia el texto manualmente.", "Copy the text manually.")}
      </span>
    </div>
  )
}

export function DemoCredentials({ project }: { project: Project }) {
  const { t } = useLocale()
  const [accounts, setAccounts] = useState<DemoAccount[]>([])
  const [group, setGroup] = useState("")
  const [failed, setFailed] = useState(false)
  const gym = project.id === "force-gym"
  const barber = project.id === "barber-shop"
  const login = project.liveUrl
    ? new URL(gym ? "/login" : "/", project.liveUrl).href
    : project.interactiveUrl

  useEffect(() => {
    const controller = new AbortController()
    fetch("/demo-credentials/" + project.id + ".json", {
      signal: controller.signal,
      cache: "no-store",
    })
      .then((resp) => {
        if (!resp.ok) throw Error("Demo")
        return resp.json()
      })
      .then((rows: DemoAccount[]) => {
        if (!Array.isArray(rows) || !rows.length) throw Error("Demo")
        setAccounts(rows)
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true)
      })
    return () => controller.abort()
  }, [project.id])

  const groups = [
    ...new Set(accounts.flatMap((row) => (row.group ? [row.group] : []))),
  ]
  const visible = accounts.filter((row) => !group || row.group === group)
  const email = t("Correo", "Email")
  const password = t("Contraseña", "Password")
  const code = t("Código de entrada", "Entry code")
  return (
    <section className="demo-credentials" aria-labelledby="credentials-title">
      <div className="credentials-head">
        <div>
          <h2 id="credentials-title">
            {t("Credenciales demo", "Demo credentials")}
          </h2>
          <p>
            {gym
              ? t(
                  "Usa el correo y la contraseña para iniciar sesión. El código de entrada se usa en recepción.",
                  "Sign in with the email and password. Use the entry code at the front desk."
                )
              : barber
                ? t(
                    "Abre la barbería y elige «Iniciar sesión» para probar uno de estos escenarios.",
                    "Open the barbershop and choose “Iniciar sesión” to try a customer scenario."
                  )
                : t(
                    "Cuentas del entorno de desarrollo. La vista interactiva funciona por separado, sin iniciar sesión.",
                    "Development accounts. The interactive preview runs separately and needs no sign-in."
                  )}
          </p>
        </div>
        {login && (
          <Button
            render={
              <a href={login} target="_blank" rel="noopener noreferrer" />
            }
            nativeButton={false}
            variant="secondary"
          >
            {gym
              ? t("Iniciar sesión", "Sign in")
              : barber
                ? t("Abrir barbería", "Open barbershop")
                : t("Abrir demo", "Open demo")}
            <HugeiconsIcon
              icon={LinkSquare01Icon}
              data-icon="inline-end"
              aria-hidden="true"
            />
          </Button>
        )}
      </div>
      {groups.length > 0 && (
        <label className="credentials-filter">
          {t("Institución", "Institution")}
          <select
            value={group}
            onChange={(event) => setGroup(event.target.value)}
          >
            <option value="">
              {t("Todas las instituciones", "All institutions")}
            </option>
            {groups.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </label>
      )}
      {failed ? (
        <p role="alert">
          {t(
            "No se pudieron cargar las credenciales.",
            "The credentials could not be loaded."
          )}
        </p>
      ) : !accounts.length ? (
        <p role="status">{t("Cargando cuentas…", "Loading accounts…")}</p>
      ) : (
        <div
          key={group}
          className="credentials-scroll"
          tabIndex={0}
          role="region"
          aria-labelledby="credentials-title"
        >
          <table>
            <thead>
              <tr>
                <th scope="col">
                  {barber ? t("Escenario", "Scenario") : t("Perfil", "Role")}
                </th>
                <th scope="col">{email}</th>
                <th scope="col">{password}</th>
                {gym && <th scope="col">{code}</th>}
              </tr>
            </thead>
            <tbody>
              {visible.map((row) => (
                <tr key={row.email}>
                  <th scope="row">
                    {row.role}
                    {row.group && !group && <small>{row.group}</small>}
                  </th>
                  <td data-label={email}>
                    <CopyValue
                      value={row.email}
                      label={
                        t("Copiar correo", "Copy email") + " · " + row.email
                      }
                    />
                  </td>
                  <td data-label={password}>
                    <CopyValue
                      value={row.password}
                      label={
                        t("Copiar contraseña", "Copy password") +
                        " · " +
                        row.email
                      }
                    />
                  </td>
                  {gym && (
                    <td data-label={code}>
                      {row.code ? (
                        <CopyValue
                          value={row.code}
                          label={
                            t("Copiar código", "Copy code") + " · " + row.email
                          }
                        />
                      ) : (
                        <span className="text-muted-foreground">
                          {t("No aplica", "Not applicable")}
                        </span>
                      )}
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
