"use client"

import { useI18n } from "@/lib/i18n"
import { Heart, Github, Mail } from "lucide-react"

export function Footer() {
  const { t } = useI18n()
  const currentYear = new Date().getFullYear()

  return (
    <footer className="py-8 px-4 border-t border-border bg-card/30">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <div className="font-mono text-xs text-muted-foreground">
            <span className="text-primary">{">"}</span> {currentYear} Manuel Lahitton.{" "}
            {t.footer.rights}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/MLahitton"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="mailto:mlahitton16@gmail.com"
              className="text-muted-foreground hover:text-primary transition-colors"
              aria-label="Email"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          {/* Made with */}
          <div className="font-mono text-xs text-muted-foreground flex items-center gap-1">
            {t.footer.madeWith}{" "}
            <Heart className="w-3 h-3 text-destructive fill-destructive animate-pulse" /> &{" "}
            <span className="text-primary">{"<code />"}</span>
          </div>
        </div>

        {/* Terminal-style footer decoration */}
        <div className="mt-6 pt-4 border-t border-border/50 font-mono text-xs text-muted-foreground/50 text-center">
          <p>{"// End of transmission"}</p>
          <p className="mt-1">
            <span className="text-primary/50">$</span> exit 0
          </p>
        </div>
      </div>
    </footer>
  )
}
