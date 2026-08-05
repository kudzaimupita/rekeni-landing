import { PageHeader, PageShell } from "@/components/page-header";
import { CTA } from "@/components/sections/cta";
import { docGuides } from "@/lib/pages";
import { cn, constructMetadata } from "@/lib/utils";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Docs",
  description: "Guides, install manuals, and API reference for Rekeni hardware and the control plane.",
});

export default function DocsPage() {
  return (
    <>
      <PageShell>
        <PageHeader
          label="Docs"
          title="Build on Rekeni."
          description="Getting started, field install, provisioning, and APIs — everything to ship and operate devices."
        />

        <div className="border-x border-t border-b">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {docGuides.map((guide, index) => (
              <Link
                key={guide.title}
                href={guide.href}
                className={cn(
                  "group block px-8 py-10 text-left border-b sm:odd:border-r transition-colors hover:bg-secondary/40",
                  index >= docGuides.length - 2 && "border-b-0"
                )}
              >
                <h2 className="text-[17px] font-semibold tracking-tight text-foreground">
                  {guide.title}
                </h2>
                <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
                  {guide.description}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div id="getting-started" className="border-x border-b px-8 py-12 scroll-mt-24">
          <h2 className="text-lg font-semibold tracking-tight">Getting started</h2>
          <ol className="mt-4 space-y-3 text-[15px] text-muted-foreground list-decimal list-inside">
            <li>Power the Rekeni Hub and connect to your network.</li>
            <li>Open the portal and create a workspace for your site.</li>
            <li>Put devices in pairing mode — they appear automatically.</li>
            <li>Assign zones, scenes, and team access.</li>
          </ol>
        </div>

        <div id="install" className="border-x border-b px-8 py-12 scroll-mt-24">
          <h2 className="text-lg font-semibold tracking-tight">Install manual</h2>
          <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed max-w-2xl">
            Relay modules fit standard switch boxes. Sensors mount with included
            hardware. CT clamps install on the load side of each circuit. Full
            wiring diagrams ship with every SKU — or talk to us for field support.
          </p>
        </div>

        <div id="provisioning" className="border-x border-b px-8 py-12 scroll-mt-24">
          <h2 className="text-lg font-semibold tracking-tight">Provisioning</h2>
          <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed max-w-2xl">
            Devices join via hub hotspot, then hand off to site Wi-Fi. Fleet
            enrollment uses the same flow at scale — bulk claim codes and workspace
            templates for integrators.
          </p>
        </div>

        <div id="api" className="border-x border-b px-8 py-12 scroll-mt-24">
          <h2 className="text-lg font-semibold tracking-tight">API reference</h2>
          <pre className="mt-4 p-4 rounded-lg bg-secondary/60 text-[13px] text-foreground overflow-x-auto border border-border">
{`GET  /api/v1/devices?site={id}
PUT  /api/v1/devices/{id}/state
WS   /api/v1/ws?topics=devices.*`}
          </pre>
          <p className="mt-4 text-[15px] text-muted-foreground">
            Full reference available on request during beta —{" "}
            <Link href="/early-access" className="text-foreground hover:underline">
              talk to us
            </Link>
            .
          </p>
        </div>
      </PageShell>
      <CTA />
    </>
  );
}
