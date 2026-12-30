import { useRef, useState, type FormEvent } from "react"
import { Link, NavLink, Outlet, useNavigate } from "react-router"
import { HugeiconsIcon } from "@hugeicons/react"
import Home01Icon from "@hugeicons/core-free-icons/Home01Icon"
import Menu01Icon from "@hugeicons/core-free-icons/Menu01Icon"
import Search01Icon from "@hugeicons/core-free-icons/Search01Icon"
import Folder01Icon from "@hugeicons/core-free-icons/Folder01Icon"
import Award01Icon from "@hugeicons/core-free-icons/Award01Icon"
import File01Icon from "@hugeicons/core-free-icons/File01Icon"
import CodeIcon from "@hugeicons/core-free-icons/CodeIcon"
import Mail01Icon from "@hugeicons/core-free-icons/Mail01Icon"
import Sun03Icon from "@hugeicons/core-free-icons/Sun03Icon"
import Moon02Icon from "@hugeicons/core-free-icons/Moon02Icon"
import ComputerIcon from "@hugeicons/core-free-icons/ComputerIcon"
import LanguageSkillIcon from "@hugeicons/core-free-icons/LanguageSkillIcon"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet"
import {
  InputGroup,
  InputGroupInput,
  InputGroupAddon,
  InputGroupButton,
} from "@/components/ui/input-group"
import { useTheme } from "@/components/theme-provider"
import { Brand, Identity } from "@/components/identity"
import { useLocale } from "@/lib/locale"
import { profile } from "@/data/portfolio"
import { cn } from "@/lib/utils"

