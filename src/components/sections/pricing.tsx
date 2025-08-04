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
  Wrench,
} from "lucide-react";
import { useState, useEffect } from "react";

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
  management: Wrench,
};

// Updated pricing structure with icon types
const pricingData = [
  {
    name: "Free",
    price: { monthly: "$0", yearly: "$0" },
    frequency: { monthly: "month", yearly: "year" },
    description:
      "Try our visual builder risk-free. Build your first app with AI assistance.",
    features: [
      { text: "2 user accounts", icon: "users" },
      { text: "1 application (10 pages)", icon: "applications" },
      { text: "20 components", icon: "components" },
      { text: "1,000 monthly invocations", icon: "invocations" },
      { text: "0.5GB storage", icon: "storage" },
      { text: "Community support", icon: "support" },
    ],
    cta: "Start Free",
  },
  {
    name: "Basic",
    price: { monthly: "$39", yearly: "$390" },
    frequency: { monthly: "month", yearly: "year" },
    description:
      "Perfect for small teams. Multiple apps, real-time features, collaboration.",
    features: [
      { text: "5 user accounts", icon: "users" },
      { text: "3 applications (20 pages each)", icon: "applications" },
      { text: "50 components + design systems", icon: "components" },
      { text: "10,000 monthly invocations", icon: "invocations" },
      { text: "2GB storage", icon: "storage" },
      { text: "Standard API integration", icon: "api" },
      { text: "Basic task management", icon: "management" },
    ],
    popular: true,
    cta: "Get Basic",
  },
  {
    name: "Professional",
    price: { monthly: "$149", yearly: "$1,490" },
    frequency: { monthly: "month", yearly: "year" },
    description:
      "Scale confidently. Custom domains, advanced components, priority support.",
    features: [
      { text: "10 user accounts", icon: "users" },
      { text: "6 applications (25 pages each)", icon: "applications" },
      { text: "100 components + 75 HTML templates", icon: "components" },
      { text: "100,000 monthly invocations", icon: "invocations" },
      { text: "10GB storage", icon: "storage" },
      { text: "Custom domain & white labeling", icon: "domain" },
      { text: "Priority support", icon: "support" },
      { text: "Automated backups", icon: "backups" },
    ],

    cta: "Go Professional",
  },
  {
    name: "Business",
    price: { monthly: "$299", yearly: "$2,990" },
    frequency: { monthly: "month", yearly: "year" },
    description:
      "Enterprise scale. Advanced security, unlimited builds, dedicated support team.",
    features: [
      { text: "50 user accounts", icon: "users" },
      { text: "30 applications (50 pages each)", icon: "applications" },
      { text: "250 components + custom libraries", icon: "components" },
      { text: "250,000 monthly invocations", icon: "invocations" },
      { text: "50GB storage", icon: "storage" },
      { text: "Full API integration", icon: "api" },
      { text: "Priority support with SLA", icon: "support" },
      { text: "Advanced security features", icon: "security" },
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
      className={cn("relative z-[1] px-4 py-2 cursor-pointer", {
        "z-0": isActive,
      })}
    >
      {isActive && (
        <motion.div
          layoutId="active-tab"
          className="absolute inset-0 rounded-full bg-zinc-900 text-zinc-500 cursor-pointer"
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

function PricingCarousel({
  billingCycle,
}: {
  billingCycle: "monthly" | "yearly";
}) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragStart, setDragStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % pricingData.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + pricingData.length) % pricingData.length
    );
  };

  // Touch/drag handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setDragStart(e.touches[0].clientX);
    setIsDragging(true);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - dragStart;
    setDragOffset(diff);
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;

    if (Math.abs(dragOffset) > 50) {
      if (dragOffset > 0) {
        prevSlide(); // Swiped right, go to previous
      } else {
        nextSlide(); // Swiped left, go to next
      }
    }

    setDragOffset(0);
    setIsDragging(false);
  };

  // Mouse drag handlers for desktop
  const handleMouseDown = (e: React.MouseEvent) => {
    setDragStart(e.clientX);
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const currentX = e.clientX;
    const diff = currentX - dragStart;
    setDragOffset(diff);
  };

  const handleMouseUp = () => {
    if (!isDragging) return;

    if (Math.abs(dragOffset) > 50) {
      if (dragOffset > 0) {
        prevSlide();
      } else {
        nextSlide();
      }
    }

    setIsDragging(false);
    setDragOffset(0);
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Handle mouse events outside container
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) {
        if (Math.abs(dragOffset) > 50) {
          if (dragOffset > 0) {
            prevSlide();
          } else {
            nextSlide();
          }
        }

        setIsDragging(false);
        setDragOffset(0);
      }
    };

    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const diff = e.clientX - dragStart;
        setDragOffset(diff);
      }
    };

    if (isDragging) {
      document.addEventListener("mouseup", handleGlobalMouseUp);
      document.addEventListener("mousemove", handleGlobalMouseMove);
    }

    return () => {
      document.removeEventListener("mouseup", handleGlobalMouseUp);
      document.removeEventListener("mousemove", handleGlobalMouseMove);
    };
  }, [isDragging, dragStart, dragOffset]);

  return (
    <div className="relative w-full max-w-full">
      {/* Navigation Dots and Arrows - Same line */}
      <div className="flex justify-center items-center space-x-4 mb-6">
        <button
          onClick={prevSlide}
          className="w-8 h-8 rounded-full bg-background/80 flex items-center justify-center text-foreground hover:bg-background transition-colors"
        >
          ‹
        </button>

        <div className="flex space-x-2">
          {pricingData.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={cn(
                "w-2 h-2 rounded-full transition-colors duration-200",
                currentIndex === index ? "bg-blue-600" : "bg-gray-400"
              )}
            />
          ))}
        </div>

        <button
          onClick={nextSlide}
          className="w-8 h-8 rounded-full bg-background/80 flex items-center justify-center text-foreground hover:bg-background transition-colors"
        >
          ›
        </button>
      </div>

      {/* Carousel Container - Constrained width */}
      <div className="w-full overflow-hidden border">
        <div
          className={`flex ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          } ${
            isDragging ? "" : "transition-transform duration-500 ease-in-out"
          }`}
          style={{
            transform: `translateX(calc(-${currentIndex * 80}% + ${
              isDragging ? dragOffset : 0
            }px))`,
          }}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
        >
          {pricingData.map((tier, index) => (
            <div key={index} className="w-[80%] flex-shrink-0 border-r">
              <PricingTier tier={tier} billingCycle={billingCycle} />
            </div>
          ))}

          {/* Duplicate first card for seamless loop preview */}
          <div className="w-[80%] flex-shrink-0 border-r-0">
            <PricingTier tier={pricingData[0]} billingCycle={billingCycle} />
          </div>
        </div>
      </div>
    </div>
  );
}

