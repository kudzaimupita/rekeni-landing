import { products } from "@/lib/products";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function Features() {
  return (
    <section className="relative">
      <div className="relative mx-auto container max-w-[var(--container-max-width)]">
        <div className="border-x border-t px-6 sm:px-10 lg:px-16 py-16 sm:py-20 text-center">
          <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground font-medium">
            Hardware
          </p>
          <h2 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-foreground leading-[1.1]">
            Production devices.
            <br className="hidden sm:block" />
            Same platform.
          </h2>
          <p className="mt-4 text-[15px] text-muted-foreground max-w-md mx-auto leading-relaxed">
            Relays, sensors, vision, and energy — designed to provision the same
            way and speak the same control plane.
          </p>
        </div>

        <div className="border-x border-t">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product, index) => (
              <li
                key={product.name}
                className={cn(
                  "group flex flex-col min-h-[220px] px-7 py-8 border-b text-left transition-colors hover:bg-secondary/40",
                  "sm:odd:border-r",
                  "lg:border-r lg:[&:nth-child(3n)]:border-r-0",
                  index >= 6 && "lg:border-b-0"
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-medium text-muted-foreground">
                    {product.category}
                  </span>
                  <span className="text-[10px] uppercase tracking-[0.16em] font-medium text-muted-foreground">
                    {product.availability}
                  </span>
                </div>

                <h3 className="mt-4 text-[17px] font-semibold tracking-tight text-foreground">
                  {product.name}
                </h3>

                <p className="mt-2.5 text-[13.5px] text-muted-foreground leading-relaxed flex-1">
                  {product.description}
                </p>

                <p className="mt-5 text-[11px] text-muted-foreground/80 tracking-wide">
                  {product.specs}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="border-x border-t border-b px-6 py-8 flex justify-center">
          <Link
            href="/early-access"
            className="text-[15px] text-muted-foreground hover:text-foreground transition-colors"
          >
            Talk to us about custom SKUs <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
