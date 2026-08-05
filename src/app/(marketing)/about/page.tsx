import { PageHeader, PageShell } from "@/components/page-header";
import { CTA } from "@/components/sections/cta";
import { aboutValues } from "@/lib/pages";
import { cn } from "@/lib/utils";
import { constructMetadata } from "@/lib/utils";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "About",
  description: "Rekeni builds hardware and control plane for every system — from board to fleet.",
});

export default function AboutPage() {
  return (
    <>
      <PageShell>
        <PageHeader
          label="About"
          title="Hardware for every system."
          description="We design boards, firmware, and cloud as one product — so operators ship once and scale everywhere."
        />

        <div className="border-x border-t border-b px-8 sm:px-12 py-12 max-w-3xl mx-auto">
          <div className="space-y-8 text-[15px] text-muted-foreground leading-relaxed">
            <p>
              Rekeni started with a simple frustration: connected hardware
              shouldn&apos;t need a different app, cloud, and install story for
              every device class. We build the stack — silicon to fleet — for
              teams shipping access, energy, security, automotive, and industrial
              systems.
            </p>
            <p>
              Our edge hubs run local logic. Devices provision the same way
              whether you deploy ten or ten thousand. The portal gives live state,
              history, and remote actions without babysitting the LAN.
            </p>
          </div>
        </div>

        <div className="border-x border-b">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {aboutValues.map((value, index) => (
              <div
                key={value.title}
                className={cn(
                  "px-8 py-10 text-left border-b md:border-b-0 md:border-r last:border-r-0",
                  index === 2 && "md:border-r-0"
                )}
              >
                <h2 className="text-[17px] font-semibold tracking-tight text-foreground">
                  {value.title}
                </h2>
                <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-x border-b px-8 py-10 flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
          <Link
            href="/blog"
            className="text-[15px] text-muted-foreground hover:text-foreground transition-colors"
          >
            Newsroom & updates <span aria-hidden>→</span>
          </Link>
          <span className="hidden sm:inline text-muted-foreground/40">·</span>
          <Link
            href="/early-access"
            className="text-[15px] text-muted-foreground hover:text-foreground transition-colors"
          >
            Careers — talk to us <span aria-hidden>→</span>
          </Link>
        </div>
      </PageShell>
      <CTA />
    </>
  );
}
