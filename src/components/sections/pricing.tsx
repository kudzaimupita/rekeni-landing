"use client";

import { Section } from "@/components/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import {
  Check,
  Users,
  Layout,
  Box,
  Zap,
  Database,
  Headphones,
  Plug,
  Globe,
  Shield,
  Archive,
  Blocks,
  Wrench
} from "lucide-react";
import { useState } from "react";

// Icon mapping for features
const featureIcons: { [key: string]: any } = {
  users: Users,
  applications: Layout,
  components: Box,
  invocations: Zap,
  storage: Database,
  support: Headphones,
  api: Plug,
  domain: Globe,
  security: Shield,
  backups: Archive,
  templates: Blocks,
  management: Wrench
};

// Updated pricing structure with icon types
const pricingData = [
  {
    name: "Free",
    price: { monthly: "$0", yearly: "$0" },
    frequency: { monthly: "month", yearly: "year" },
    description: "Try our visual builder risk-free. Build your first app with AI assistance.",
    features: [
      { text: "2 user accounts", icon: "users" },
      { text: "1 application (10 pages)", icon: "applications" },
      { text: "20 components", icon: "components" },
      { text: "1,000 monthly invocations", icon: "invocations" },
      { text: "0.5GB storage", icon: "storage" },
      { text: "Community support", icon: "support" }
    ],
    cta: "Start Free",
  },
  {
    name: "Basic",
    price: { monthly: "$39", yearly: "$390" },
    frequency: { monthly: "month", yearly: "year" },
    description: "Perfect for small teams. Multiple apps, real-time features, collaboration.",
    features: [
      { text: "5 user accounts", icon: "users" },
      { text: "3 applications (20 pages each)", icon: "applications" },
      { text: "50 components + design systems", icon: "components" },
      { text: "10,000 monthly invocations", icon: "invocations" },
      { text: "2GB storage", icon: "storage" },
      { text: "Standard API integration", icon: "api" },
      { text: "Basic task management", icon: "management" }
    ],
    cta: "Get Basic",
  },
  {
    name: "Professional",
    price: { monthly: "$149", yearly: "$1,490" },
    frequency: { monthly: "month", yearly: "year" },
    description: "Scale confidently. Custom domains, advanced components, priority support.",
    features: [
      { text: "10 user accounts", icon: "users" },
      { text: "6 applications (25 pages each)", icon: "applications" },
      { text: "100 components + 75 HTML templates", icon: "components" },
      { text: "100,000 monthly invocations", icon: "invocations" },
      { text: "10GB storage", icon: "storage" },
      { text: "Custom domain & white labeling", icon: "domain" },
      { text: "Priority support", icon: "support" },
      { text: "Automated backups", icon: "backups" }
    ],
    popular: true,
    cta: "Go Professional",
  },
  {
    name: "Business",
    price: { monthly: "$299", yearly: "$2,990" },
    frequency: { monthly: "month", yearly: "year" },
    description: "Enterprise scale. Advanced security, unlimited builds, dedicated support team.",
    features: [
      { text: "50 user accounts", icon: "users" },
      { text: "30 applications (50 pages each)", icon: "applications" },
      { text: "250 components + custom libraries", icon: "components" },
      { text: "250,000 monthly invocations", icon: "invocations" },
      { text: "50GB storage", icon: "storage" },
      { text: "Full API integration", icon: "api" },
      { text: "Priority support with SLA", icon: "support" },
      { text: "Advanced security features", icon: "security" }
    ],
    cta: "Get Business",
  },
];

interface TabsProps {
  activeTab: string;
  setActiveTab: (tab: "yearly" | "monthly") => void;
  className?: string;
  children: (activeTab: string) => React.ReactNode;
}

interface TabsListProps {
  children: React.ReactNode;
}

interface TabsTriggerProps {
  value: string;
  onClick: () => void;
  children: React.ReactNode;
  isActive: boolean;
}

const Tabs = ({ activeTab, setActiveTab, className, children }: TabsProps) => {
  return (
    <div
      className={cn(
        "mx-auto flex w-full items-center justify-center",
        className
      )}
    >
      {children(activeTab)}
    </div>
  );
};

const TabsList = ({ children }: TabsListProps) => {
  return (
    <div className="relative flex w-fit items-center rounded-full border p-1.5 cursor-pointer">
      {children}
    </div>
  );
};

