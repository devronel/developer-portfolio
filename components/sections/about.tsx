import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { profile } from "@/data/portfolio";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="scroll-mt-20 border-b border-border py-16 md:py-24"
    >
      <Container>
        <SectionHeading
          title="Passionate About Building Great Web Apps"
          titleId="about-title"
          description="Curious by nature, I enjoy learning how things work, solving problems, and growing as a developer."
        />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_15rem] lg:gap-20">
          <div className="max-w-prose space-y-5 text-base leading-7 text-pretty text-muted-foreground">
            {profile.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>

          <aside
            aria-labelledby="about-facts-title"
            className="lg:border-l lg:border-border lg:pl-8"
          >
            <h3 id="about-facts-title" className="text-sm font-medium">
              At a glance
            </h3>
            <dl className="mt-4 divide-y divide-border border-y border-border">
              <div className="py-4">
                <dt className="text-sm text-muted-foreground">Based in</dt>
                <dd className="mt-1 text-sm">{profile.location}</dd>
              </div>
              <div className="py-4">
                <dt className="text-sm text-muted-foreground">Role</dt>
                <dd className="mt-1 text-sm">{profile.role}</dd>
              </div>
              <div className="py-4">
                <dt className="text-sm text-muted-foreground">Status</dt>
                <dd className="mt-1 text-sm">
                  {profile.availability.open
                    ? profile.availability.label
                    : "Not looking right now"}
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </Container>
    </section>
  );
}
