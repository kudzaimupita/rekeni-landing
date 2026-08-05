import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function HomeSolutionsPreview() {
  const props = siteConfig.valueProps;

  return (
    <section className="relative">
      <div className="relative mx-auto container max-w-[var(--container-max-width)]">
        <div className="border-x border-t px-6 sm:px-10 lg:px-16 py-14 sm:py-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground font-medium">
              Solutions
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              One platform. Any vertical.
            </h2>
          </div>
          <Link
            href="/solutions"
            className="text-[14px] text-muted-foreground hover:text-foreground transition-colors shrink-0"
          >
            All solutions <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="border-x border-t border-b">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {props.map((prop, index) => (
              <div
                key={prop.headline}
                className={cn(
                  "px-8 py-10 text-left border-b md:border-b-0 md:border-r last:border-r-0",
                  index === 2 && "md:border-r-0"
                )}
              >
                <h3 className="text-[17px] font-medium tracking-tight text-foreground">
                  {prop.headline}
                </h3>
                <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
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