const TabsTrigger = ({
  value,
  onClick,
  children,
  isActive,
}: TabsTriggerProps) => {
  return (
    <button
      onClick={onClick}
      className={cn("relative z-[1] px-4 py-2 cursor-pointer", { "z-0": isActive })}
    >
      {isActive && (
        <motion.div
          layoutId="active-tab"
          className="absolute inset-0 rounded-full bg-zinc-900/50 text-zinc-500 cursor-pointer"
          transition={{
            duration: 0.2,
            type: "spring",
            stiffness: 300,
            damping: 25,
            velocity: 2,
          }}
        />
      )}
      <span
        className={cn(
          "relative block text-sm font-medium duration-200 ",
          isActive ? "delay-100 text-zinc-200" : ""
        )}
      >
        {children}
      </span>
    </button>
  );
};

function PricingTier({
  tier,
  billingCycle,
}: {
  tier: typeof pricingData[0];
  billingCycle: "monthly" | "yearly";
}) {
  return (
    <div
      className={cn(
        "outline-focus transition-transform-background relative z-10 box-border grid h-full w-full overflow-hidden text-foreground motion-reduce:transition-none lg:border-r border-t last:border-r-0",
        tier.popular ? "bg-zinc-300/5" : "text-zinc-500"
      )}
    >
      <div className="flex flex-col h-full">
        <CardHeader className="border-b p-4 grid grid-rows-2 h-fit">
          <CardTitle className="flex items-center justify-between">
            <span className="text-sm font-medium text-muted-foreground">
              {tier.name}
            </span>
            {tier.popular && (
              <Badge
                variant="secondary"
                className="bg-zinc-300 text-primary-foreground hover:bg-secondary-foreground"
              >
                Most Popular
              </Badge>
            )}
          </CardTitle>
          <div className="pt-2 text-3xl font-bold">
            <motion.div
              key={tier.price[billingCycle]}
              initial={{
                opacity: 0,
                x: billingCycle === "yearly" ? -10 : 10,
                filter: "blur(5px)",
              }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              transition={{
                duration: 0.25,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              {tier.price[billingCycle]}
              <span className="text-sm font-medium text-muted-foreground">
                / {tier.frequency[billingCycle]}
              </span>
            </motion.div>
          </div>
          <p className="text-sm font-light text-muted-foreground">
            {tier.description}
          </p>
        </CardHeader>

        <CardContent className="flex-grow p-4 pt-5">
          <ul className="space-y-3">
            {tier.features.map((feature, featureIndex) => {
              const IconComponent = featureIcons[feature.icon] || Check;
              return (
                <li key={featureIndex} className="relative">
                  <div className="flex items-center min-h-[24px]">
                    <div className="mr-3 flex-shrink-0">
                      <IconComponent className="size-4 text-green-500" />
                    </div>
                    <span className="font-medium text-xs">{feature.text}</span>
                  </div>
                  {featureIndex < tier.features.length - 1 && (
                    <div className="absolute bottom-0 left-7 right-0 h-px bg-zinc-800/20 mt-3 mb-1.5" />
                  )}
                </li>
              );
            })}
          </ul>
        </CardContent>

        <Button
          size="lg"
          className={cn(
            "w-full rounded-none shadow-none cursor-pointer",
            tier.popular
              ? "bg-blue-700 text-white hover:bg-gray-600"
              : "bg-muted text-foreground hover:bg-zinc-800/80"
          )}
          onClick={() => {
            window.location.replace(`https://studio.servly.app/billing?selected-plan=${tier.name.toLocaleLowerCase()}`)
          }}
        >
          {tier.cta}
        </Button>
      </div>
    </div>
  );
}

export function Pricing() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "yearly"
  );

  const handleTabChange = (tab: "yearly" | "monthly") => {
    setBillingCycle(tab);
  };

  return (
    <Section id="pricing" title="Pricing">
      <div className="border border-b-0 grid grid-rows-1">
        <div className="grid grid-rows-1 gap-y-10 p-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-balance">
              Simple pricing for everyone.
            </h2>

            <p className="mt-6 text-md text-balance text-muted-foreground">
              Choose an affordable plan thats packed with the best features for rapid development, complex workflows, and production-grade infrastructure.
            </p>
          </div>
          <Tabs
            activeTab={billingCycle}
            setActiveTab={handleTabChange}
            className="mx-auto w-full max-w-md cursor-pointer"
          >
            {(activeTab) => (
              <TabsList>
                {["yearly", "monthly"].map((tab) => (
                  <TabsTrigger
                    key={tab}
                    value={tab}
                    onClick={() => handleTabChange(tab as "yearly" | "monthly")}
                    isActive={activeTab === tab}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                    {tab === "yearly" && (
                      <span className="ml-2 text-xs font-medium text-green-400">
                        (Save 25%)
                      </span>
                    )}
                  </TabsTrigger>
                ))}
              </TabsList>
            )}
          </Tabs>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4">
          {pricingData.map((tier, index) => (
            <PricingTier key={index} tier={tier} billingCycle={billingCycle} />
          ))}
        </div>
      </div>
    </Section>
  );
}