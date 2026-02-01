import { Header } from "@/components/header"
import { FeaturedProjects } from "@/components/featured-projects"
import { TechStack } from "@/components/tech-stack"
import { CommunitySection } from "@/components/community-section"
import { CollaborationSection } from "@/components/collaboration-section"
import { Footer } from "@/components/footer"
import { AnimatedBackground } from "@/components/animated-background"

export default function HomePage() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <AnimatedBackground />
      <div className="relative z-10 mx-auto max-w-[680px] px-6 py-16 pb-32">
        <Header />
        <main className="space-y-16">
          <FeaturedProjects />
          <TechStack />
          <CommunitySection />
          <CollaborationSection />
        </main>
      </div>
      <Footer />
    </div>
  )
}
