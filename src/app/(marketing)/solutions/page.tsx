import { PageHeader, PageShell } from "@/components/page-header";
import { CTA } from "@/components/sections/cta";
import { solutionAreas } from "@/lib/pages";
import { siteConfig } from "@/lib/config";
import { cn, constructMetadata } from "@/lib/utils";

export const metadata = constructMetadata({
  title: "Solutions",
  description: "IoT solutions for homes, estates, buildings, energy, security, and automation.",
});

export default function SolutionsPage() {
  return (
    <>
      <PageShell>
        <PageHeader
          label="Solutions"
          title="One platform. Any vertical."
          description="Homes, estates, buildings, and industrial sites — same hardware, same control plane."
        />

        <div className="border-x border-t border-b">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {solutionAreas.map((area, index) => (
              <div
                key={area.title}
                className={cn(
                  "px-8 py-10 text-left border-b sm:odd:border-r lg:border-r lg:[&:nth-child(3n)]:border-r-0",
                  index >= 3 && "lg:border-b-0",
                  index === solutionAreas.length - 1 && "border-b-0 sm:border-b lg:border-b-0"
                )}
              >
                <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                  {area.tag}
                </span>
                <h2 className="mt-3 text-[17px] font-semibold tracking-tight text-foreground">
                  {area.title}
                </h2>
                <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-x border-b">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {siteConfig.valueProps.map((prop, index) => (
              <div
                key={prop.headline}
                className={cn(
                  "px-8 py-12 text-left border-b md:border-b-0 md:border-r last:border-r-0",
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
      </PageShell>
      <CTA />
    </>
  );
}
