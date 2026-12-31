import { Award } from "lucide-react"

const awardBadge =
  "inline-flex h-[22px] w-[22px] items-center justify-center rounded-full border border-accent/40 bg-accent/10 align-middle text-accent"

function AwardBadge() {
  return (
    <span className={awardBadge} role="img" aria-label="Award for Excellence in Teaching" title="Award for Excellence in Teaching">
      <Award size={13} aria-hidden="true" />
    </span>
  )
}

// "Fall 2022 (*), Fall 2023" -> terms, with a badge after each term marked (*)
function Years({ value }: { value: string }) {
  const terms = value.split(", ")
  return (
    <>
      {terms.map((term, i) => {
        const awarded = term.includes("(*)")
        return (
          <span key={i} className="whitespace-nowrap">
            {term.replace(" (*)", "")}
            {awarded && (
              <>
                {" "}
                <AwardBadge />
              </>
            )}
            {i < terms.length - 1 && ", "}
          </span>
        )
      }).flatMap((el, i) => (i === 0 ? [el] : [" ", el]))}
    </>
  )
}

export default function TeachingSection() {
  const teachingExperience = [
    {
      course: "Global Health",
      institution: "UC3M",
      role: "Teaching Assistant",
      mainInstructor: "Daniel Rees",
      degree: "Bachelor's Degree in Economics",
      years: "Spring 2025, Spring 2024",
    },
    {
      course: "Labor Economics",
      institution: "UC3M",
      role: "Teaching Assistant",
      mainInstructor: "Luigi Minale",
      degree: "Bachelor's Degree in Economics",
      years: "Fall 2022 (*), Fall 2023",
    },
    {
      course: "Econometrics",
      institution: "UC3M",
      role: "Teaching Assistant",
      mainInstructor: "Carlos Velasco",
      degree: "Bachelor's Degree in International Studies and Economics",
      years: "Spring 2022, Spring 2023",
    },
    {
      course: "Economics I, Microeconomics",
      institution: "UC3M",
      role: "Teaching Assistant",
      mainInstructor: "Johannes Schneider",
      degree: "Bachelor's Degree in Economics",
      years: "Fall 2021 (*), Fall 2024, Fall 2025",
    },
    {
      course: "Mathematical Statistics II",
      institution: "Bogazici University",
      role: "Teaching Assistant",
      mainInstructor: "Ozan Hatipoglu",
      degree: "Bachelor's Degree in Economics",
      years: "Spring 2020",
    },
  ]

  return (
    <section id="teaching" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="serif text-3xl md:text-4xl font-semibold mb-4 text-foreground">Teaching</h2>
        <p className="text-base text-foreground leading-relaxed mb-8 max-w-3xl">
          I have served as a teaching assistant across a wide range of undergraduate courses. Over time, these
          experiences have shaped a teaching philosophy centered on active learning and self-directed discovery.
        </p>

        {/* Phones: stacked list, so the years (and award marks) are visible without sideways scrolling */}
        <ul className="md:hidden mb-8 divide-y divide-border border-y border-border">
          {teachingExperience.map((exp, idx) => (
            <li key={idx} className="py-4">
              <p className="text-base font-bold text-foreground">{exp.course}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {exp.institution} · {exp.mainInstructor}
              </p>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                <Years value={exp.years} />
              </p>
            </li>
          ))}
        </ul>

        <div className="hidden md:block overflow-x-auto mb-8">
          <table className="w-full text-[15px]">
            <thead>
              <tr className="border-b border-foreground/25">
                <th className="text-left py-3 pr-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">Course</th>
                <th className="text-left py-3 pr-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">Institution</th>
                <th className="text-left py-3 pr-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">Main Instructor</th>
                <th className="text-left py-3 pr-6 text-xs font-bold uppercase tracking-wider text-muted-foreground">Years</th>
              </tr>
            </thead>
            <tbody>
              {teachingExperience.map((exp, idx) => (
                <tr key={idx} className="border-b border-border hover:bg-secondary/40 transition-colors">
                  <td className="py-3.5 pr-6 text-foreground">{exp.course}</td>
                  <td className="py-3.5 pr-6 text-muted-foreground">{exp.institution}</td>
                  <td className="py-3.5 pr-6 text-muted-foreground">{exp.mainInstructor}</td>
                  <td className="py-3.5 pr-6 text-muted-foreground">
                    <Years value={exp.years} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <AwardBadge />
          Award for Excellence in Teaching
        </p>
        <p className="text-sm text-muted-foreground mt-4">Class materials are available upon request.</p>
      </div>
    </section>
  )
}
