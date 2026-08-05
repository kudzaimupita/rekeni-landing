"use client";

import { PageShell } from "@/components/page-header";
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
import { EngagementTracker } from "@/components/EngagementTracker";
import { TrackingDebugger } from "@/components/TrackingDebugger";
import { useFormBackup } from "@/hooks/useFormBackup";
import { cn } from "@/lib/utils";
import { CheckCircle, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { Suspense, useState } from "react";
import { RxArrowRight } from "react-icons/rx";

const sourceOptions = [
  { value: "google", label: "Google Search" },
  { value: "twitter", label: "Twitter/X" },
  { value: "linkedin", label: "LinkedIn" },
  { value: "friend", label: "Friend/Colleague" },
  { value: "producthunt", label: "Product Hunt" },
  { value: "hackernews", label: "Hacker News" },
  { value: "reddit", label: "Reddit" },
  { value: "other", label: "Other" },
];

const perks = [
  "Private beta access",
  "Direct line to the team",
  "Early hardware programs",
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

  const { formRef, markAsSubmitted } = useFormBackup("early-access-waitlist", {
    autoSaveInterval: 30000,
    debounceDelay: 2000,
    enabled: !isSuccess,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const apiUrl =
        process.env.NEXT_PUBLIC_API_URL || "https://root.servly.app/v1";
      const response = await fetch(`${apiUrl}/beta-users/join-waitlist`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: formData.email,
          firstName: formData.firstName,
          lastName: formData.lastName,
          company: formData.company,
          ...(formData.source && { source: formData.source }),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (data.code === 409 && data.message === "Email already registered") {
          setError("This email is already on the waitlist. We'll be in touch soon.");
        } else {
          setError(data.message || "Failed to join waitlist. Please try again.");
        }
        return;
      }

      setIsSuccess(true);
      markAsSubmitted();
      setTimeout(() => router.push("/thank-you"), 1500);
    } catch {
      setError("Something went wrong. Please check your connection and try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {process.env.NODE_ENV === "development" && <TrackingDebugger />}
      <PageShell>
        <div className="border-x border-t grid grid-cols-1 lg:grid-cols-2 min-h-[min(720px,85vh)]">
          <div className="px-8 sm:px-12 py-14 lg:py-20 flex flex-col justify-center border-b lg:border-b-0 lg:border-r border-border">
            <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground font-medium">
              Beta
            </p>
            <h1 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-foreground leading-[1.1]">
              Talk to us.
            </h1>
            <p className="mt-4 text-[15px] text-muted-foreground leading-relaxed max-w-sm">
              Tell us what you&apos;re building. We onboard teams shipping access,
              energy, security, and industrial hardware.
            </p>
            <ul className="mt-8 space-y-3">
              {perks.map((perk) => (
                <li
                  key={perk}
                  className="flex items-center gap-2 text-[14px] text-muted-foreground"
                >
                  <CheckCircle className="size-4 text-emerald-600 shrink-0" />
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          <div className="px-8 sm:px-12 py-14 lg:py-20 flex flex-col justify-center bg-secondary/20">
            {!isSuccess ? (
              <EngagementTracker sectionId="early-access-form" threshold={30000}>
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-5 max-w-md mx-auto w-full">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-xs">
                        First name
                      </Label>
                      <Input
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-xs">
                        Last name
                      </Label>
                      <Input
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs">
                      Work email
                    </Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="company" className="text-xs">
                      Company
                    </Label>
                    <Input
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="source" className="text-xs">
                      How did you hear about us?
                    </Label>
                    <Select
                      value={formData.source}
                      onValueChange={(value) =>
                        setFormData({ ...formData, source: value })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select an option" />
                      </SelectTrigger>
                      <SelectContent>
                        {sourceOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  {error ? (
                    <p className="text-sm text-red-600 text-center">{error}</p>
                  ) : null}
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={cn(
                      buttonVariants({ variant: "default" }),
                      "w-full rounded-full bg-foreground text-background hover:opacity-90 h-11 flex items-center justify-center gap-2",
                      isLoading && "opacity-70 cursor-not-allowed"
                    )}
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="size-4 animate-spin" />
                        Submitting...
                      </>
                    ) : (
                      <>
                        Join waitlist
                        <RxArrowRight className="size-4" />
                      </>
                    )}
                  </button>
                  <p className="text-[11px] text-muted-foreground text-center">
                    Updates about Rekeni only. Unsubscribe anytime.
                  </p>
                </form>
              </EngagementTracker>
            ) : (
              <div className="text-center max-w-md mx-auto">
                <CheckCircle className="size-12 text-emerald-600 mx-auto mb-4" />
                <h2 className="text-xl font-semibold">You&apos;re on the list</h2>
                <p className="mt-2 text-sm text-muted-foreground">
                  Redirecting...
                </p>
              </div>
            )}
          </div>
        </div>
        <div className="border-x border-b" />
      </PageShell>
    </>
  );
}

export default function EarlyAccessPage() {
  return (
    <Suspense fallback={null}>
      <EarlyAccessContent />
    </Suspense>
  );
}
