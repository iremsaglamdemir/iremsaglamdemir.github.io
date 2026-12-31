import type React from "react"
import type { Metadata } from "next"
import { Playfair_Display, Source_Serif_4, Lato } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

// Display face: only the name in the header band and the navigation.
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
})

// Calmer serif for section and paper titles.
const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-source-serif",
})

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-sans",
})

export const metadata: Metadata = {
  title: "İrem Sağlamdemir",
  description:
    "Personal academic website of İrem Sağlamdemir, Research Economist at the Central Bank of the Republic of Türkiye.",
  keywords: ["economics", "academic", "research", "Universidad Carlos III"],
  openGraph: {
    title: "İrem Sağlamdemir",
    description: "Research Economist at the Central Bank of the Republic of Türkiye",
    type: "website",
  },
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Apply the saved theme before first paint, so the page does not flash light. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `try{if(localStorage.getItem("theme")==="dark")document.documentElement.classList.add("dark")}catch(e){}`,
          }}
        />
      </head>
      <body className={`${lato.variable} ${playfair.variable} ${sourceSerif.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
