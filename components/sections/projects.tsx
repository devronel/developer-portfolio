import { ArrowUpRight } from "lucide-react";

import { ButtonLink } from "@/components/site/button-link";
import { Container } from "@/components/site/container";
import {
  FeaturedProjectCard,
  ProjectCard,
} from "@/components/site/project-card";
import { SectionHeading } from "@/components/site/section-heading";
import { projects, socials } from "@/data/portfolio";

const githubUrl = socials.find((link) => link.icon === "github")?.href;

export function Projects() {
  const featured = projects.filter((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="scroll-mt-20 border-b border-border py-16 md:py-24"
    >
      <Container>
        <SectionHeading
          title="Things I've built"
          titleId="projects-title"
          description="Things I've built to test ideas, learn new tools, and gain hands-on experience with modern backend and frontend stacks."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((project) => (
            <FeaturedProjectCard
              key={project.slug}
              project={project}
              className="md:col-span-2"
            />
          ))}

          {rest.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          {githubUrl ? (
            <ButtonLink
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              variant="outline"
              size="sm"
              className="h-8 rounded-md px-3 text-sm"
            >
              GitHub Repositories
              <ArrowUpRight aria-hidden="true" />
            </ButtonLink>
          ) : null}

          <ButtonLink
            href="https://www.frontendmentor.io/profile/devronel?tab=solutions"
            target="_blank"
            rel="noreferrer"
            variant="outline"
            size="sm"
            className="h-8 rounded-md px-3 text-sm"
          >
            Frontend Mentor Solutions
            <ArrowUpRight aria-hidden="true" />
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
