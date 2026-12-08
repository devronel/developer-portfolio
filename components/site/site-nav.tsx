"use client";

import { cn } from "cn";

import { navItems, sectionIds } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/use-active-section";

interface SiteNavProps {
  className?: string;
  itemClassName?: string;
  /** Close the mobile sheet after a link is followed. */
  onNavigate?: () => void;
  orientation?: "row" | "column";
}

/** Anchor list with a scroll spy — one `nav` used by the navbar and the sheet. */
export function SiteNav({
  className,
  itemClassName,
  onNavigate,
  orientation = "row",
}: SiteNavProps) {
  const activeId = useActiveSection(sectionIds);

  return (
    <nav aria-label="Sections" className={className}>
      <ul
        className={cn(
          "flex",
          orientation === "row" ? "items-center gap-0.5" : "flex-col",
        )}
      >
        {navItems.map((item) => {
          const isActive = activeId === item.href.replace("#", "");

          return (
            <li
              key={item.href}
              className={cn(
                orientation === "column" &&
                  "border-b border-border last:border-b-0",
              )}
            >
              <a
                href={item.href}
                onClick={onNavigate}
                aria-current={isActive ? "location" : undefined}
                className={cn(
                  "inline-flex whitespace-nowrap transition-colors",
                  orientation === "row"
                    ? "px-3 py-2 text-sm"
                    : "w-full py-3 text-sm",
                  isActive
                    ? "font-medium text-foreground"
                    : "text-muted-foreground hover:text-foreground",
                  itemClassName,
                )}
              >
                {item.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
