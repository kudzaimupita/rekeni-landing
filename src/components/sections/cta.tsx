import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CTA() {
  return (
    <section id="contact">
      <div className="relative mx-auto container max-w-[var(--container-max-width)]">
        <div className="relative overflow-hidden border-x border-t border-b border-border text-center py-24 px-6">
          <p className="max-w-3xl text-foreground mb-5 text-balance mx-auto font-semibold text-3xl sm:text-4xl tracking-tight">
            Ready to build.
          </p>
          <p className="max-w-md text-muted-foreground mb-10 text-balance mx-auto text-base sm:text-lg">
            Tell us what you&apos;re shipping. We&apos;ll help you get it live.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3">
            <Link href="/early-access">
              <Button className="rounded-full bg-foreground text-background hover:opacity-90 h-12 px-8">
                Talk to us
              </Button>
            </Link>
            <Link href="/early-access">
              <Button
                variant="outline"
                className="rounded-full h-12 px-8 border-border"
              >
                Open Dashboard
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
