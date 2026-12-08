import { ExternalLink, FolderGit2 } from "lucide-react";
import { cn } from "cn";

import { ButtonLink } from "@/components/site/button-link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import type { Project } from "@/data/portfolio";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

function ProjectLinks({ project }: ProjectCardProps) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {project.links.map((item) => (
        <ButtonLink
          key={item.id}
          href={item.source}
          target="_blank"
          rel="noreferrer"
          variant="ghost"
          size="sm"
          className="h-auto gap-1.5 px-0 text-sm font-medium text-foreground hover:bg-transparent hover:text-primary"
        >
          {item.type === "source" ? (
            <>
              <FolderGit2 aria-hidden="true" />
              {item.label}
            </>
          ) : (
            <>
              <ExternalLink aria-hidden="true" />
              {item.label}
            </>
          )}
        </ButtonLink>
      ))}
    </div>
  );
}

function ProjectTags({ project }: ProjectCardProps) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {project.tags.map((tag) => (
        <li key={tag}>
          <Badge
            variant="secondary"
            className="h-auto rounded-md px-2 py-0.5 text-xs font-normal"
          >
            {tag}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

export function FeaturedProjectCard({
  project,
  className,
}: ProjectCardProps) {
  return (
    <Card
      className={cn(
        "rounded-lg border border-border bg-card ring-0 transition-colors duration-150 hover:border-foreground/20 focus-within:border-foreground/20 [--card-spacing:1.5rem]",
        className,
      )}
    >
      <CardHeader className="flex flex-row items-baseline justify-between gap-4">
        <h3 className="text-lg font-medium tracking-tight">{project.title}</h3>
        <span className="shrink-0 text-sm text-muted-foreground">
          {project.year}
        </span>
      </CardHeader>

      <CardContent className="grid gap-8 md:grid-cols-[minmax(0,1fr)_18rem] md:gap-12">
        <p className="max-w-2xl text-base leading-7 text-pretty text-muted-foreground">
          {project.summary}
        </p>

        <div className="md:border-l md:border-border md:pl-8">
          <h4 className="text-sm font-medium">Stack</h4>
          <div className="mt-2">
            <ProjectTags project={project} />
          </div>
          <div className="mt-5">
            <ProjectLinks project={project} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Card
      className={cn(
        "h-full rounded-lg border border-border bg-card ring-0 transition-colors duration-150 hover:border-foreground/20 focus-within:border-foreground/20 [--card-spacing:1.5rem]",
        className,
      )}
    >
      <CardHeader className="flex flex-row items-baseline justify-between gap-4">
        <h3 className="text-lg font-medium tracking-tight">{project.title}</h3>
        <span className="shrink-0 text-sm text-muted-foreground">
          {project.year}
        </span>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <p className="text-sm leading-6 text-pretty text-muted-foreground">
          {project.summary}
        </p>

        <div>
          <h4 className="text-sm font-medium">Stack</h4>
          <div className="mt-2">
            <ProjectTags project={project} />
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <ProjectLinks project={project} />
      </CardFooter>
    </Card>
  );
}
