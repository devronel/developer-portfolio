import { cn } from "cn";

import { profile } from "@/data/portfolio";

/** Quiet status line; hidden when `profile.availability.open` is false. */
export function StatusPill({ className }: { className?: string }) {
  if (!profile.availability.open) return null;

  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 text-sm text-muted-foreground",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="size-2 shrink-0 rounded-full bg-primary ring-4 ring-primary/10"
      />
      {profile.availability.label}
    </p>
  );
}
