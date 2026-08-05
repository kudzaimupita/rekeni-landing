import { products } from "@/lib/products";
import { cn } from "@/lib/utils";
import Link from "next/link";

const PREVIEW_COUNT = 6;

export function HomeProductsPreview() {
  const preview = products.slice(0, PREVIEW_COUNT);

  return (
    <section className="relative">
      <div className="relative mx-auto container max-w-[var(--container-max-width)]">
        <div className="border-x border-t px-6 sm:px-10 lg:px-16 py-14 sm:py-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground font-medium">
              Hardware
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
              Production devices. Same platform.
            </h2>
          </div>
          <Link
            href="/products"
            className="text-[14px] text-muted-foreground hover:text-foreground transition-colors shrink-0"
          >
            Full lineup <span aria-hidden>→</span>
          </Link>
        </div>

        <div className="border-x border-t">
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {preview.map((product, index) => (
              <li
                key={product.name}
                className={cn(
                  "flex flex-col min-h-[200px] px-7 py-8 border-b text-left",
                  "sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0",
                  index >= 3 && "lg:border-b-0"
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
                <p className="mt-4 text-[11px] text-muted-foreground/80 tracking-wide">
                  {product.specs}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
