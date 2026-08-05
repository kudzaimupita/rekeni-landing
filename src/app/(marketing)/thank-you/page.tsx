"use client";

import { PageShell } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { ArrowRight, CheckCircle, Mail, Sparkles } from "lucide-react";
import Link from "next/link";
import { useEffect } from "react";

export default function ThankYouPage() {
  useEffect(() => {
    if (typeof window !== "undefined" && (window as Window & { lintrk?: (...args: unknown[]) => void }).lintrk) {
      (window as Window & { lintrk: (...args: unknown[]) => void }).lintrk("track", {
        conversion_id: 8700641,
      });
    }
  }, []);

  return (
    <PageShell>
      <div className="border-x border-t border-b px-8 py-20 sm:py-28 text-center max-w-2xl mx-auto">
        <CheckCircle className="size-14 text-emerald-600 mx-auto mb-6" />
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-foreground">
          You&apos;re on the waitlist
        </h1>
        <p className="mt-4 text-[15px] text-muted-foreground leading-relaxed">
          Thanks for your interest in Rekeni. We&apos;ll reach out when we&apos;re
          ready to onboard your team.
        </p>

        <div className="mt-10 space-y-6 text-left border border-border rounded-2xl p-6 bg-secondary/20">
          <div className="flex gap-4">
            <Mail className="size-5 text-muted-foreground shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-medium text-foreground">Check your inbox</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Confirmation and next steps are on the way.
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <Sparkles className="size-5 text-muted-foreground shrink-0 mt-0.5" />
            <div>
              <h2 className="text-sm font-medium text-foreground">What&apos;s next</h2>
              <p className="mt-1 text-sm text-muted-foreground">
                We&apos;re onboarding beta partners in batches — you&apos;re in the queue.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/"
            className={cn(
              buttonVariants({ variant: "default" }),
              "rounded-full bg-foreground text-background hover:opacity-90 h-11 px-8 inline-flex items-center gap-2"
            )}
          >
            Back to home
            <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/blog"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "rounded-full h-11 px-8 border-border"
            )}
          >
            Read the blog
          </Link>
        </div>

        <p className="mt-12 text-xs text-muted-foreground">
          Questions?{" "}
          <a href="mailto:support@servly.app" className="underline hover:text-foreground">
            support@servly.app
          </a>
        </p>
      </div>
    </PageShell>
  );
}
