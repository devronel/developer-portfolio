"use client";

import { Download, Menu } from "lucide-react";
import { useState } from "react";

import { ButtonLink } from "@/components/site/button-link";
import { SiteNav } from "@/components/site/site-nav";
import { StatusPill } from "@/components/site/status-pill";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { hasResume, profile } from "@/data/portfolio";

/** Nav menu for < md screens. */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        render={
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label="Open navigation menu"
            className="rounded-md md:hidden"
          />
        }
      >
        <Menu />
      </SheetTrigger>

      <SheetContent side="right" className="w-full sm:max-w-sm">
        <SheetHeader className="border-b border-border px-6 py-5 pr-14">
          <SheetTitle className="text-sm font-medium text-foreground">
            {profile.name}
          </SheetTitle>
          <SheetDescription className="text-sm text-muted-foreground">
            {profile.role}
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-6 overflow-y-auto px-6 py-6">
          <SiteNav orientation="column" onNavigate={() => setOpen(false)} />
          <StatusPill />
        </div>

        {hasResume && (
          <div className="mt-auto border-t border-border p-6">
            <ButtonLink
              href={profile.resumeUrl}
              download
              variant="outline"
              size="lg"
              className="h-10 w-full rounded-md text-sm"
            >
              <Download aria-hidden="true" />
              Download CV
            </ButtonLink>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
