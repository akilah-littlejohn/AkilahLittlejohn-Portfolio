"use client"

import { SectionTitle } from "@/components/section-title"
import { ProjectCard } from "@/components/project-card"

const projects = [
  {
    title: "LabelIt",
    tag: "Live",
    description: "AI-powered text analysis and annotation tool for ML data preparation. Features document summarization, entity extraction, and knowledge graph visualization with multiple export formats.",
    technologies: ["React", "Firebase", "AI/ML", "Data Viz"],
    href: "https://studio--labelit-1ooci.us-central1.hosted.app/"
  },
  {
    title: "Bible Companion",
    tag: "Live",
    description: "Conversational Bible study assistant with voice input capabilities. Features structured navigation for reading, study plans, and interactive chat-based exploration.",
    technologies: ["React", "Voice API", "Firebase", "AI Chat"],
    href: "https://studio--studio-4007433535-6441f.us-central1.hosted.app"
  },
  {
    title: "AI CopyGuard",
    tag: "Hackathon | Live",
    description: "AI CopyGuard is a proof-of-concept security suite designed to mitigate the risks of AI coding assistants. It features a central Observability Dashboard and isolated \"Guard\" environments that detect, redact, or explain risky code snippets in real-time.",
    technologies: ["Angular", "TypeScript", "AI Integration", "Node.js"],
    href: "https://ai-copy-guard.web.app/"
  }
]

export function FeaturedProjects() {
  return (
    <section className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
      <SectionTitle>Featured Projects</SectionTitle>
      <div className="space-y-4">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  )
}