function Navigation({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useLocale()
  const items = [
    { to: "/", label: t("Inicio", "Home"), icon: Home01Icon },
    { to: "/projects", label: t("Proyectos", "Projects"), icon: Folder01Icon },
    {
      to: "/certificates",
      label: t("Formación", "Education"),
      icon: Award01Icon,
    },
    { to: "/cv", label: t("Mi currículum", "My résumé"), icon: File01Icon },
    { to: "/about", label: t("Sobre mí", "About me"), icon: CodeIcon },
    { to: "/contact", label: t("Contacto", "Contact"), icon: Mail01Icon },
  ]
  return (
    <>
      <nav
        className="side-links"
        aria-label={t("Navegación principal", "Main navigation")}
      >
        {items.map(({ to, label, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            onClick={onNavigate}
            className={({ isActive }) =>
              cn("side-link", isActive && "is-active")
            }
          >
            <HugeiconsIcon icon={icon} size={22} strokeWidth={1.7} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-note">
        <span className="little-play" aria-hidden="true">
          ▶
        </span>
        <p>{t("Cada proyecto, una historia.", "Every project, a story.")}</p>
        <span>
          {t(
            "Diseñado y construido con React.",
            "Designed and built with React."
          )}
        </span>
      </div>
      <p className="sidebar-footer">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </>
  )
}

function Preferences() {
  const { theme, setTheme } = useTheme()
  const { locale, setLocale, t } = useLocale()
  return (
    <div className="preferences">
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label={t("Cambiar idioma", "Change language")}
            />
          }
        >
          <HugeiconsIcon icon={LanguageSkillIcon} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-44">
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("Idioma", "Language")}</DropdownMenuLabel>
            <DropdownMenuRadioGroup
              value={locale}
              onValueChange={(value) => setLocale(value as "es" | "en")}
            >
              <DropdownMenuRadioItem value="es">Español</DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="en">English</DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="ghost"
              size="icon-lg"
              aria-label={t("Cambiar tema", "Change theme")}
            />
          }
        >
          <HugeiconsIcon
            icon={
              theme === "dark"
                ? Moon02Icon
                : theme === "light"
                  ? Sun03Icon
                  : ComputerIcon
            }
          />
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuGroup>
            <DropdownMenuLabel>
              {t("Apariencia", "Appearance")}
            </DropdownMenuLabel>
            <DropdownMenuRadioGroup
              value={theme}
              onValueChange={(value) =>
                setTheme(value as "light" | "dark" | "system")
              }
            >
              <DropdownMenuRadioItem value="light">
                <HugeiconsIcon icon={Sun03Icon} />
                {t("Claro", "Light")}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="dark">
                <HugeiconsIcon icon={Moon02Icon} />
                {t("Oscuro", "Dark")}
              </DropdownMenuRadioItem>
              <DropdownMenuRadioItem value="system">
                <HugeiconsIcon icon={ComputerIcon} />
                {t("Sistema", "System")}
              </DropdownMenuRadioItem>
            </DropdownMenuRadioGroup>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

export function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [mobileSearch, setMobileSearch] = useState(false)
  const searchRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()
  const { t } = useLocale()
  function search(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query =
      new FormData(event.currentTarget).get("q")?.toString().trim() ?? ""
    navigate(`/projects${query ? `?q=${encodeURIComponent(query)}` : ""}`)
    setMobileSearch(false)
  }
  function toggleMenu() {
    if (window.matchMedia("(max-width: 1100px)").matches) setMobileMenu(true)
    else setCollapsed((value) => !value)
  }
  return (
    <div className={cn("app-shell", collapsed && "sidebar-collapsed")}>
      <a className="skip-link" href="#main-content">
        {t("Saltar al contenido", "Skip to content")}
      </a>
      <header className="topbar">
        <div className="topbar-brand">
          <Button
            variant="ghost"
            size="icon-lg"
            aria-label={t("Abrir o cerrar menú", "Toggle menu")}
            onClick={toggleMenu}
          >
            <HugeiconsIcon icon={Menu01Icon} />
          </Button>
          <Link to="/" aria-label={t("DevTube — Inicio", "DevTube — Home")}>
            <Brand />
          </Link>
        </div>
        <form
          className={cn("global-search", mobileSearch && "search-is-open")}
          onSubmit={search}
          role="search"
        >
          <InputGroup>
            <InputGroupInput
              ref={searchRef}
              name="q"
              aria-label={t("Buscar proyectos", "Search projects")}
              placeholder={t(
                "Buscar proyectos, tecnologías…",
                "Search projects, technologies…"
              )}
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton
                type="submit"
                size="icon-sm"
                aria-label={t("Buscar", "Search")}
              >
                <HugeiconsIcon icon={Search01Icon} />
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
        </form>
        <div className="topbar-actions">
          <Button
            className="mobile-search-toggle"
            variant="ghost"
            size="icon-lg"
            aria-label={t("Mostrar buscador", "Show search")}
            aria-expanded={mobileSearch}
            onClick={() => {
              setMobileSearch((value) => !value)
              requestAnimationFrame(() => searchRef.current?.focus())
            }}
          >
            <HugeiconsIcon icon={Search01Icon} />
          </Button>
          <Preferences />
          <Link
            to="/about"
            className="header-avatar"
            aria-label={t("Ver perfil", "View profile")}
          >
            <Identity />
          </Link>
        </div>
      </header>
      <aside className="desktop-sidebar">
        <Navigation />
      </aside>
      <Sheet open={mobileMenu} onOpenChange={setMobileMenu}>
        <SheetContent side="left" showCloseButton={false} className="w-72">
          <SheetHeader>
            <SheetTitle>
              <Brand />
            </SheetTitle>
            <SheetDescription>
              {t("Explora mi portfolio", "Explore my portfolio")}
            </SheetDescription>
          </SheetHeader>
          <div className="px-3">
            <Navigation onNavigate={() => setMobileMenu(false)} />
            <Button
              variant="secondary"
              className="mt-4 w-full"
              onClick={() => setMobileMenu(false)}
            >
              {t("Cerrar menú", "Close menu")}
            </Button>
          </div>
        </SheetContent>
      </Sheet>
      <main id="main-content" tabIndex={-1} className="main-content">
        <div className="content-container">
          <Outlet />
        </div>
      </main>
      <nav
        className="bottom-nav"
        aria-label={t("Navegación móvil", "Mobile navigation")}
      >
        {[
          { to: "/", icon: Home01Icon, label: t("Inicio", "Home") },
          {
            to: "/projects",
            icon: Folder01Icon,
            label: t("Proyectos", "Projects"),
          },
          {
            to: "/certificates",
            icon: Award01Icon,
            label: t("Formación", "Education"),
          },
          { to: "/cv", icon: File01Icon, label: "CV" },
          { to: "/contact", icon: Mail01Icon, label: t("Contacto", "Contact") },
        ].map(({ to, icon, label }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              cn("bottom-link", isActive && "is-active")
            }
          >
            <HugeiconsIcon icon={icon} size={22} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  )
}
