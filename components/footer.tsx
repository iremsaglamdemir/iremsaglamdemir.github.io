import XIcon from "@/components/x-icon"
import ThemeToggle from "@/components/theme-toggle"

export default function Footer() {
  return (
    <footer className="py-4 px-6 bg-band text-band-foreground dark:border-t-2 dark:border-[#8a1c2c]">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-band-foreground/75">
            © {new Date().getFullYear()} İrem Sağlamdemir <span aria-hidden="true" className="mx-1.5">·</span>{" "}
            <a
              href="mailto:irem.saglamdemir@tcmb.gov.tr"
              className="underline-offset-4 hover:text-white hover:underline transition-colors"
            >
              irem.saglamdemir@tcmb.gov.tr
            </a>
          </p>

          <div className="flex gap-4 items-center">
            <a
              href="mailto:iremsaglamdemir@gmail.com"
              className="text-sm text-band-foreground/75 hover:text-white transition-colors"
              title="Email"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
              </svg>
            </a>

            <a
              href="https://github.com/iremsaglamdemir"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-band-foreground/75 hover:text-white transition-colors"
              title="GitHub"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v 3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>

            <a
              href="https://x.com/iremsaglamdmr"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-band-foreground/75 hover:text-white transition-colors"
              title="X"
            >
              <XIcon size={14} />
            </a>
            <ThemeToggle className="inline-flex sm:hidden" />
          </div>
        </div>
        <p className="mt-3 border-t border-white/10 pt-3 text-center text-[11px] leading-snug text-band-foreground/70 sm:text-left">
          The views expressed on this website are those of the author and do not necessarily represent the official
          views of the Central Bank of the Republic of Türkiye.
        </p>
      </div>
    </footer>
  )
}
