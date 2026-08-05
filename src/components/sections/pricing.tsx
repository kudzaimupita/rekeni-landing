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
  Sparkles,
  Circle,
} from "lucide-react";
import { useState, useEffect } from "react";

// Icon mapping for features
const featureIcons: { [key: string]: any } = {
  deployed: Layout,
  views: Box,
  controllers: Wrench,
  team: Users,
  resources: Plug,
  storage: Database,
  api: Zap,
  ai: Sparkles,
  ssl: Shield,
  backups: Archive,
  support: Headphones,
  domains: Globe,
  analytics: Database,
  rbac: Shield,
  sso: Shield,
  audit: Archive,
  whiteLabel: Check,
  sla: Shield,
  custom: Circle,
  check: Check,
};

// Updated pricing structure with icon types
const pricingData = [
  {
    name: "Free",
    price: { monthly: "$0", yearly: "$0" },
    frequency: { monthly: "month", yearly: "year" },
    description:
      "Perfect for side projects, learning, and open source.",
    features: {
      "Core Resources": [
        { text: "10 Components", icon: "deployed" },
        { text: "1,000 Renders/month", icon: "views" },
        { text: "Public Components Only", icon: "resources" },
      ],
      "Usage & Storage": [
        { text: "Community Support", icon: "support" },
        { text: "1 Team Member", icon: "team" },
      ],
      "Team & Support": [
        { text: "Basic Documentation", icon: "check" },
      ],
    },
    cta: "Start Free",
  },
  {
    name: "Pro",
    price: { monthly: "$29", yearly: "$290" },
    frequency: { monthly: "month", yearly: "year" },
    description:
      "For freelancers, small teams, and startups.",
    features: {
      "Core Resources": [
        { text: "100 Components", icon: "deployed" },
        { text: "50,000 Renders/month", icon: "views" },
        { text: "Private Components", icon: "resources" },
      ],
      "Usage & Storage": [
        { text: "5 Team Members", icon: "team" },
        { text: "Analytics Dashboard", icon: "analytics" },
        { text: "Custom Domains", icon: "domains" },
      ],
      "Team & Support": [
        { text: "Email Support", icon: "support" },
      ],
    },
    popular: true,
    cta: "Get Pro",
  },
  {
    name: "Team",
    price: { monthly: "$99", yearly: "$990" },
    frequency: { monthly: "month", yearly: "year" },
    description:
      "For growing teams, agencies, and mid-size companies.",
    features: {
      "Core Resources": [
        { text: "500 Components", icon: "deployed" },
        { text: "500,000 Renders/month", icon: "views" },
        { text: "Private Components", icon: "resources" },
      ],
      "Usage & Storage": [
        { text: "20 Team Members", icon: "team" },
        { text: "Advanced Analytics", icon: "analytics" },
      ],
      "Advanced Features": [
        { text: "SSO Integration", icon: "sso" },
        { text: "Audit Logs", icon: "audit" },
      ],
      "Team & Support": [
        { text: "Priority Support", icon: "support" },
      ],
    },
    cta: "Get Team",
  },
  {
    name: "Enterprise",
    price: { monthly: "Custom", yearly: "Custom" },
    frequency: { monthly: "", yearly: "" },
    description:
      "For large organizations and regulated industries.",
    features: {
      "Core Resources": [
        { text: "Unlimited Components", icon: "deployed" },
        { text: "Unlimited Renders", icon: "views" },
      ],
      "Usage & Storage": [
        { text: "Unlimited Team Members", icon: "team" },
        { text: "Custom SLA", icon: "sla" },
      ],
      "Enterprise Features": [
        { text: "On-premise Option", icon: "ssl" },
        { text: "Custom Integrations", icon: "resources" },
        { text: "Training & Onboarding", icon: "support" },
      ],
      "Team & Support": [
        { text: "Dedicated Support", icon: "support" },
      ],
    },
    enterprise: true,
    cta: "Contact Sales",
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
          className="absolute inset-0 rounded-full bg-foreground cursor-pointer"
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
          isActive ? "delay-100 text-background" : "text-muted-foreground"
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
          className={`flex ${isDragging ? "cursor-grabbing select-none" : "cursor-grab"
            } ${isDragging ? "" : "transition-transform duration-500 ease-in-out"
            }`}
          style={{
            transform: `translateX(calc(-${currentIndex * 80}% + ${isDragging ? dragOffset : 0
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
  tier: (typeof pricingData)[0] & { enterprise?: boolean; popular?: boolean };
  billingCycle: "monthly" | "yearly";
}) {
  return (
    <div
      className={cn(
        "outline-focus transition-transform-background relative z-10 box-border grid h-full w-full overflow-hidden text-foreground motion-reduce:transition-none lg:border-r border-t last:border-r-0",
        tier.popular ? "bg-secondary/40" : ""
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
                className="bg-foreground text-background hover:opacity-90"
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
          <p className="text-xs font-light text-muted-foreground">
            {tier.description}
          </p>
        </CardHeader>

        <CardContent className="flex-grow p-4 pt-5">
          <div className="flex flex-col">
            {/* Core Resources - Always first */}
            <div className="h-[140px] pb-3">
              <h4 className="text-xs font-normal text-muted-foreground mb-2 uppercase tracking-wider">
                Core Resources
              </h4>
              <ul className="space-y-2">
                {tier.features["Core Resources"]?.map((feature, featureIndex) => {
                  const IconComponent = featureIcons[feature.icon] || Check;
                  return (
                    <li key={featureIndex} className="relative">
                      <div className="flex items-center min-h-[20px]">
                        <div className="mr-2 flex-shrink-0 flex items-center justify-center w-3.5 h-3.5">
                          {feature.isCustom ? (
                            <span className="inline-block w-1.5 h-1.5 bg-muted-foreground/50 rounded-full" />
                          ) : (
                            <IconComponent className="size-3.5 text-blue-400" />
                          )}
                        </div>
                        <span className={cn("font-medium text-xs text-foreground", feature.isCustom && "text-muted-foreground")}>{feature.text}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className={cn("h-px", tier.popular ? "bg-zinc-400/20" : "bg-zinc-400/10")} />

            {/* Usage & Storage - Always second */}
            <div className="h-[130px] pt-3 pb-3">
              <h4 className="text-xs font-normal text-muted-foreground mb-2 uppercase tracking-wider">
                Usage & Storage
              </h4>
              <ul className="space-y-2">
                {tier.features["Usage & Storage"]?.map((feature, featureIndex) => {
                  const IconComponent = featureIcons[feature.icon] || Check;
                  return (
                    <li key={featureIndex} className="relative">
                      <div className="flex items-center min-h-[20px]">
                        <div className="mr-2 flex-shrink-0 flex items-center justify-center w-3.5 h-3.5">
                          {feature.isCustom ? (
                            <span className="inline-block w-1.5 h-1.5 bg-muted-foreground/50 rounded-full" />
                          ) : (
                            <IconComponent className="size-3.5 text-blue-400" />
                          )}
                        </div>
                        <span className={cn("font-medium text-xs text-foreground", feature.isCustom && "text-muted-foreground")}>{feature.text}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className={cn("h-px", tier.popular ? "bg-zinc-400/20" : "bg-zinc-400/10")} />

            {/* Additional Features - Variable third section */}
            <div className="h-[160px] pt-3 pb-3">
              {tier.features["Security & Reliability"] && (
                <>
                  <h4 className="text-xs font-normal text-muted-foreground mb-2 uppercase tracking-wider">
                    Security & Reliability
                  </h4>
                  <ul className="space-y-2">
                    {tier.features["Security & Reliability"].map((feature, featureIndex) => {
                      const IconComponent = featureIcons[feature.icon] || Check;
                      return (
                        <li key={featureIndex} className="relative">
                          <div className="flex items-center min-h-[20px]">
                            <div className="mr-2 flex-shrink-0">
                              <IconComponent className="size-3.5 text-blue-400" />
                            </div>
                            <span className="font-medium text-xs text-foreground">{feature.text}</span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
              {tier.features["Advanced Features"] && (
                <>
                  <h4 className="text-xs font-normal text-muted-foreground mb-2 uppercase tracking-wider">
                    Advanced Features
                  </h4>
                  <ul className="space-y-2">
                    {tier.features["Advanced Features"].map((feature, featureIndex) => {
                      const IconComponent = featureIcons[feature.icon] || Check;
                      return (
                        <li key={featureIndex} className="relative">
                          <div className="flex items-center min-h-[20px]">
                            <div className="mr-2 flex-shrink-0">
                              <IconComponent className="size-3.5 text-blue-400" />
                            </div>
                            <span className="font-medium text-xs text-foreground">{feature.text}</span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
              {tier.features["Enterprise Features"] && (
                <>
                  <h4 className="text-xs font-normal text-muted-foreground mb-2 uppercase tracking-wider">
                    Enterprise Features
                  </h4>
                  <ul className="space-y-2">
                    {tier.features["Enterprise Features"].map((feature, featureIndex) => {
                      const IconComponent = featureIcons[feature.icon] || Check;
                      return (
                        <li key={featureIndex} className="relative">
                          <div className="flex items-center min-h-[20px]">
                            <div className="mr-2 flex-shrink-0">
                              <IconComponent className="size-3.5 text-blue-400" />
                            </div>
                            <span className="font-medium text-xs text-foreground">{feature.text}</span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
              {tier.features["Everything in Business"] && (
                <>
                  <h4 className="text-xs font-normal text-muted-foreground mb-2 uppercase tracking-wider">
                    Everything in Business
                  </h4>
                  <ul className="space-y-2">
                    {tier.features["Everything in Business"].map((feature, featureIndex) => {
                      const IconComponent = featureIcons[feature.icon] || Check;
                      return (
                        <li key={featureIndex} className="relative">
                          <div className="flex items-center min-h-[20px]">
                            <div className="mr-2 flex-shrink-0">
                              <IconComponent className="size-3.5 text-blue-400" />
                            </div>
                            <span className="font-medium text-xs text-foreground">{feature.text}</span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
            <div className={cn("h-px", tier.popular ? "bg-zinc-400/20" : "bg-zinc-400/10")} />

            {/* Team & Support - Always last */}
            <div className="h-[90px] pt-3">
              <h4 className="text-xs font-normal text-muted-foreground mb-2 uppercase tracking-wider">
                Team & Support
              </h4>
              <ul className="space-y-2">
                {tier.features["Team & Support"]?.map((feature, featureIndex) => {
                  const IconComponent = featureIcons[feature.icon] || Check;
                  return (
                    <li key={featureIndex} className="relative">
                      <div className="flex items-center min-h-[20px]">
                        <div className="mr-2 flex-shrink-0 flex items-center justify-center w-3.5 h-3.5">
                          {feature.isCustom ? (
                            <span className="inline-block w-1.5 h-1.5 bg-muted-foreground/50 rounded-full" />
                          ) : (
                            <IconComponent className="size-3.5 text-blue-400" />
                          )}
                        </div>
                        <span className={cn("font-medium text-xs text-foreground", feature.isCustom && "text-muted-foreground")}>{feature.text}</span>
                      </div>
                    </li>
                  );
                })}
              </ul>
              {tier.features["Enterprise Solutions"] && (
                <>
                  <div className={cn("h-px mt-3 mb-3", tier.popular ? "bg-zinc-400/20" : "bg-zinc-400/10")} />
                  <h4 className="text-xs font-normal text-muted-foreground mb-2 uppercase tracking-wider">
                    Enterprise Solutions
                  </h4>
                  <ul className="space-y-2">
                    {tier.features["Enterprise Solutions"].map((feature, featureIndex) => {
                      const IconComponent = featureIcons[feature.icon] || Check;
                      return (
                        <li key={featureIndex} className="relative">
                          <div className="flex items-center min-h-[20px]">
                            <div className="mr-2 flex-shrink-0">
                              <IconComponent className="size-3.5 text-blue-400" />
                            </div>
                            <span className="font-medium text-xs text-foreground">{feature.text}</span>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </>
              )}
            </div>
          </div>
        </CardContent>

        <Button
          size="lg"
          className={cn(
            "w-full rounded-none shadow-none cursor-pointer",
            tier.popular
              ? "bg-foreground text-background hover:opacity-90"
              : tier.enterprise
                ? "bg-foreground text-background hover:opacity-90"
                : "bg-secondary text-foreground hover:bg-accent"
          )}
          onClick={() => {
            if (tier.enterprise) {
              window.location.href = "mailto:sales@servly.app?subject=Enterprise%20Plan%20Inquiry";
            } else {
              window.location.href = "/early-access";
            }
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
              Plans that scale from a first site to a full hardware fleet.
              Start free, upgrade as you grow.
            </p>
          </div>
          <Tabs
            activeTab={billingCycle}
            setActiveTab={handleTabChange}
            className="mx-auto w-full max-w-md cursor-pointer hidden"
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
                        (2 months free)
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
