"use client"

import { SectionTitle } from "@/components/section-title"
import { LinkCard } from "@/components/link-card"
import { Mail, Phone, Github, Linkedin } from "lucide-react"

const links = [
  {
    icon: Mail,
    title: "Email",
    subtitle: "akilahlittlejohn@gmail.com",
    href: "mailto:akilahlittlejohn@gmail.com"
  },
  {
    icon: Phone,
    title: "Phone",
    subtitle: "(210) 612-5816",
    href: "tel:2106125816"
  },
  {
    icon: Github,
    title: "GitHub",
    subtitle: "@yourusername",
    href: "https://github.com/yourusername"
  },
  {
    icon: Linkedin,
    title: "LinkedIn",
    subtitle: "/in/yourprofile",
    href: "https://linkedin.com/in/yourprofile"
  }
]

export function ConnectSection() {
  return (
    <section className="animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
      <SectionTitle>Connect</SectionTitle>
      <div className="space-y-3">
        {links.map((link) => (
          <LinkCard key={link.title} {...link} />
        ))}
      </div>
    </section>
  )
}
