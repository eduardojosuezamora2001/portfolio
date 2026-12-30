import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { profile } from "@/data/portfolio"
import { cn } from "@/lib/utils"

export function Identity({ large = false }: { large?: boolean }) {
  const initials = profile.name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
  return (
    <Avatar className={cn("identity-avatar", large && "identity-avatar-large")}>
      {profile.avatar ? (
        <AvatarImage src={profile.avatar} alt={profile.name} />
      ) : null}
      <AvatarFallback>{initials}</AvatarFallback>
    </Avatar>
  )
}

export function Brand() {
  return (
    <span className="brand">
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 24">
          <path d="M12 6.5 23 12 12 17.5Z" fill="currentColor" />
        </svg>
      </span>
      <span>DevTube</span>
      <span className="brand-caption">portfolio</span>
    </span>
  )
}
