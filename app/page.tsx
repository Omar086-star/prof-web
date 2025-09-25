import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/hero-section"
import { SkillsShowcase } from "@/components/skills-showcase"
import { PortfolioSection } from "@/components/portfolio-section"
import { AboutSection } from "@/components/about-section"
import { BlogSection } from "@/components/blog-section"
import { ContactSection } from "@/components/contact-section"
import { StructuredData } from "@/components/structured-data"

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <main className="min-h-screen">
        <Navigation />
        <HeroSection />
        <SkillsShowcase />
        <PortfolioSection />
        <AboutSection />
        <BlogSection />
        <ContactSection />
      </main>
    </>
  )
}
