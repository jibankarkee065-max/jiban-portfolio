// src/data/site.ts
// Top-level site info: name shown everywhere, contact channels, socials.
// Swap these values -- every section reads from here.
// The base-nova fork of lucide-react ships without brand icons, so we hand-roll
// the GitHub and LinkedIn marks as tiny inline SVGs in components/shared/brand-icons.tsx
// (drawn on lucide's 24x24 grid so they mix cleanly).
import { Mail } from "lucide-react"
import { GithubIcon, LinkedinIcon } from "@/components/shared/brand-icons"
import type { SiteConfig } from "@/types"

export const siteConfig: SiteConfig = {
  name: " Jiban karki",
  initials: "JK",
  role: "Junior Web Developer",
  tagline: "I build clean, modern web apps with React and Node.",
  email: "jibankarkee065@gmail.com",
  phone: "+977 9865099028",
  location: "Kathmandu, Nepal",
  logo: "/images/logo.png",
  // Local PDF served from public/Jiban-Karki-Resume.pdf (or paste a Google Drive
  // share link) so the "Resume" button opens your CV in a new tab.
  resumeUrl: "/Jiban-Karki-Resume.pdf",
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/jibankarkee065-max",
      icon: GithubIcon,
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jiban-karki-b5b2873b9/",
      icon: LinkedinIcon,
    },
    {
      label: "Email",
      href: "mailto:jibankarkee065@gmail.com",
      icon: Mail,
    },
  ],
}