function PricingTier({
  tier,
  billingCycle,
}: {
  tier: (typeof pricingData)[0];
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
            window.location.replace(
              `https://studio.servly.app/billing?selected-plan=${tier.name.toLocaleLowerCase()}`
            );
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
    "monthly"
  );

  const handleTabChange = (tab: "yearly" | "monthly") => {
    setBillingCycle(tab);
  };

  return (
    <Section id="pricing" title="Pricing">
      <div className="border border-b-0 grid grid-rows-1 lg:pb-0 pb-2">
        <div className="grid grid-rows-1 gap-y-10 p-10">
          <div className="text-center">
            <h2 className="text-3xl md:text-5xl font-bold tracking-tighter text-balance">
              Simple pricing for everyone.
            </h2>

            <p className="mt-6 text-md text-balance text-muted-foreground">
              Choose an affordable plan thats packed with the best features for
              rapid development, complex workflows, and production-grade
              infrastructure.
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

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-4">
          {pricingData.map((tier, index) => (
            <PricingTier key={index} tier={tier} billingCycle={billingCycle} />
          ))}
        </div>

        {/* Mobile/Tablet Carousel */}
        <div className="lg:hidden w-full px-4 lg:px-0 pb-2 lg:pb-0 overflow-hidden">
          <PricingCarousel billingCycle={billingCycle} />
        </div>
      </div>
    </Section>
  );
}
