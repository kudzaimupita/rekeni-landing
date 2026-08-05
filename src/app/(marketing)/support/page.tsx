import { PageHeader, PageShell } from "@/components/page-header";
import { ContactButton } from "@/components/contact-button";
import { supportLinks } from "@/lib/pages";
import { cn } from "@/lib/utils";
import { constructMetadata } from "@/lib/utils";
import Link from "next/link";

export const metadata = constructMetadata({
  title: "Support",
  description: "Help center, professional install, and contact for Rekeni hardware.",
});

export default function SupportPage() {
  return (
    <>
      <PageShell>
        <PageHeader
          label="Support"
          title="We're here when you ship."
          description="Guides, install booking, and direct contact for pilots and production rollouts."
        />

        <div className="border-x border-t border-b">
          <div className="grid grid-cols-1 md:grid-cols-3">
            {supportLinks.map((link, index) => (
              <Link
                key={link.title}
                href={link.href}
                className={cn(
                  "group block px-8 py-10 text-left border-b md:border-b-0 md:border-r last:border-r-0 transition-colors hover:bg-secondary/40",
                  index === 2 && "md:border-r-0"
                )}
              >
                <h2 className="text-[17px] font-semibold tracking-tight text-foreground">
                  {link.title}
                </h2>
                <p className="mt-3 text-[15px] text-muted-foreground leading-relaxed">
                  {link.description}
                </p>
              </Link>
            ))}
          </div>
        </div>

        <div className="border-x border-b px-6 py-16 sm:py-20 text-center">
          <p className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">
            Ready to build.
          </p>
          <p className="mt-4 text-[15px] text-muted-foreground max-w-md mx-auto">
            Tell us what you&apos;re shipping. We&apos;ll help you get it live.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
            <Link
              href="/early-access"
              className="inline-flex h-11 items-center justify-center rounded-full bg-foreground px-8 text-sm font-medium text-background hover:opacity-90 transition-opacity"
            >
              Talk to us
            </Link>
            <ContactButton className="inline-flex h-11 items-center justify-center rounded-full border border-border px-8 text-sm text-muted-foreground hover:text-foreground transition-colors">
              Email us
            </ContactButton>
          </div>
        </div>
      </PageShell>
    </>
  );
}
