import { Container } from "@/components/site/container";
import { MobileNav } from "@/components/site/mobile-nav";
import { SiteNav } from "@/components/site/site-nav";
import { ThemeToggle } from "@/components/site/theme-toggle";
import { profile } from "@/data/portfolio";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/80 bg-background/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-6">
        <a
          href="#top"
          className="text-sm font-medium tracking-tight transition-colors hover:text-primary"
        >
          {profile.name}
        </a>

        <div className="flex items-center gap-1.5">
          <SiteNav className="hidden md:block" />
          <span
            aria-hidden="true"
            className="mx-1 hidden h-4 w-px bg-border md:block"
          />
          <ThemeToggle />
          <MobileNav />
        </div>
      </Container>
    </header>
  );
}
