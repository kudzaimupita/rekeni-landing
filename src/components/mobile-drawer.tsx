"use client";

import { RekeniWordmark } from "@/components/rekeni-wordmark";
import { buttonVariants } from "@/components/ui/button";
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer";
import { mainNav } from "@/lib/nav";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useState } from "react";
import { IoChevronDown, IoMenuSharp } from "react-icons/io5";

export function MobileDrawer() {
  const [open, setOpen] = useState(false);
  const [openSection, setOpenSection] = useState<string | null>(null);

  const close = () => {
    setOpen(false);
    setOpenSection(null);
  };

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        <button type="button" aria-label="Open menu" className="p-1">
          <IoMenuSharp className="text-2xl text-muted-foreground" />
        </button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader className="px-6 text-left">
          <DrawerTitle className="sr-only">Navigation</DrawerTitle>
          <Link href="/" title="rekeni" className="flex items-center" onClick={close}>
            <RekeniWordmark />
          </Link>
          <DrawerDescription className="text-muted-foreground pt-2">
            Hardware for every system.
          </DrawerDescription>
        </DrawerHeader>

        <nav className="flex flex-col px-6 pb-4 max-h-[55vh] overflow-y-auto">
          {mainNav.map((section) => {
            const expanded = openSection === section.label;
            if (section.simple) {
              return (
                <Link
                  key={section.label}
                  href={section.href}
                  onClick={close}
                  className="py-3 text-[15px] text-foreground border-b border-border"
                >
                  {section.label}
                </Link>
              );
            }
            return (
              <div key={section.label} className="border-b border-border">
                <div className="flex items-center">
                  <Link
                    href={section.href}
                    onClick={close}
                    className="flex-1 py-3 text-[15px] text-foreground"
                  >
                    {section.label}
                  </Link>
                  <button
                    type="button"
                    aria-label={`Expand ${section.label}`}
                    className="p-3 text-muted-foreground"
                    onClick={() =>
                      setOpenSection(expanded ? null : section.label)
                    }
                  >
                    <IoChevronDown
                      className={cn(
                        "transition-transform",
                        expanded && "rotate-180"
                      )}
                    />
                  </button>
                </div>
                {expanded ? (
                  <div className="pb-3 space-y-4">
                    {section.columns?.map((col) => (
                      <div key={col.title}>
                        <p className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground mb-2">
                          {col.title}
                        </p>
                        <ul className="space-y-2">
                          {col.items.map((item) => (
                            <li key={item.label}>
                              <Link
                                href={item.href}
                                onClick={close}
                                className="block text-sm text-muted-foreground hover:text-foreground"
                              >
                                {item.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            );
          })}
          <Link
            href="/early-access"
            onClick={close}
            className="py-3 text-[15px] text-foreground"
          >
            Open Dashboard
          </Link>
        </nav>

        <DrawerFooter className="gap-2">
          <Link
            href="/early-access"
            onClick={close}
            className={cn(
              buttonVariants({ variant: "default" }),
              "rounded-full bg-foreground text-background hover:opacity-90"
            )}
          >
            Talk to us
          </Link>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}
