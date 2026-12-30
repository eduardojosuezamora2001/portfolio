import { HugeiconsIcon } from "@hugeicons/react"
import Mail01Icon from "@hugeicons/core-free-icons/Mail01Icon"
import GithubIcon from "@hugeicons/core-free-icons/GithubIcon"
import linkedinIcon from "@/assets/icons/linkedin.svg"
import ArrowUpRight01Icon from "@hugeicons/core-free-icons/ArrowUpRight01Icon"
import { profile } from "@/data/portfolio"
import { useLocale } from "@/lib/locale"

export default function ContactPage() {
  const { t } = useLocale()
  const subject = t("Hablemos de un proyecto", "Let’s talk about a project")
  return (
    <div id="contact" className="max-w-2xl">
      <header className="page-header">
        <h1>{t("Contacto", "Contact")}</h1>
      </header>
      <div className="contact-links">
        <a
          href={`mailto:${profile.email}?subject=${encodeURIComponent(subject)}`}
        >
          <HugeiconsIcon icon={Mail01Icon} size={24} aria-hidden="true" />
          <span>
            <small>{t("Correo electrónico", "Email")}</small>
            {profile.email}
          </span>
          <HugeiconsIcon
            icon={ArrowUpRight01Icon}
            size={18}
            aria-hidden="true"
          />
        </a>
        {profile.linkedin && (
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            <img
              src={linkedinIcon}
              alt=""
              width={24}
              height={24}
              className="rounded-xs bg-white"
            />
            <span>
              <small>LinkedIn</small>
              {profile.name}
            </span>
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              size={18}
              aria-hidden="true"
            />
          </a>
        )}
        {profile.github && (
          <a href={profile.github} target="_blank" rel="noreferrer">
            <HugeiconsIcon icon={GithubIcon} size={24} aria-hidden="true" />
            <span>GitHub</span>
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              size={18}
              aria-hidden="true"
            />
          </a>
        )}
      </div>
    </div>
  )
}
