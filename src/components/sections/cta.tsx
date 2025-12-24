import { Section } from "@/components/section";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export function CTA() {
  const ctaText = "Ready to unify your design system?";

  return (
    <Section id="cta">
      <div className="border overflow-hidden relative text-center py-16 mx-auto">
        <p className="max-w-3xl text-foreground mb-6 text-balance mx-auto font-medium text-3xl">
          {ctaText}
        </p>
        <p className="max-w-2xl text-muted-foreground mb-8 text-balance mx-auto text-lg">
          Build components visually and ship them to any framework. No credit card required.
        </p>

        <div className="flex justify-center">
          <Link href="/early-access">
            <Button className="flex items-center gap-2">Get Started Free</Button>
          </Link>
        </div>
      </div>
    </Section>
  );
}
