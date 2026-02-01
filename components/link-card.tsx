"use client"

import { ArrowRight, type LucideIcon } from "lucide-react"

interface LinkCardProps {
  icon: LucideIcon
  title: string
  subtitle: string
  href: string
}

export function LinkCard({ icon: Icon, title, subtitle, href }: LinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center gap-4 rounded-xl border border-border bg-card px-6 py-5 transition-all duration-300 hover:translate-x-1 hover:border-primary hover:bg-secondary"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
        <Icon className="h-5 w-5 text-primary" />
      </div>
      
      <div className="flex-1">
        <div className="font-semibold text-card-foreground">{title}</div>
        <div className="font-mono text-sm text-muted-foreground">{subtitle}</div>
      </div>
      
      <ArrowRight className="h-5 w-5 text-primary transition-transform duration-300 group-hover:translate-x-1" />
    </a>
  )
}
