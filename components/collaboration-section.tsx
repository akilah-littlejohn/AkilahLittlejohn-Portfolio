"use client"

import { SectionTitle } from "@/components/section-title"
import { Github, Linkedin, Mail } from "lucide-react"

export function CollaborationSection() {
  return (
    <section className="animate-fade-in-up" style={{ animationDelay: "0.7s" }}>
      <SectionTitle>{"Let's Collaborate"}</SectionTitle>
      <div className="rounded-2xl border border-border bg-card p-8 text-center">
        <p className="mb-6 text-lg leading-relaxed text-muted-foreground">
          {"I'm always open to interesting projects, speaking opportunities, and connecting with fellow developers. Whether you want to build something together, need a speaker for your event, or just want to chat about tech — let's connect."}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href="https://github.com/akilahlittlejohn"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2.5 font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            <Github className="h-5 w-5" />
            <span>GitHub</span>
          </a>
          <a
            href="https://linkedin.com/in/akilahlittlejohn"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg border border-border bg-secondary px-4 py-2.5 font-medium text-foreground transition-all hover:-translate-y-0.5 hover:border-primary hover:text-primary"
          >
            <Linkedin className="h-5 w-5" />
            <span>LinkedIn</span>
          </a>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=akilahlittlejohn@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 font-medium text-primary-foreground transition-all hover:-translate-y-0.5 hover:brightness-110"
          >
            <Mail className="h-5 w-5" />
            <span>Get in Touch</span>
          </a>
        </div>
      </div>
    </section>
  )
}
