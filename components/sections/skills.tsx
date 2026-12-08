import { Code2, Monitor, Server, Wrench } from "lucide-react";
import { cn } from "cn";

import { Container } from "@/components/site/container";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { skillGroups } from "@/data/portfolio";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Languages: Code2,
  Frontend: Monitor,
  Backend: Server,
  Tooling: Wrench,
};

export function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-title"
      className="scroll-mt-20 border-b border-border py-16 md:py-24"
    >
      <Container>
        <SectionHeading
          title="Tools I reach for"
          titleId="skills-title"
          description="No proficiency bars - just the things I use often enough to have opinions about."
        />

        <div className="grid overflow-hidden rounded-lg border border-border bg-background sm:grid-cols-2">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.category] ?? Code2;

            return (
              <div
                key={group.category}
                className={cn(
                  "p-5 sm:p-6",
                  index > 0 && "border-t border-border",
                  index === 1 && "sm:border-t-0",
                  index % 2 === 0 && "sm:border-r sm:border-border",
                )}
              >
                <div className="flex items-center gap-3">
                  <span className="flex size-8 items-center justify-center rounded-md bg-muted text-muted-foreground">
                    <Icon aria-hidden="true" className="size-4" />
                  </span>
                  <h3 className="text-sm font-medium">{group.category}</h3>
                </div>

                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li key={item}>
                      <Badge
                        variant="secondary"
                        className="h-auto rounded-md px-2.5 py-1 text-xs font-normal"
                      >
                        {item}
                      </Badge>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
