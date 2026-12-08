import { MapPin } from "lucide-react";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="scroll-mt-20 border-b border-border py-16 md:py-24"
    >
      <Container>
        <SectionHeading
          title="Where I've worked"
          titleId="experience-title"
          description="My professional experience building and maintaining web applications."
        />

        <ol className="divide-y divide-border border-y border-border">
          {experience.map((entry) => (
            <li
              key={entry.hash}
              className="grid gap-4 py-8 md:grid-cols-[10rem_minmax(0,1fr)] md:gap-12"
            >
              <div className="space-y-1.5 text-sm text-muted-foreground">
                <p className="whitespace-nowrap">{entry.period}</p>
                <p className="flex items-start gap-1.5">
                  <MapPin
                    aria-hidden="true"
                    className="mt-0.5 size-3.5 shrink-0"
                  />
                  <span>{entry.location}</span>
                </p>
              </div>

              <div>
                <h3 className="text-lg font-medium tracking-tight">
                  {entry.role}
                  <span className="font-normal text-muted-foreground">
                    {" at "}
                    {entry.company}
                  </span>
                </h3>

                <ul className="mt-4 space-y-2 text-sm leading-6 text-muted-foreground">
                  {entry.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-3 h-px w-3 shrink-0 bg-muted-foreground/40"
                      />
                      <span className="text-pretty">{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
