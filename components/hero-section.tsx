"use client"

import { Mail, AtSign, Linkedin } from "lucide-react"
import XIcon from "@/components/x-icon"

const iconLink =
  "inline-flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted-foreground hover:border-accent hover:text-accent transition-colors"

export default function HeroSection() {
  return (
    <section id="home">
      {/* Colored band: name and title */}
      <div className="bg-band text-band-foreground px-6 pt-14 pb-28 md:pt-20 md:pb-16 dark:border-b dark:border-border">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[14rem_1fr] gap-x-12">
          <div className="hidden md:block" aria-hidden="true" />
          <div className="space-y-3 text-center md:text-left">
            <h1 className="display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white">
              Irem Saglamdemir
            </h1>
            <p className="text-lg leading-relaxed text-band-foreground/75">
              Research Economist
              <br />
              <span className="font-bold text-band-foreground">Central Bank of the Republic of Türkiye</span>
            </p>
          </div>
        </div>
      </div>

      {/* Photo overlaps the band; bio sits on the page */}
      <div className="px-6 pb-20">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-[14rem_1fr] gap-x-12 gap-y-10">
          {/* Headshot and Contact */}
          <div className="-mt-20 md:-mt-44">
            <div className="w-40 h-40 md:w-48 md:h-48 mx-auto rounded-xl bg-secondary overflow-hidden border-4 border-background shadow-md">
              <img src="/profil.jpeg" alt="Irem Saglamdemir" className="w-full h-full object-cover" />
            </div>
            <div className="mt-6 text-center space-y-4">
              <div className="flex justify-center gap-3">
                <a
                  href="mailto:iremsaglamdemir@gmail.com"
                  className={iconLink}
                  aria-label="Email: iremsaglamdemir@gmail.com"
                  title="iremsaglamdemir@gmail.com"
                >
                  <Mail size={18} />
                </a>
                <a
                  href="mailto:irem.saglamdemir@tcmb.gov.tr"
                  className={iconLink}
                  aria-label="Work email: irem.saglamdemir@tcmb.gov.tr"
                  title="irem.saglamdemir@tcmb.gov.tr"
                >
                  <AtSign size={18} />
                </a>
                <a href="https://linkedin.com/in/irem-sağlamdemir" className={iconLink} aria-label="LinkedIn">
                  <Linkedin size={18} />
                </a>
                <a href="https://x.com/iremsaglamdmr" className={iconLink} aria-label="X">
                  <XIcon size={16} />
                </a>
              </div>
              <div className="pt-4 border-t border-border">
                <a
                  href="https://www.tcmb.gov.tr/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-balance text-xs leading-relaxed text-muted-foreground underline-offset-4 hover:text-accent hover:underline transition-colors"
                >
                  Central Bank of the Republic of Türkiye
                </a>
              </div>
            </div>
          </div>

          {/* Bio */}
          <div className="space-y-6 md:pt-12">
            <div className="space-y-4 max-w-2xl">
              <p className="text-[17px] leading-[1.7] text-foreground">
                I am a Research Economist in the Foreign Trade and Firm Dynamics Research Division within the
                Structural Economic Research Department at the Central Bank of the Republic of Türkiye (CBRT). I
                received my Ph.D. in Economics from Universidad Carlos III de Madrid in 2026.
              </p>
              <p className="text-[17px] leading-[1.7] text-foreground">
                I am an applied microeconomist interested in labor markets, firm behavior, economic history, and
                political economy. My research examines the effects of economic shocks, institutional changes, and
                public policies on individual behavior, firm performance, and market outcomes. I am particularly
                interested in using microdata and causal inference methods to understand economic adjustment at the
                individual, firm, and regional levels.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
