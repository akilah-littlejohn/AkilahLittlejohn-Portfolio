"use client"

import { cn } from "@/lib/utils"

interface ProjectCardProps {
  title: string
  tag: string
  description: string
  technologies: string[]
  href?: string
}

export function ProjectCard({ title, tag, description, technologies, href }: ProjectCardProps) {
  const cardContent = (
    <>
      <div 
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-[0.03]" 
      />
      
      <div className="relative z-10">
        <div className="mb-3 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
          <h3 className="text-xl font-semibold text-card-foreground">{title}</h3>
          <span className="rounded-md bg-primary/10 px-2.5 py-1 font-mono text-xs uppercase tracking-wide text-primary">
            {tag}
          </span>
        </div>
        
        <p className="mb-4 text-[15px] leading-relaxed text-muted-foreground">
          {description}
        </p>
        
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech) => (
            <span 
              key={tech}
              className="rounded-md border border-border/50 bg-foreground/[0.03] px-2.5 py-1 font-mono text-xs text-muted-foreground"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </>
  )

  const baseClassName = cn(
    "group relative block overflow-hidden rounded-2xl border border-border bg-card p-7 transition-all duration-300",
    href && "cursor-pointer hover:-translate-y-0.5 hover:border-primary hover:bg-secondary"
  )

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={baseClassName}
      >
        {cardContent}
      </a>
    )
  }

  return (
    <div className={baseClassName}>
      {cardContent}
    </div>
  )
}
