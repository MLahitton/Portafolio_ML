"use client"

import { useState } from "react"
import { useI18n } from "@/lib/i18n"
import { TypingEffect } from "./typing-effect"
import { GlitchText } from "./glitch-text"
import { ChevronDown, Terminal } from "lucide-react"

export function HeroSection() {
  const { t } = useI18n()
  const [showTitle, setShowTitle] = useState(false)
  const [showContent, setShowContent] = useState(false)

  return (
    <section className="relative min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="max-w-4xl mx-auto text-center">
        {/* Terminal Window */}
        <div className="terminal-border bg-card/50 backdrop-blur-sm rounded-lg overflow-hidden mb-8">
          {/* Terminal Header */}
          <div className="flex items-center gap-2 px-4 py-2 bg-secondary/50 border-b border-border">
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-destructive/60" />
              <div className="w-3 h-3 rounded-full bg-chart-4/60" />
              <div className="w-3 h-3 rounded-full bg-primary/60" />
            </div>
            <span className="font-mono text-xs text-muted-foreground ml-2">
              <Terminal className="w-3 h-3 inline mr-1" />
              portfolio.exe
            </span>
          </div>

          {/* Terminal Content */}
          <div className="p-6 sm:p-8 text-left font-mono">
            <div className="text-muted-foreground text-sm mb-4">
              <TypingEffect
                text={t.hero.greeting}
                speed={40}
                onComplete={() => setShowTitle(true)}
              />
            </div>

            {showTitle && (
              <div className="space-y-4 animate-in fade-in duration-500">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-primary glow">
                  <GlitchText text={t.hero.name} glitchIntensity="low" />
                </h1>

                <h2 className="text-xl sm:text-2xl text-foreground">
                  <TypingEffect
                    text={t.hero.title}
                    speed={30}
                    delay={500}
                    onComplete={() => setShowContent(true)}
                  />
                </h2>
              </div>
            )}

            {showContent && (
              <div className="mt-6 space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-700">
                <p className="text-sm sm:text-base text-primary/80 font-mono">
                  {t.hero.subtitle}
                </p>

                <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl">
                  {t.hero.description}
                </p>

                <div className="pt-4">
                  <button
                    onClick={() => {
                      document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" })
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-mono text-sm rounded border border-primary hover:bg-transparent hover:text-primary transition-all box-glow"
                  >
                    <span className="text-primary-foreground hover:text-primary">{"> "}</span>
                    {t.hero.cta}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-6 h-6 text-primary/50" />
        </div>
      </div>
    </section>
  )
}
