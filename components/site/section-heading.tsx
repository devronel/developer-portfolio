import { cn } from "cn";
import type { ReactNode } from "react";

interface SectionHeadingProps {
  /** Two-digit index, e.g. "01". Omit for a plain heading. */
  index?: string;
  label?: string;
  /** Rendered as the section's `h2`; use the same text as `titleId`. */
  title: string;
  /** Id applied to the heading so the section can use `aria-labelledby`. */
  titleId: string;
  description?: ReactNode;
}

export function SectionHeading({
  index,
  label,
  title,
  titleId,
  description,
}: SectionHeadingProps) {
  const hasEyebrow = Boolean(index && label);

  return (
    <div className="mb-10 md:mb-14">
      {hasEyebrow ? (
        <p className="font-mono text-xs text-muted-foreground">
          <span className="text-primary">{"//"}</span> {index}. {label}
        </p>
      ) : null}
      <h2
        id={titleId}
        className={cn(
          "text-2xl font-semibold tracking-tight text-balance sm:text-3xl",
          hasEyebrow && "mt-3",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-3 max-w-2xl text-sm text-pretty text-muted-foreground sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
