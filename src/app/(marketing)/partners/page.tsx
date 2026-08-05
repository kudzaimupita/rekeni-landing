import { PageHeader, PageShell } from "@/components/page-header";
import { CTA } from "@/components/sections/cta";
import { partnerPrograms } from "@/lib/pages";
import { cn } from "@/lib/utils";
import { constructMetadata } from "@/lib/utils";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Partners",
  description: "Installer, integrator, and distributor programs for Rekeni hardware.",
});

export default function PartnersPage() {
  return (
    <>
      <PageShell>
        <PageHeader
          label="Partners"
          title="Grow with Rekeni."
          description="Installers, integrators, and distributors — same platform, your customers, your margin."
        />

        <div className="border-x border-t border-b">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {partnerPrograms.map((program, index) => (
              <div
                key={program.title}
                className={cn(
                  "flex flex-col px-8 py-10 text-left border-b md:border-b-0 md:border-r last:border-r-0",
                  index === 2 && "md:border-r-0"
                )}
              >
                <h2 className="text-[17px] font-semibold tracking-tight text-foreground">
                  {program.title}
                </h2>
                <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed flex-1">
                  {program.description}
                </p>
                <Link
                  href="/early-access"
                  className="mt-6 text-[13px] text-muted-foreground hover:text-foreground transition-colors"
                >
                  {program.cta} <span aria-hidden>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="border-x border-b px-8 py-12 text-center">
          <p className="text-[15px] text-muted-foreground max-w-md mx-auto">
            OEM and white-label programs available for volume deployments. We
            co-design SKUs and firmware with your team.
          </p>
        </div>
      </PageShell>
      <CTA />
    </>
  );
}
