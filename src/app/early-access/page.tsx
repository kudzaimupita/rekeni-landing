"use client";

import { useState, Suspense } from "react";
import { motion } from "framer-motion";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/config";
import { RxArrowRight } from "react-icons/rx";
import { Zap, CheckCircle, Loader2, ArrowLeft } from "lucide-react";
import { BorderBeam } from "@/components/magic-ui/border-beam";
import { AuroraText } from "@/components/aurora-text";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useFormBackup } from "@/hooks/useFormBackup";
import { EngagementTracker } from "@/components/EngagementTracker";
import { TrackingDebugger } from "@/components/TrackingDebugger";

const ease = [0.16, 1, 0.3, 1];

const sourceOptions = [
  { value: "", label: "Select an option" },
  { value: "google", label: "Google Search" },
  { value: "twitter", label: "Twitter/X" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "friend", label: "Friend/Colleague" },
  { value: "producthunt", label: "Product Hunt" },
  { value: "hackernews", label: "Hacker News" },
  { value: "reddit", label: "Reddit" },
  { value: "other", label: "Other" },
];

function EarlyAccessContent() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    company: "",
    source: "",
  });
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");

  // Form backup hook
  const { formRef, isSaving, lastSaved, hasBackup, markAsSubmitted, isSubmitted } = useFormBackup(
    'early-access-waitlist',
    {
      autoSaveInterval: 30000,
      debounceDelay: 2000, // Increased debounce to reduce conflicts
      enabled: !isSuccess, // Disable when form is successfully submitted
    }
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSelectChange = (value: string) => {
    setFormData({
      ...formData,
      source: value,
    });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || "https://root.servly.app/v1";
      const response = await fetch(
        `${apiUrl}/beta-users/join-waitlist`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: formData.email,
            firstName: formData.firstName,
            lastName: formData.lastName,
            company: formData.company,
            ...(formData.source && { source: formData.source }),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        if (data.code === 409 && data.message === "Email already registered") {
          setError("This email is already on the waitlist! We'll be in touch soon.");
        } else if (data.message) {
          setError(data.message);
        } else {
          setError("Failed to join waitlist. Please try again.");
        }
        return;
      }

      setIsSuccess(true);
      setFormData({
        email: "",
        firstName: "",
        lastName: "",
        company: "",
        source: "",
      });
      // Mark form as submitted to prevent further backups
      markAsSubmitted();
      // Redirect to thank you page after a short delay
      setTimeout(() => {
        router.push("/thank-you");
      }, 1500);
    } catch (err) {
      setError("Something went wrong. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Tracking Debugger (only in development) */}
      {process.env.NODE_ENV === 'development' && <TrackingDebugger />}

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

      {/* Back navigation */}
      <Link
        href="/"
        className="absolute top-8 left-8 z-20 flex items-center gap-2 text-zinc-400 hover:text-zinc-200 transition-colors group p-2 -ml-2 rounded-lg hover:bg-zinc-900/50"
        style={{ pointerEvents: "auto" }}
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm">Back to Home</span>
      </Link>

      <div className="w-full max-w-2xl mx-auto px-6 py-24 relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease }}
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-zinc-800/10 px-3 py-1 ring-1 ring-zinc-900 mb-8">
            <Zap size={16} className="text-zinc-300" />
            <span className="text-xs font-medium text-zinc-300">
              Limited Beta Access
            </span>
          </div>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tighter text-zinc-200 mb-4">
            Join the{" "}
            <AuroraText className="inline-block">Waitlist</AuroraText>
          </h1>
          <p className="text-base text-zinc-500 max-w-lg mx-auto">
            Be among the first to experience the world&apos;s first framework-agnostic design system platform.
            Build components once, run them everywhere.
          </p>
        </motion.div>

        {!isSuccess ? (
          <EngagementTracker sectionId="early-access-form" threshold={30000}>
            <motion.div
              className="relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease }}
            >
              <div className="bg-zinc-900/50 backdrop-blur-lg rounded-2xl p-8 border border-zinc-800">
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-xs text-zinc-300 mb-2  block">
                        First Name
                      </Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        placeholder="John"
                        required
                        className="bg-zinc-800/50 border-zinc-700 text-xs text-zinc-100 placeholder:text-zinc-500"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-xs text-zinc-300 mb-2  block">
                        Last Name
                      </Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        placeholder="Doe"
                        required
                        className="bg-zinc-800/50 border-zinc-700 text-xs text-zinc-100 placeholder:text-zinc-500"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs text-zinc-300 mb-2  block">
                      Email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                      className="bg-zinc-800/50 border-zinc-700 text-zinc-100 placeholder:text-zinc-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-xs text-zinc-300 mb-2  block">
                      Company
                    </Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Acme Inc."
                      required
                      className="bg-zinc-800/50 border-zinc-700 text-zinc-100 placeholder:text-zinc-500"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="source" className="text-xs text-zinc-300 mb-2  block">
                      How did you hear about us?
                    </Label>
                    <Select value={formData.source} onValueChange={handleSelectChange}>
                      <SelectTrigger className="bg-zinc-800/50 border-zinc-700 text-xs text-zinc-100 focus:ring-2 focus:ring-zinc-600">
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent className="bg-zinc-900 border-zinc-800">
                        {sourceOptions.slice(1).map((option) => (
                          <SelectItem
                            key={option.value}
                            value={option.value}
                            className="text-zinc-100 focus:bg-zinc-800 focus:text-zinc-100"
                          >
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {error && (
                    <p className="text-red-400 text-xs text-center">{error}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isLoading}
                    className={cn(
                      buttonVariants({ variant: "default" }),
                      "w-full bg-white text-zinc-900 hover:bg-zinc-100 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 transition-all",
                      isLoading && "opacity-70 cursor-not-allowed"
                    )}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Joining...
                      </>
                    ) : (
                      <>
                        Join Waitlist
                        <RxArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>

                  <p className="text-xs text-zinc-500 text-center">
                    By joining, you agree to receive updates about Servly. You
                    can unsubscribe at any time.
                  </p>
                </form>
                <BorderBeam
                  size={200}
                  duration={12}
                  colorFrom="#ffaa40"
                  colorTo="#9c40ff"
                  borderWidth={1.5}
                />
              </div>
            </motion.div>
          </EngagementTracker>
        ) : (
          <motion.div
            className="bg-zinc-900/50 backdrop-blur-lg rounded-2xl p-12 border border-zinc-800 text-center"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, ease }}
          >
            <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h2 className="text-2xl font-semibold text-zinc-200 mb-2">
              Welcome to the Waitlist!
            </h2>
            <p className="text-zinc-400 mb-6">
              We&apos;ll be in touch soon with your early access invitation.
            </p>
            <button
              onClick={() => setIsSuccess(false)}
              className="text-zinc-400 hover:text-zinc-200 underline text-xs transition-colors"
            >
              Add another email
            </button>
          </motion.div>
        )}

        <motion.div
          className="mt-12 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4, ease }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-xs text-zinc-500">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>Early Access</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>Exclusive Updates</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4" />
              <span>Shape the Product</span>
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}

export default function EarlyAccess() {
  return (
    <Suspense fallback={null}>
      <EarlyAccessContent />
    </Suspense>
  );
}