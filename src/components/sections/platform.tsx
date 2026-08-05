"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";

const layers = [
  {
    step: "01",
    title: "Device",
    description:
      "Purpose-built boards and modules. Provisions over hotspot, speaks MQTT, reconnects on its own.",
  },
  {
    step: "02",
    title: "Edge",
    description:
      "Hubs bridge radios and run local logic. Automations keep working when the link drops.",
  },
  {
    step: "03",
    title: "Control plane",
    description:
      "One dashboard for live state, history, schedules, and remote actions across every site.",
  },
  {
    step: "04",
    title: "Fleet",
    description:
      "Workspaces, roles, and provisioning at scale — from a single install to thousands of nodes.",
  },
];

export function Platform({ showViewAll = false }: { showViewAll?: boolean }) {
  return (
    <section className="relative">
      <div className="relative mx-auto container max-w-[var(--container-max-width)]">
        <div className="border-x border-t px-6 sm:px-10 lg:px-16 py-16 sm:py-20 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground font-medium">
            Platform
          </p>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground leading-[1.1]">
            From silicon to fleet.
          </h2>
          <p className="mt-4 text-[15px] text-muted-foreground max-w-md mx-auto leading-relaxed">
            Same stack whether you ship ten devices or ten thousand — hardware,
            edge, cloud, and ops in one line.
          </p>
          {showViewAll ? (
            <Link
              href="/platform"
              className="mt-6 inline-block text-[14px] text-muted-foreground hover:text-foreground transition-colors"
            >
              Platform details <span aria-hidden>→</span>
            </Link>
          ) : null}
        </div>

        <div className="border-x border-t border-b">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
            {layers.map((layer, index) => (
              <div
                key={layer.step}
                className={cn(
                  "px-8 py-10 text-left border-b sm:border-b lg:border-b-0 lg:border-r last:border-r-0",
                  index === 1 && "sm:border-r",
                  index >= 2 && "sm:border-b-0",
                  index === 3 && "lg:border-r-0"
                )}
              >
                <p className="text-[11px] tabular-nums tracking-[0.2em] text-muted-foreground font-medium">
                  {layer.step}
                </p>
                <h3 className="mt-3 text-[17px] font-medium tracking-tight text-foreground">
                  {layer.title}
                </h3>
                <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
                  {layer.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
