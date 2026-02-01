"use client"

import { SectionTitle } from "@/components/section-title"
import { Heart, Check, Compass } from "lucide-react"

type SkillLevel = "love" | "know" | "exploring"

interface Skill {
  name: string
  level: SkillLevel
}

const skills: Skill[] = [
  { name: "React", level: "know" },
  { name: "Angular", level: "love" },
  { name: "TypeScript", level: "love" },
  { name: "Firebase", level: "love" },
  { name: "AI Integration", level: "love" },
  { name: "Node.js", level: "know" },
  { name: "Adobe Experience Manager", level: "exploring" },
  { name: "Java", level: "exploring" },
  { name: "Google Cloud Run", level: "exploring" },
  
]

const levelConfig = {
  love: { icon: Heart, label: "Love", color: "text-pink-500" },
  know: { icon: Check, label: "Know", color: "text-primary" },
  exploring: { icon: Compass, label: "Exploring", color: "text-sky-400" },
}

export function TechStack() {
  return (
    <section className="animate-fade-in-up" style={{ animationDelay: "0.5s" }}>
      <SectionTitle>Tech Stack</SectionTitle>
      
      {/* Legend */}
      <div className="mb-4 flex flex-wrap items-center justify-center gap-4 text-sm">
        {Object.entries(levelConfig).map(([key, config]) => {
          const Icon = config.icon
          return (
            <div key={key} className="flex items-center">
              <Icon className={`h-4 w-4 ${config.color}`} />
              <span className="text-muted-foreground">{config.label}</span>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {skills.map((skill) => {
          const config = levelConfig[skill.level]
          const Icon = config.icon
          return (
            <div 
              key={skill.name}
              className="flex min-h-[72px] items-center justify-center rounded-xl border border-border bg-card px-3 py-4 text-center transition-all duration-300 hover:-translate-y-0.5 hover:border-primary"
            >
              <Icon className={`mr-2 h-4 w-4 shrink-0 ${config.color}`} />
              <span className="font-mono text-xs font-semibold text-card-foreground sm:text-sm">{skill.name}</span>
            </div>
          )
        })}
      </div>
    </section>
  )
}
