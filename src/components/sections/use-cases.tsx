"use client";

import { Section } from "@/components/section";
import OrbitingCircles from "@/components/ui/orbiting-circles";
import { cubicBezier, motion } from "framer-motion";
import { useState, useEffect, useCallback } from "react";
import {
  ActivityIcon,
  ZapIcon,
  RefreshCwIcon,
  GitBranchIcon,
  WebhookIcon,
  RouteIcon,
  WorkflowIcon,
  LayersIcon,
  ServerIcon,
  DatabaseZapIcon,
  TestTubeIcon,
  ShieldCheckIcon,
  CloudUploadIcon,
} from "lucide-react";

const containerVariants = {
  initial: {},
  whileHover: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export function Card1() {
  const variant1 = {
    initial: {
      scale: 0.87,
      transition: {
        delay: 0.05,
        duration: 0.2,
        ease: "linear",
      },
    },
    whileHover: {
      scale: 0.8,
      boxShadow:
        "rgba(245,40,145,0.35) 0px 20px 70px -10px, rgba(36,42,66,0.04) 0px 10px 24px -8px, rgba(36,42,66,0.06) 0px 1px 4px -1px",
      transition: {
        delay: 0.05,
        duration: 0.2,
        ease: "linear",
      },
    },
  };
  const variant2 = {
    initial: {
      y: -27,
      scale: 0.95,
      transition: {
        delay: 0,
        duration: 0.2,
        ease: "linear",
      },
    },
    whileHover: {
      y: -55,
      scale: 0.87,
      boxShadow:
        "rgba(39,127,245,0.15) 0px 20px 70px -10px, rgba(36,42,66,0.04) 0px 10px 24px -8px, rgba(36,42,66,0.06) 0px 1px 4px -1px",
      transition: {
        delay: 0,
        duration: 0.2,
        ease: "linear",
      },
    },
  };
  const variant3 = {
    initial: {
      y: -25,
      opacity: 0,
      scale: 1,
      transition: {
        delay: 0.05,
        duration: 0.2,
        ease: "linear",
      },
    },
    whileHover: {
      y: -45,
      opacity: 1,
      scale: 1,
      boxShadow:
        "rgba(39,245,76,0.15) 10px 20px 70px -20px, rgba(36,42,66,0.04) 0px 10px 24px -8px, rgba(36,42,66,0.06) 0px 1px 4px -1px",
      transition: {
        delay: 0.05,
        duration: 0.2,
        ease: "easeInOut",
      },
    },
  };

  const containerVariants = {
    initial: {},
    whileHover: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="p-0 pb-2 h-full overflow-hidden border-b lg:border-b-0 lg:border-r">
      <motion.div
        variants={containerVariants}
        initial="initial"
        whileHover="whileHover"
        className="flex flex-col gap-y-5 items-center justify-between h-full w-full cursor-pointer"
      >
        <div className="flex h-full w-full items-center justify-center rounded-t-xl border-b">
          <div className="relative flex flex-col items-center justify-center gap-y-2 p-10">
            <motion.div
              variants={variant1}
              className="z-[1] flex h-full w-full items-center justify-between gap-x-2 rounded-lg border bg-background p-5 px-2.5 "
            >
              <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center">
                <ZapIcon className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col gap-y-2">
                <div className="h-2 w-32 rounded-full bg-neutral-800/50 dark:bg-neutral-200/80"></div>
                <div className="h-2 w-48 rounded-full bg-slate-400/50"></div>
                <div className="text-xs text-neutral-500">
                  WebSocket live connection active
                </div>
              </div>
            </motion.div>
            <motion.div
              variants={variant2}
              className="z-[2] flex h-full w-full items-center justify-between gap-x-2 rounded-lg border bg-background p-5 px-2.5 "
            >
              <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
                <ActivityIcon className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col gap-y-2">
                <div className="h-2 w-32 rounded-full bg-neutral-800/50 dark:bg-neutral-200/80"></div>
                <div className="h-2 w-48 rounded-full bg-slate-400/50"></div>
                <div className="h-2 w-20 rounded-full bg-slate-400/50"></div>
                <div className="text-xs text-neutral-500">
                  Real-time data streaming
                </div>
              </div>
            </motion.div>
            <motion.div
              variants={variant3}
              className="absolute bottom-0 z-[3] m-auto flex h-fit w-fit items-center justify-between gap-x-2 rounded-lg border bg-background p-5 px-2.5 "
            >
              <div className="h-8 w-8 rounded-full bg-purple-500 flex items-center justify-center">
                <RefreshCwIcon className="h-5 w-5 text-white" />
              </div>
              <div className="flex flex-col gap-y-2">
                <div className="h-2 w-32 rounded-full bg-neutral-800/50 dark:bg-neutral-200/80"></div>
                <div className="h-2 w-48 rounded-full bg-slate-400/50"></div>
                <div className="h-2 w-20 rounded-full bg-slate-400/50"></div>
                <div className="h-2 w-48 rounded-full bg-slate-400/50"></div>
                <div className="text-xs text-neutral-500">
                  Auto-sync UI components
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="flex flex-col gap-y-1 px-5 pb-4 items-start w-full">
          <h2 className="font-semibold tracking-tight text-lg">
            Design Living Interfaces
          </h2>
          <p className="text-sm text-muted-foreground">
            Build dashboards that update instantly, chats that flow naturally,
            and experiences that feel alive with websockets.
          </p>
        </div>
      </motion.div>
    </div>
  );
}

const Card2 = () => {
  const logs = [
    {
      id: 1,
      type: "trigger",
      timestamp: "2023-12-15 14:23:45",
      message: "Payment webhook received from Stripe",
      icon: (
        <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center">
          <WebhookIcon className="h-5 w-5 text-white" />
        </div>
      ),
    },
    {
      id: 2,
      type: "branch",
      timestamp: "2023-12-15 14:23:47",
      message: "If amount > $1000, route to approval flow",
      icon: (
        <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
          <GitBranchIcon className="h-5 w-5 text-white" />
        </div>
      ),
    },
    {
      id: 3,
      type: "api",
      timestamp: "2023-12-15 14:23:50",
      message: "Call inventory API to check stock levels",
      icon: (
        <div className="h-8 w-8 rounded-full bg-purple-500 flex items-center justify-center">
          <RouteIcon className="h-5 w-5 text-white" />
        </div>
      ),
    },
    {
      id: 4,
      type: "workflow",
      timestamp: "2023-12-15 14:23:52",
      message: "Execute fulfillment workflow chain",
      icon: (
        <div className="h-8 w-8 rounded-full bg-yellow-500 flex items-center justify-center">
          <WorkflowIcon className="h-5 w-5 text-white" />
        </div>
      ),
    },
    {
      id: 5,
      type: "complete",
      timestamp: "2023-12-15 14:23:55",
      message: "Multi-step process completed successfully",
      icon: (
        <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center">
          <LayersIcon className="h-5 w-5 text-white" />
        </div>
      ),
    },
  ];
  return (
    <div className="p-0 h-full overflow-hidden border-b lg:border-b-0 lg:border-r">
      <motion.div
        variants={containerVariants}
        initial="initial"
        whileHover="whileHover"
        className="flex flex-col gap-y-5 items-center justify-between h-full w-full cursor-pointer"
      >
        <div className="border-b items-center justify-center overflow-hidden bg-transparent rounded-t-xl h-4/5 w-full flex ">
          <motion.div className="p-5 rounded-t-md cursor-pointer overflow-hidden h-[270px] flex flex-col gap-y-3.5 w-full">
            {logs.map((log, index) => (
              <motion.div
                key={log.id}
                className="p-4 bg-transparent backdrop-blur-md shadow-[0px_0px_40px_-25px_rgba(0,0,0,0.25)] border border-border origin-right w-full rounded-lg flex items-center"
                custom={index}
                variants={{
                  initial: (index: number) => ({
                    y: 0,
                    scale: index === 4 ? 0.9 : 1,
                    opacity: 1,
                    transition: {
                      delay: 0.05,
                      duration: 0.2,
                      ease: cubicBezier(0.22, 1, 0.36, 1),
                    },
                  }),
                  whileHover: (index: number) => ({
                    y: -85,
                    opacity: index === 4 ? 1 : 0.6,
                    scale: index === 0 ? 0.85 : index === 4 ? 1.1 : 1,
                    transition: {
                      delay: 0.05,
                      duration: 0.2,
                      ease: cubicBezier(0.22, 1, 0.36, 1),
                    },
                  }),
                }}
                transition={{
                  type: "spring",
                  damping: 40,
                  stiffness: 600,
                }}
              >
                <div className="mr-3">{log.icon}</div>
                <div className="flex-grow">
                  <p className="text-foreground text-xs font-medium">
                    [{log.timestamp}] {log.type.toUpperCase()}
                  </p>
                  <p className="text-muted-foreground text-xs">{log.message}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        <div className="flex flex-col gap-y-1 px-5 pb-4 items-start w-full">
          <h2 className="font-semibold tracking-tight text-lg">
            Orchestrate Complex Logic
          </h2>
          <p className="text-sm text-muted-foreground">
            Wire internal workflows to external APIs with branching logic that
            handles edge cases your competitors can&apos;t.
          </p>
        </div>
      </motion.div>
    </div>
  );
};

const Card3 = () => {
  return (
    <div className="p-0 min-h-[500px] lg:min-h-fit overflow-hidden border-b lg:border-b-0">
      <div className="relative flex flex-col gap-y-5 items-center justify-between h-full w-full">
        <div className="border-b items-center justify-center overflow-hidden rounded-t-xl h-4/5 w-full flex">
          <div className="relative flex items-center justify-center h-full w-full min-h-[300px] overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle,hsl(var(--accent)/0.3)_0%,transparent_100%)]"></div>
            <OrbitingCircles duration={15} delay={0} radius={30} reverse>
              <div className="h-6 w-6 rounded-full bg-blue-500 flex items-center justify-center">
                <ServerIcon className="h-3 w-3 text-white" />
              </div>
            </OrbitingCircles>
            <OrbitingCircles duration={15} delay={20} radius={60}>
              <div className="h-6 w-6 rounded-full bg-green-500 flex items-center justify-center">
                <TestTubeIcon className="h-3 w-3 text-white" />
              </div>
            </OrbitingCircles>
            <OrbitingCircles radius={90} duration={20} delay={20}>
              <div className="h-6 w-6 rounded-full bg-purple-500 flex items-center justify-center">
                <DatabaseZapIcon className="h-3 w-3 text-white" />
              </div>
            </OrbitingCircles>
            <OrbitingCircles radius={120} duration={40} delay={20}>
              <div className="h-6 w-6 rounded-full bg-yellow-500 flex items-center justify-center">
                <ShieldCheckIcon className="h-3 w-3 text-white" />
              </div>
            </OrbitingCircles>
            <OrbitingCircles radius={150} duration={30}>
              <div className="h-6 w-6 rounded-full bg-red-500 flex items-center justify-center">
                <CloudUploadIcon className="h-3 w-3 text-white" />
              </div>
            </OrbitingCircles>
          </div>
        </div>
        <div className="flex flex-col gap-y-1 px-5 pb-4 items-start w-full">
          <h2 className="font-semibold tracking-tight text-lg">
            Shape Production Data
          </h2>
          <p className="text-sm text-muted-foreground">
            Model your data architecture locally, test safely in sandboxes, then
            deploy to production with confidence.
          </p>
        </div>
      </div>
    </div>
  );
};

function UseCasesCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [dragStart, setDragStart] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStartTime, setDragStartTime] = useState(0);
  const [initialTouchPos, setInitialTouchPos] = useState({ x: 0, y: 0 });

  const cards = [
    <Card1 key="card1" />,
    <Card2 key="card2" />,
    <Card3 key="card3" />,
  ];

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % cards.length);
  }, [cards.length]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + cards.length) % cards.length);
  }, [cards.length]);

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  // Helper function to detect which card was clicked
  const getClickedCardIndex = (
    clientX: number,
    containerElement: HTMLElement
  ) => {
    const containerRect = containerElement.getBoundingClientRect();
    const containerWidth = containerRect.width;
    const cardWidth = containerWidth * 0.8; // Each card is 80% width
    const clickPosition = clientX - containerRect.left;

    // Account for current translation
    const translateOffset = currentIndex * cardWidth;
    const adjustedClickPosition = clickPosition + translateOffset;

    // Calculate which card was clicked
    const clickedIndex = Math.floor(adjustedClickPosition / cardWidth);
    return Math.max(0, Math.min(clickedIndex, cards.length - 1));
  };

  // Touch/drag handlers with click detection
  const handleTouchStart = (e: React.TouchEvent) => {
    setDragStart(e.touches[0].clientX);
    setDragStartTime(Date.now());
    setInitialTouchPos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    const currentX = e.touches[0].clientX;
    const diff = currentX - dragStart;
    setDragOffset(diff);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!isDragging) return;

    const touchDuration = Date.now() - dragStartTime;
    const isQuickTap = touchDuration < 300; // Quick tap under 300ms
    const isMinimalMovement = Math.abs(dragOffset) < 10; // Less than 10px movement

    // If it's a quick tap with minimal movement, treat as click
    if (isQuickTap && isMinimalMovement) {
      const containerElement = e.currentTarget as HTMLElement;
      const clickedIndex = getClickedCardIndex(
        initialTouchPos.x,
        containerElement
      );
      goToSlide(clickedIndex);
    } else if (Math.abs(dragOffset) > 50) {
      // Regular drag/swipe logic
      if (dragOffset > 0) {
        prevSlide(); // Swiped right, go to previous
      } else {
        nextSlide(); // Swiped left, go to next
      }
    }

    setDragOffset(0);
    setIsDragging(false);
    setDragStartTime(0);
  };

  // Mouse drag handlers for desktop with click detection
  const handleMouseDown = (e: React.MouseEvent) => {
    setDragStart(e.clientX);
    setDragStartTime(Date.now());
    setInitialTouchPos({ x: e.clientX, y: e.clientY });
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const currentX = e.clientX;
    const diff = currentX - dragStart;
    setDragOffset(diff);
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const clickDuration = Date.now() - dragStartTime;
    const isQuickClick = clickDuration < 200; // Quick click under 200ms
    const isMinimalMovement = Math.abs(dragOffset) < 5; // Less than 5px movement for mouse

    // If it's a quick click with minimal movement, treat as click
    if (isQuickClick && isMinimalMovement) {
      const containerElement = e.currentTarget as HTMLElement;
      const clickedIndex = getClickedCardIndex(
        initialTouchPos.x,
        containerElement
      );
      goToSlide(clickedIndex);
    } else if (Math.abs(dragOffset) > 50) {
      // Regular drag logic
      if (dragOffset > 0) {
        prevSlide();
      } else {
        nextSlide();
      }
    }

    setIsDragging(false);
    setDragOffset(0);
    setDragStartTime(0);
  };

  // Handle mouse events outside container
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) {
        // For global mouse up, we can't reliably detect which card was clicked
        // so we fall back to simple next/prev logic for drags
        if (Math.abs(dragOffset) > 50) {
          if (dragOffset > 0) {
            prevSlide();
          } else {
            nextSlide();
          }
        }

        setIsDragging(false);
        setDragOffset(0);
        setDragStartTime(0);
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
  }, [isDragging, dragStart, dragOffset, dragStartTime, nextSlide, prevSlide]);

  return (
    <div className="relative w-full">
      {/* Navigation Dots and Arrows - Same line */}
      <div className="flex justify-center items-center space-x-4 mb-6">
        <button
          onClick={prevSlide}
          className="w-8 h-8 rounded-full bg-background/80 flex items-center justify-center text-foreground hover:bg-background transition-colors"
        >
          ‹
        </button>

        <div className="flex space-x-2">
          {cards.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                currentIndex === index ? "bg-blue-600" : "bg-gray-400"
              }`}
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

      {/* Carousel Container */}
      <div className="w-full overflow-hidden border border-b-0 min-h-[500px] relative">
        <div
          className={`flex ${
            isDragging
              ? "cursor-grabbing select-none"
              : "cursor-grab lg:cursor-auto"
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
          {cards.map((card, index) => (
            <div key={index} className="w-[80%] flex-shrink-0 border-r">
              {card}
            </div>
          ))}

          {/* Duplicate first card for seamless loop preview */}
          <div className="w-[80%] flex-shrink-0 border-r-0">
            <Card1 />
          </div>
        </div>
      </div>

      {/* Mobile hint text */}
      <div className="lg:hidden text-center mt-4">
        <p className="text-xs text-muted-foreground">
          Tap any card to view it • Drag to navigate • Use arrows or dots to
          jump to specific cards
        </p>
      </div>
    </div>
  );
}

export function UseCases() {
  return (
    <Section id="use-cases" title="Use Cases">
      {/* Desktop Grid */}
      <div className="hidden lg:grid lg:grid-cols-3 h-full border border-b-0">
        <Card1 />
        <Card2 />
        <Card3 />
      </div>

      {/* Mobile/Tablet Carousel */}
      <div className="lg:hidden w-full px-4 lg:px-0 pb-4 lg:pb-0 overflow-hidden">
        <UseCasesCarousel />
      </div>
    </Section>
  );
}
