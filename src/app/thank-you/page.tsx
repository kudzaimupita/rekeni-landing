"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckCircle, Sparkles, ArrowRight, Mail } from "lucide-react";
import { AuroraText } from "@/components/aurora-text";
import Link from "next/link";
import Image from "next/image";
import { BorderBeam } from "@/components/magic-ui/border-beam";

const ease = [0.16, 1, 0.3, 1];

export default function ThankYou() {
  useEffect(() => {
    // Trigger LinkedIn conversion tracking
    if (typeof window !== "undefined" && (window as any).lintrk) {
      (window as any).lintrk("track", { conversion_id: 8700641 });
    }
  }, []);

  return (
    <Section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/og.png"
          alt="Background"
          fill
          className="object-cover opacity-5"
          priority
        />
      </div>

      <div className="w-full max-w-2xl mx-auto px-6 py-24 relative z-10">
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <motion.div
            className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-500/10 ring-1 ring-green-500/20 mb-8 mx-auto"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2, ease }}
          >
            <CheckCircle className="w-10 h-10 text-green-500" />
          </motion.div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tighter text-zinc-200 mb-4">
            You&apos;re on the{" "}
            <AuroraText className="inline-block">Waitlist!</AuroraText>
          </h1>
          
          <p className="text-lg text-zinc-400 max-w-lg mx-auto mb-12">
            Thank you for your interest in Servly. We&apos;ll notify you as soon as we&apos;re ready to onboard new users.
          </p>

          <motion.div
            className="relative bg-zinc-900/50 backdrop-blur-lg rounded-2xl p-8 border border-zinc-800 mb-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease }}
          >
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-zinc-400" />
                </div>
                <div className="text-left">
                  <h3 className="text-zinc-200 font-medium mb-1">Check your inbox</h3>
                  <p className="text-sm text-zinc-400">
                    We&apos;ve sent you a confirmation email with more details about early access.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-zinc-400" />
                </div>
                <div className="text-left">
                  <h3 className="text-zinc-200 font-medium mb-1">What&apos;s next?</h3>
                  <p className="text-sm text-zinc-400">
                    We&apos;re working hard to get Servly ready for you. You&apos;ll be among the first to know when we launch.
                  </p>
                </div>
              </div>
            </div>
            <BorderBeam
              size={200}
              duration={12}
              colorFrom="#10b981"
              colorTo="#6366f1"
              borderWidth={1.5}
            />
          </motion.div>

          <motion.div
            className="flex flex-col sm:flex-row gap-4 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6, ease }}
          >
            <Link
              href="/"
              className={cn(
                buttonVariants({ variant: "default" }),
                "bg-white text-zinc-900 hover:bg-zinc-100 font-semibold px-6 py-3 rounded-xl flex items-center gap-2"
              )}
            >
              Back to Home
              <ArrowRight className="w-4 h-4" />
            </Link>
            
            <Link
              href="/blog"
              className={cn(
                buttonVariants({ variant: "ghost" }),
                "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/50 font-medium px-6 py-3 rounded-xl"
              )}
            >
              Read our Blog
            </Link>
          </motion.div>

          <motion.div
            className="mt-12 pt-8 border-t border-zinc-800"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8, ease }}
          >
            <p className="text-xs text-zinc-500">
              Have questions? Reach out to us at{" "}
              <a
                href="mailto:support@servly.app"
                className="text-zinc-400 hover:text-zinc-200 underline transition-colors"
              >
                support@servly.app
              </a>
            </p>
          </motion.div>
        </motion.div>
      </div>
    </Section>
  );
}