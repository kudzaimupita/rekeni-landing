"use client";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";
import Link from "next/link";

const DunesBackground = dynamic(
  () => import("@/components/spline/DunesBackground"),
  { ssr: false }
);

const HeroSpline = dynamic(() => import("@/components/spline/HeroSpline"), {
  ssr: false,
  loading: () => (
    <div className="absolute inset-0 bg-transparent flex items-center justify-center">
      <div className="size-8 rounded-full border-2 border-border border-t-emerald-500/80 animate-spin" />
    </div>
  ),
});

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section id="hero" className="relative">
      <div className="relative mx-auto container max-w-[var(--container-max-width)]">
        <div className="relative overflow-hidden border-x border-border bg-background">
          <DunesBackground className="z-0 opacity-90 dark:opacity-55" />

          {/* Text-side wash only — right / 3D column stays clean */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full lg:w-[52%] bg-gradient-to-r from-background via-background/88 to-transparent"
          />

          <div className="relative z-[2] grid grid-cols-1 lg:grid-cols-2 min-h-[min(82vh,760px)]">
            <div className="flex flex-col justify-center items-start text-left px-6 sm:px-10 lg:px-14 py-16 sm:py-20 lg:py-24 max-w-xl">
              <motion.div
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background/75 dark:bg-background/60 backdrop-blur-sm pl-1.5 pr-3 py-1 mb-5"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease }}
              >
                <span className="inline-flex items-center rounded-full bg-foreground px-2 py-0.5 text-[10px] font-medium tracking-wide text-background uppercase">
                  Beta
                </span>
                <span className="text-xs text-muted-foreground">
                  Private access now open
                </span>
              </motion.div>

              <motion.h1
                className="text-[2.4rem] sm:text-[2.85rem] lg:text-[3.25rem] font-semibold tracking-[-0.04em] text-foreground leading-[1.05]"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.05, ease }}
              >
                Hardware for every system.
              </motion.h1>

              <motion.p
                className="mt-5 text-[15px] sm:text-base text-muted-foreground leading-relaxed max-w-sm"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.12, ease }}
              >
                Automotive. Access. Security. Energy. One stack from board to
                fleet.
              </motion.p>

              <motion.div
                className="mt-9 flex items-center gap-3"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.2, ease }}
              >
                <Link
                  href="/early-access"
                  className={cn(
                    buttonVariants({ variant: "default" }),
                    "h-11 px-6 rounded-full bg-foreground text-background hover:opacity-90 text-sm font-medium"
                  )}
                >
                  Talk to us
                </Link>
                <Link
                  href="/early-access"
                  className="h-11 px-3 inline-flex items-center text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Open Dashboard
                </Link>
              </motion.div>
            </div>

            <motion.div
              className="relative border-t lg:border-t-0 lg:border-l border-border/40 min-h-[360px] sm:min-h-[440px] lg:min-h-full bg-transparent"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease }}
            >
              <HeroSpline className="absolute inset-0" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
