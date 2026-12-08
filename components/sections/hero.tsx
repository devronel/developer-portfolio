import { ArrowRight, Download } from "lucide-react";

import { ButtonLink } from "@/components/site/button-link";
import { Container } from "@/components/site/container";
import { SocialLinks } from "@/components/site/social-links";
import { StatusPill } from "@/components/site/status-pill";
import { hasResume, profile } from "@/data/portfolio";

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="border-b border-border"
    >
      <Container className="py-20 md:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_15rem] lg:items-end lg:gap-20">
          <div className="max-w-2xl">
            <StatusPill />

            <h1
              id="hero-title"
              className="mt-5 text-4xl font-semibold tracking-tight text-balance sm:text-5xl md:text-6xl"
            >
              {profile.name}
            </h1>

            <p className="mt-3 text-lg text-muted-foreground">
              {profile.role}
              <span aria-hidden="true" className="px-2 text-border">
                /
              </span>
              {profile.location}
            </p>

            <p className="mt-6 max-w-xl text-base leading-7 text-pretty text-muted-foreground sm:text-lg">
              {profile.tagline}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <ButtonLink
                href="#projects"
                size="lg"
                className="h-10 rounded-md px-4 text-sm"
              >
                View projects
                <ArrowRight aria-hidden="true" />
              </ButtonLink>

              {hasResume && (
                <ButtonLink
                  href={profile.resumeUrl}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline"
                  size="lg"
                  className="h-10 rounded-md px-4 text-sm"
                >
                  <Download aria-hidden="true" />
                  Download CV
                </ButtonLink>
              )}
            </div>

            <SocialLinks className="mt-8 flex items-center gap-2" />
          </div>

          <div className="border-t border-border pt-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pb-1 lg:pl-8">
            <h2 className="text-sm font-medium">Core stack</h2>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted-foreground sm:grid-cols-4 lg:grid-cols-1">
              {profile.stack.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
