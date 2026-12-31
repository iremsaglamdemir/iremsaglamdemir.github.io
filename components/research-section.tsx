"use client"

import { useState } from "react"
import { ChevronDown, FileText } from "lucide-react"
import Link from "next/link"

export default function ResearchSection() {
  const [expandedId, setExpandedId] = useState<number | null>(null)

  const papers = [
    {
      id: 1,
      tags: ["Economic History", "Cultural Persistence", "Entrepreneurship"],
      title: "The Latent Legacy of Prohibition: Resistance Culture and Modern Entrepreneurial Resilience",
      abstract:
        "This paper examines whether early 20th century state-level prohibitions on the sale and manufacture of alcohol influenced entrepreneurial responses to the COVID-19 crisis. During the period 1880-1920, approximately 1,600 counties in the United States voluntarily went dry, while an almost equal number were forced to comply with state-level prohibitions. I argue that being forced to become dry fostered a long-lasting latent culture of adaptation and informal entrepreneurship. Using county-level data from 2010–2023, I find that exposure to forced prohibition is associated with a surge in new business applications in the aftermath of the COVID-19 shock. This effect appears to be more pronounced in areas with low remote-work feasibility and stronger anti-prohibition sentiment. My results suggest that informal entrepreneurial norms rooted in the resistance to prohibition had an enduring impact on economic adaptability and entrepreneurship.",
      pdfUrl: "/jmp.pdf",
      status: "Submitted",
      isJobMarket: true,
    },
    {
      id: 2,
      tags: ["Political Economy", "Media", "Natural Disasters"],
      title: "Natural Disasters, Media Narratives, and Electoral Behavior: Evidence from the 2023 Turkish Earthquake",
      abstract:
        "Natural disasters can reshape electoral outcomes by altering public perceptions and information flows. This study examines Turkey's catastrophic earthquake of February 2023 using an event-study framework and spatial variation in exposure. Estimates indicate that disaster exposed areas experienced an immediate 7 percentage-point increase in the incumbent's vote share in the May 2023 elections. This temporary rise appears to be linked to short-term rally-around-the-flag dynamics and media narratives emphasizing unity, while aid distribution does not account for the observed increase. The results contribute to the broader literature on crisis response, information environments, and voting behavior in highly centralized political systems.",
      pdfUrl: "/earthquake_paper.pdf",
      status: "Submitted",
    },
    {
      id: 3,
      tags: ["Labor Economics", "Cultural Persistence", "Entrepreneurship"],
      title: "Frontier Culture and Modern Labor Market Resilience: Evidence from the Great Resignation",
      abstract:
        "Can cultural orientation be at the root of new labor and entrepreneurial trends triggered by the COVID-19 shock in the U.S.? The frontier conditions that shaped early American settlement are known to foster self-reliance, inventiveness, and rugged individualism—traits that may influence labor supply decisions in the face of uncertainty. Using the Total Frontier Experience (TFE) measure and modern census data on job quits and new business applications, I show that counties with greater historical frontier exposure experienced significantly higher rates of both voluntary quitting and self-employment following the COVID-19 shock. These patterns reflect the broader labor market shifts often characterized as the Great Resignation. The results are robust to controls for pandemic severity, resistance to vaccine mandates, and variation in government transfers.",
      pdfUrl: "/culture_paper.pdf",
    },
    {
      id: 4,
      tags: ["Economic History", "Gender Norms", "Conflict"],
      title: "Childhood War Exposure and the Long-Run Gender Norms: Evidence from the WWII",
      abstract:
        "This project examines how exposure to warfare during childhood shapes long-run gender norms and attitudes. I compile novel historical datasets on WWII exposure, linked with contemporary survey data on gender attitudes and behaviors. Preliminary analysis suggests that early-life exposure to war correlates with persistent differences in gender role attitudes. Ongoing work focuses on refining exposure measures and testing mechanisms. The historical dataset will be available upon completion of the project.",
    },
  ]

  const getFirstSentence = (text: string) => {
    // A sentence ends at . ! or ? followed by whitespace and a capital letter (or the end of the text),
    // unless the period closes an initialism such as "U.S." (which would otherwise cut the sentence short).
    const end = /[.!?](?=\s+[A-Z]|\s*$)/g
    let m: RegExpExecArray | null
    while ((m = end.exec(text)) !== null) {
      const before = text.slice(0, m.index + 1)
      if (/(?:^|[\s(])(?:[A-Z]\.)+$/.test(before) && m.index + 1 < text.trimEnd().length) continue
      return before
    }
    return text
  }

  return (
    <section id="research" className="py-24 px-6 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <h2 className="serif text-3xl md:text-4xl font-semibold text-foreground">Research</h2>
          <Link href="/research" className="text-sm font-bold text-accent underline-offset-4 hover:underline">
            View All Research →
          </Link>
        </div>
        <p className="text-muted-foreground mb-10 leading-relaxed max-w-3xl">
          My work studies how historical institutions, culture, and large shocks shape present-day economic and
          political behavior, using microdata and quasi-experimental methods.
        </p>

        <div className="space-y-5">
          {papers.map((paper) => (
            <div
              key={paper.id}
              className={`rounded-lg border bg-card p-6 md:p-8 transition-shadow ${
                paper.isJobMarket ? "border-accent/40 border-l-4 border-l-accent shadow-sm" : "border-border hover:shadow-sm"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between mb-3 gap-x-4 gap-y-2">
                <h3 className="serif text-xl md:text-[1.375rem] leading-snug font-semibold text-foreground flex-1 min-w-[16rem]">{paper.title}</h3>
                {paper.isJobMarket && (
                  <span className="inline-block rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-accent whitespace-nowrap">
                    Job Market Paper
                  </span>
                )}
              </div>

              <div className="mb-3 flex flex-wrap items-center gap-1.5">
                {paper.status && <span className="inline-block rounded-full border border-border bg-secondary/50 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-muted-foreground">{paper.status}</span>}
                {paper.tags.map((tag) => (
                  <span key={tag} className="inline-block rounded-full bg-accent/10 px-2.5 py-0.5 text-xs text-accent">
                    {tag}
                  </span>
                ))}
              </div>

              {expandedId !== paper.id && (
                <p className="text-[15px] text-muted-foreground mb-4 leading-relaxed">{getFirstSentence(paper.abstract)}</p>
              )}

              <div className="flex items-center gap-5">
                <button
                  onClick={() => setExpandedId(expandedId === paper.id ? null : paper.id)}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <ChevronDown
                    size={16}
                    className={`flex-shrink-0 text-accent transition-transform duration-300 ${
                      expandedId === paper.id ? "rotate-180" : ""
                    }`}
                  />
                  {expandedId === paper.id ? "Hide Abstract" : "Show Abstract"}
                </button>
                {paper.pdfUrl ? (
                  <a
                    href={paper.pdfUrl}
                    className="flex items-center gap-1.5 text-sm font-bold text-accent underline-offset-4 hover:underline"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FileText size={16} />
                    PDF
                  </a>
                ) : (
                  <span className="text-sm italic text-muted-foreground">Draft available upon request</span>
                )}

              </div>

              {expandedId === paper.id && (
                <div className="mt-5 border-l-2 border-accent/40 pl-4">
                  <p className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-2">Abstract</p>
                  <p className="text-[15px] text-foreground leading-[1.7]">{paper.abstract}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
