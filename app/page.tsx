"use client"

import { I18nProvider } from "@/lib/i18n"
import { MatrixRain } from "@/components/matrix-rain"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Portfolio() {
  return (
    <I18nProvider>
      <div className="relative min-h-screen bg-background text-foreground overflow-x-hidden">
        {/* Matrix Rain Background */}
        <MatrixRain opacity={0.03} />

        {/* Scanlines Overlay */}
        <div className="fixed inset-0 pointer-events-none z-50 opacity-30 scanlines" />

        {/* Content */}
        <div className="relative z-10">
          <Header />

          <main>
            <HeroSection />
            <AboutSection />
            <ProjectsSection />
            <SkillsSection />
            <ContactSection />
          </main>

          <Footer />
        </div>
      </div>
    </I18nProvider>
  )
}
