import { Github, Linkedin, Mail } from "lucide-react"

function FiverrIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <text x="0" y="18" fontSize="16" fontWeight="800" fontStyle="italic" fill="currentColor">fi</text>
      <circle cx="17.5" cy="17" r="2.2" fill="#1dbf73" />
    </svg>
  )
}

function XIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  )
}

const SOCIALS = [
  { icon: Github, href: "https://github.com/Faizan-zia340", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/muhammadfaizan-zia/", label: "LinkedIn" },
  { icon: FiverrIcon, href: "https://www.fiverr.com/faizy_sheikh340", label: "Fiverr" },
  { icon: XIcon, href: "https://x.com/FaizanZia15984", label: "X" },
  { icon: Mail, href: "mailto:ziafaizan340@gmail.com", label: "Email" },
]

export default function SocialIcons({ className = "" }) {
  return (
    <div className={`flex items-center gap-5 ${className}`}>
      {SOCIALS.map(({ icon: Icon, href, label }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          title={label}
          className="flex min-h-10 min-w-10 items-center justify-center text-ink-muted transition hover:scale-110 hover:text-amber"
        >
          <Icon className={label === "X" ? "h-5 w-5" : "h-6 w-6"} />
        </a>
      ))}
    </div>
  )
}
