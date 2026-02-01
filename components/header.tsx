"use client"

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Github, Linkedin, Mail } from "lucide-react"

export function Header() {
  return (
    <header className="mb-16 text-center animate-fade-in-up">
      <div className="relative mx-auto mb-6 h-[150px] w-[150px] animate-fade-in-scale" style={{ animationDelay: "0.2s" }}>
        <Avatar className="h-full w-full border-[3px] border-border">
          <AvatarImage 
            src="/images/20250331-1517-coding-20enthusiast-20portrait-remix-01jqpxke9fed699bkbba7kwqcy.png" 
            alt="Akilah Littlejohn"
            className="object-cover"
          />
          <AvatarFallback className="bg-primary/10 text-4xl font-serif font-bold text-primary">
            AL
          </AvatarFallback>
        </Avatar>
        <div className="pointer-events-none absolute inset-0 rounded-full bg-primary opacity-20 mix-blend-overlay" />
      </div>
      
      <h1 className="mb-3 font-serif text-[26px] font-bold tracking-tight text-foreground">
        Akilah Littlejohn
      </h1>

      <div className="mb-4 flex items-center justify-center gap-4">
        <a 
          href="https://github.com/akilah-littlejohn" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-muted-foreground transition-colors hover:text-primary"
          aria-label="GitHub"
        >
          <Github className="h-5 w-5" />
        </a>
        <a 
          href="https://www.linkedin.com/in/akilah-littlejohn-426b5bb8/" 
          target="_blank" 
          rel="noopener noreferrer"
          className="text-muted-foreground transition-colors hover:text-primary"
          aria-label="LinkedIn"
        >
          <Linkedin className="h-5 w-5" />
        </a>
        <a 
          href="https://mail.google.com/mail/?view=cm&fs=1&to=akilahlittlejohn@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground transition-colors hover:text-primary"
          aria-label="Email"
        >
          <Mail className="h-5 w-5" />
        </a>
      </div>
      
      <p className="mb-4 font-mono text-xs uppercase tracking-widest text-primary md:text-sm">
        {"// Software Engineer | AI Integration & Application Systems"}
      </p>
      
      <p className="mx-auto max-w-[500px] text-base leading-relaxed text-muted-foreground md:text-lg">
        {"I'm a builder who loves shipping software and building communities. My focus is on creating scalable, accessible systems at the intersection of application development, UI design systems, and AI integration."}
      </p>
    </header>
  )
}
