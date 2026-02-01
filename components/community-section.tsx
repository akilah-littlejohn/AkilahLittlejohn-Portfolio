"use client"

import { SectionTitle } from "@/components/section-title"
import { Youtube } from "lucide-react"

export function CommunitySection() {
  return (
    <section className="animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
      <SectionTitle>Community & Speaking</SectionTitle>
      <div className="space-y-6">
        <div>
          <div className="mb-1 flex items-center gap-2">
            <h3 className="text-lg font-semibold text-foreground">GDG San Antonio Organizer</h3>
            <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs uppercase tracking-wide text-primary">
              Community
            </span>
          </div>
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            Leading Google Developer Group events and fostering the tech community in San Antonio. Regular speaker at conferences including Angular Nation and Women Who Code.
          </p>
        </div>

        <div>
          <div className="mb-1 flex items-center gap-2">
            <a 
              href="https://www.freecodecamp.org/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-lg font-semibold text-foreground transition-colors hover:text-primary"
            >
              freeCodeCamp San Antonio Organizer
            </a>
            <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs uppercase tracking-wide text-primary">
              Community
            </span>
          </div>
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            Organizing local meetups and coding sessions as part of the global freeCodeCamp ecosystem, a worldwide nonprofit dedicated to helping people learn how to code for free.
          </p>
        </div>

        <div>
          <div className="mb-1 flex items-center gap-2">
            <a 
              href="https://dev.to/akilahngqueen" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-lg font-semibold text-foreground transition-colors hover:text-primary"
            >
              DEV.to Blog
            </a>
            <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs uppercase tracking-wide text-primary">
              Writing
            </span>
          </div>
          <p className="text-[15px] leading-relaxed text-muted-foreground">
            Sharing insights, tutorials, and experiences on software development and the tech community.
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2">
            <h3 className="text-lg font-semibold text-foreground">Speaking & Talks</h3>
            <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs uppercase tracking-wide text-primary">
              Videos
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="https://www.youtube.com/watch?v=IOcnL-5lHeg"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Youtube className="h-4 w-4" />
              <span>Watch Talk 1</span>
            </a>
            <a
              href="https://www.youtube.com/watch?v=xsmK3a4BDew"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <Youtube className="h-4 w-4" />
              <span>Watch Talk 2</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
