import React from "react"
interface SectionTitleProps {
  children: React.ReactNode
}

export function SectionTitle({ children }: SectionTitleProps) {
  return (
    <h2 className="mb-6 flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">
      <span className="h-0.5 w-6 bg-primary" />
      {children}
    </h2>
  )
}
