"use client";

import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";

export function ValueProps() {
  // Keep three — enterprise calm, not a feature wall
  const props = siteConfig.valueProps.slice(0, 3);

  return (
    <section className="relative">
      <div className="relative mx-auto container max-w-[var(--container-max-width)]">
        <div className="border-x border-t px-6 sm:px-10 lg:px-16 py-16 sm:py-20 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground font-medium">
            Solutions
          </p>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground leading-[1.1]">
            One platform. Any vertical.
          </h2>
        </div>

        <div className="border-x border-t border-b">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {props.map((prop, index) => (
              <div
                key={prop.headline}
                className={cn(
                  "px-8 py-12 text-left border-b md:border-b-0 md:border-r last:border-r-0 last:border-b-0",
                  index === 2 && "md:border-r-0"
                )}
              >
                <h3 className="text-[17px] font-medium tracking-tight text-foreground">
                  {prop.headline}
                </h3>
                <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed max-w-xs">
                  {prop.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
