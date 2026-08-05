import Link from "next/link";
import { homeExplore } from "@/lib/pages";
import { cn } from "@/lib/utils";

export function HomeExplore() {
  return (
    <section className="relative">
      <div className="relative mx-auto container max-w-[var(--container-max-width)]">
        <div className="border-x border-t">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {homeExplore.map((item, index) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "group px-8 py-10 text-left border-b md:border-b-0 md:border-r last:border-r-0 transition-colors hover:bg-secondary/40",
                  index === 2 && "md:border-r-0"
                )}
              >
                <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground font-medium">
                  {item.label}
                </p>
                <h2 className="mt-3 text-[17px] font-semibold tracking-tight text-foreground group-hover:text-foreground">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-[15px] text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
                <span className="mt-5 inline-block text-[13px] text-muted-foreground group-hover:text-foreground transition-colors">
                  Explore <span aria-hidden>→</span>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
