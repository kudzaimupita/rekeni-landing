"use client";

import { mainNav, type NavSection } from "@/lib/nav";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

function MegaPanel({
  section,
  onNavigate,
}: {
  section: NavSection;
  onNavigate: () => void;
}) {
  if (!section.columns?.length) return null;

  return (
    <div className="border-t border-border bg-background/95 backdrop-blur-xl shadow-[0_30px_80px_rgba(0,0,0,0.12)]">
      <div className="container mx-auto px-6 py-8">
        <Link
          href={section.href}
          onClick={onNavigate}
          className="inline-flex text-sm font-medium text-foreground hover:text-foreground/80 mb-6"
        >
          View all {section.label.toLowerCase()} →
        </Link>
        <div className="grid grid-cols-12 gap-8">
          <div
            className={cn(
              "col-span-12 grid gap-8",
              section.featured ? "lg:col-span-9" : "lg:col-span-12",
              section.columns.length >= 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
            )}
          >
            {section.columns.map((col) => (
              <div key={col.title}>
                <p className="text-[11px] uppercase tracking-[0.22em] text-muted-foreground mb-4">
                  {col.title}
                </p>
                <ul className="space-y-1">
                  {col.items.map((item) => (
                    <li key={item.label}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        className="group block rounded-lg px-3 py-2.5 -mx-3 hover:bg-accent transition-colors"
                      >
                        <span className="block text-sm text-foreground font-medium tracking-tight">
                          {item.label}
                        </span>
                        {item.description ? (
                          <span className="block text-xs text-muted-foreground mt-0.5 leading-snug">
                            {item.description}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {section.featured ? (
            <div className="col-span-12 lg:col-span-3">
              <Link
                href={section.featured.href}
                onClick={onNavigate}
                className="flex h-full min-h-[140px] flex-col justify-between rounded-2xl border border-border bg-secondary/40 p-5 hover:bg-secondary/70 transition-colors"
              >
                <div>
                  <p className="text-[11px] uppercase tracking-[0.22em] text-emerald-600 dark:text-emerald-400/90 mb-3">
                    Featured
                  </p>
                  <p className="text-sm font-medium text-foreground tracking-tight">
                    {section.featured.label}
                  </p>
                  <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                    {section.featured.description}
                  </p>
                </div>
                <span className="text-xs text-muted-foreground mt-6">Explore →</span>
              </Link>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

const navItem =
  "px-3 py-2 text-[13px] tracking-tight transition-colors inline-flex items-center text-muted-foreground hover:text-foreground";

export function DesktopMegaNav() {
  const pathname = usePathname();
  const [openKey, setOpenKey] = useState<string | null>(null);
  const active = mainNav.find((s) => s.label === openKey && !s.simple);

  const close = useCallback(() => setOpenKey(null), []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [close]);

  return (
    <>
      {active ? (
        <button
          type="button"
          aria-label="Close menu"
          className="fixed inset-0 top-[var(--header-height)] z-30 bg-black/20 dark:bg-black/45 cursor-default"
          onClick={close}
        />
      ) : null}

      <div
        className="hidden lg:flex flex-1 justify-center self-stretch relative z-40"
        onMouseLeave={() => setOpenKey(null)}
      >
        <div className="flex items-center gap-1 xl:gap-2">
          {mainNav.map((section) => {
            const isOpen = openKey === section.label;
            if (section.simple) {
              return (
                <Link
                  key={section.label}
                  href={section.href}
                  className={navItem}
                  onClick={close}
                >
                  {section.label}
                </Link>
              );
            }
            return (
              <Link
                key={section.label}
                href={section.href}
                className={cn(navItem, isOpen && "text-foreground")}
                aria-expanded={isOpen}
                onClick={close}
                onMouseEnter={() => setOpenKey(section.label)}
              >
                {section.label}
              </Link>
            );
          })}
        </div>

        <div
          className={cn(
            "absolute left-1/2 -translate-x-1/2 top-full w-screen max-w-[100vw] transition-[opacity,transform] duration-200",
            active
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 -translate-y-1 pointer-events-none"
          )}
        >
          {active ? <MegaPanel section={active} onNavigate={close} /> : null}
        </div>
      </div>
    </>
  );
}
