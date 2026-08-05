"use client";

import { MobileDrawer } from "@/components/mobile-drawer";
import { DesktopMegaNav } from "@/components/site-mega-nav";
import { RekeniWordmark } from "@/components/rekeni-wordmark";
import { ThemeToggle } from "@/components/theme-toggle";
import { cn } from "@/lib/utils";
import Link from "next/link";

const navLink =
  "text-[13px] text-muted-foreground hover:text-foreground transition-colors tracking-tight";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <div className="relative">
        <div className="flex justify-between items-center container mx-auto h-[var(--header-height)] px-6 gap-4">
          <Link href="/" title="rekeni" className="flex items-center shrink-0">
            <RekeniWordmark />
          </Link>

          <DesktopMegaNav />

          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <ThemeToggle />
            <Link
              href="/early-access"
              className={cn(navLink, "hidden xl:inline-flex")}
            >
              Open Dashboard
            </Link>
            <Link
              href="/early-access"
              className={cn(
                "text-[13px] h-8 px-4 inline-flex items-center rounded-full bg-foreground text-background hover:opacity-90 transition-opacity font-medium"
              )}
            >
              Talk to us
            </Link>
          </div>

          <div className="lg:hidden ml-auto flex items-center gap-2">
            <ThemeToggle />
            <MobileDrawer />
          </div>
        </div>
      </div>
    </header>
  );
}
