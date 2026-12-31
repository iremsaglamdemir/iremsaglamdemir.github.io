"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import ThemeToggle from "@/components/theme-toggle"

export default function Navigation() {
  const pathname = usePathname()
  const [activeSection, setActiveSection] = useState(pathname.startsWith("/research") ? "research" : "home")

  // On the home page, highlight the menu item of the section currently in view.
  useEffect(() => {
    if (pathname !== "/") return
    const ids = ["home", "research", "teaching"]
    const update = () => {
      let current = "home"
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 120) current = id
      }
      // The last section may be too short to reach the top of the window.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = "teaching"
      setActiveSection(current)
    }
    update()
    window.addEventListener("scroll", update, { passive: true })
    return () => window.removeEventListener("scroll", update)
  }, [pathname])

  const navItems = [
    { id: "home", label: "Home", href: "/#home" },
    { id: "research", label: "Research", href: "/research" },
    { id: "teaching", label: "Teaching", href: "/#teaching" },
    { id: "cv", label: "CV", href: "/cv.pdf" },
  ]

  return (
    <nav className="sticky top-0 z-50 bg-band/95 backdrop-blur-sm border-b border-white/10 dark:border-b-2 dark:border-[#8a1c2c]">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="display whitespace-nowrap text-lg sm:text-2xl font-bold tracking-tight text-band-foreground hover:text-white transition-colors">
          Irem Saglamdemir
        </Link>

        <div className="flex items-center gap-4 sm:gap-7">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveSection(item.id)}
              className={`${item.id === "home" ? "hidden sm:inline " : ""}text-sm underline-offset-8 decoration-current decoration-2 transition-colors hover:underline ${
                activeSection === item.id ? "text-white font-bold" : "text-band-foreground/75 hover:text-white"
              }`}
            >
              {item.label}
            </a>
          ))}
          <ThemeToggle className="hidden sm:inline-flex" />
        </div>
      </div>
    </nav>
  )
}
