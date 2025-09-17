"use client";

import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";

interface FeatureOption {
  id: number;
  img: any;
  title: string;
  description: string;
}

interface FeatureSelectorProps {
  features: FeatureOption[];
}

export const FeatureSelector: React.FC<FeatureSelectorProps> = ({
  features,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const [dragStart, setDragStart] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [hasAutoAdvanced, setHasAutoAdvanced] = useState(false);
  const [showInteractiveHint, setShowInteractiveHint] = useState(false);
  const [dragStartTime, setDragStartTime] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [hasDraggedMinDistance, setHasDraggedMinDistance] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  // Function to center the selected button in the scroll container
  const centerSelectedButton = (index: number) => {
    if (containerRef.current && buttonRefs.current[index]) {
      const container = containerRef.current;
      const button = buttonRefs.current[index];

      const containerWidth = container.offsetWidth;
      const buttonLeft = button.offsetLeft;
      const buttonWidth = button.offsetWidth;

      // Calculate scroll position to center the button
      const scrollLeft = buttonLeft - containerWidth / 2 + buttonWidth / 2;

      container.scrollTo({
        left: scrollLeft,
        behavior: "smooth",
      });
    }
  };

  // Touch/drag handlers with improved mobile sensitivity
  const handleTouchStart = (e: React.TouchEvent) => {
    setDragStart(e.touches[0].clientX);
    setDragStartTime(Date.now());
    setIsDragging(true);
    setDragOffset(0);
    setHasDraggedMinDistance(false);

    // Prevent any conflicting interactions
    e.stopPropagation();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;

    const currentX = e.touches[0].clientX;
    const diff = currentX - dragStart;
    setDragOffset(diff);

    // Mark as actual drag if moved more than 5 pixels
    if (Math.abs(diff) > 5) {
      setHasDraggedMinDistance(true);
      e.preventDefault();
      e.stopPropagation();
    }

    // Add visual feedback during drag
    if (Math.abs(diff) > 10 && containerRef.current) {
      containerRef.current.style.filter = `brightness(${
        1 + Math.abs(diff) * 0.001
      })`;
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;

    const dragDuration = Date.now() - dragStartTime;
    const velocity = Math.abs(dragOffset) / dragDuration; // pixels per ms

    // Dynamic threshold based on device and drag characteristics
    const baseThreshold = isMobile ? 25 : 40; // Lower threshold for mobile
    const velocityThreshold = 0.3; // Fast swipe threshold

    // Consider it a valid swipe if:
    // 1. Distance exceeds threshold, OR
    // 2. Velocity is high (quick swipe), OR
    // 3. Distance > 15px and duration < 200ms (quick short swipe)
    const isValidSwipe =
      Math.abs(dragOffset) > baseThreshold ||
      velocity > velocityThreshold ||
      (Math.abs(dragOffset) > 15 && dragDuration < 200);

    if (isValidSwipe && hasDraggedMinDistance) {
      if (dragOffset > 0 && selectedIndex > 0) {
        // Dragged right, go to previous feature
        setSelectedIndex(selectedIndex - 1);
      } else if (dragOffset < 0 && selectedIndex < features.length - 1) {
        // Dragged left, go to next feature
        setSelectedIndex(selectedIndex + 1);
      }
    }

    setIsDragging(false);
    setDragOffset(0);
    setDragStartTime(0);
    setHasDraggedMinDistance(false);

    // Reset visual feedback
    if (containerRef.current) {
      containerRef.current.style.filter = "";
    }
  };

  // Mouse drag handlers for desktop (simplified, less sensitive)
  const handleMouseDown = (e: React.MouseEvent) => {
    setDragStart(e.clientX);
    setDragStartTime(Date.now());
    setIsDragging(true);
    setDragOffset(0);
    setHasDraggedMinDistance(false);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;

    const currentX = e.clientX;
    const diff = currentX - dragStart;
    setDragOffset(diff);
    
    // Mark as actual drag if moved more than 5 pixels
    if (Math.abs(diff) > 5) {
      setHasDraggedMinDistance(true);
    }
  };

  const handleMouseUp = () => {
    if (!isDragging) return;

    const dragDuration = Date.now() - dragStartTime;
    const velocity = Math.abs(dragOffset) / dragDuration;

    // Desktop requires more deliberate action
    const threshold = 60;
    const velocityThreshold = 0.4;

    const isValidSwipe =
      Math.abs(dragOffset) > threshold ||
      (velocity > velocityThreshold && Math.abs(dragOffset) > 30);

    if (isValidSwipe && hasDraggedMinDistance) {
      if (dragOffset > 0 && selectedIndex > 0) {
        setSelectedIndex(selectedIndex - 1);
      } else if (dragOffset < 0 && selectedIndex < features.length - 1) {
        setSelectedIndex(selectedIndex + 1);
      }
    }

    setIsDragging(false);
    setDragOffset(0);
    setDragStartTime(0);
    setHasDraggedMinDistance(false);

    // Reset visual feedback
    if (containerRef.current) {
      containerRef.current.style.filter = "";
    }
  };

  const handleButtonClick = (index: number) => {
    // Always allow clicking to set index
    setSelectedIndex(index);
    setHasAutoAdvanced(true); // Prevent auto-advance after manual click
    setShowInteractiveHint(false);
  };

  // Mobile detection
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Auto-center when selectedIndex changes
  useEffect(() => {
    centerSelectedButton(selectedIndex);
  }, [selectedIndex]);

  // Handle mouse events outside container
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) {
        // Apply the same improved logic as handleMouseUp
        const dragDuration = Date.now() - dragStartTime;
        const velocity = Math.abs(dragOffset) / dragDuration;

        const threshold = 60;
        const velocityThreshold = 0.4;

        const isValidSwipe =
          Math.abs(dragOffset) > threshold ||
          (velocity > velocityThreshold && Math.abs(dragOffset) > 30);

        if (isValidSwipe && hasDraggedMinDistance) {
          if (dragOffset > 0 && selectedIndex > 0) {
            setSelectedIndex(selectedIndex - 1);
          } else if (dragOffset < 0 && selectedIndex < features.length - 1) {
            setSelectedIndex(selectedIndex + 1);
          }
        }

        setIsDragging(false);
        setDragOffset(0);
        setDragStartTime(0);
        setHasDraggedMinDistance(false);

        // Reset visual feedback
        if (containerRef.current) {
          containerRef.current.style.filter = "";
        }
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
  }, [
    isDragging,
    dragStart,
    dragOffset,
    dragStartTime,
    selectedIndex,
    features.length,
    hasDraggedMinDistance,
  ]);

  // Auto-advance and interactive hint on scroll
  useEffect(() => {
    let scrollTimeout: NodeJS.Timeout;

    const handleScroll = () => {
      if (!sectionRef.current || isDragging || hasAutoAdvanced) return;

      // Throttle scroll events
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(() => {
        const rect = sectionRef.current!.getBoundingClientRect();
        const viewportHeight = window.innerHeight;
        const sectionTop = rect.top;
        const sectionBottom = rect.bottom;

        // Trigger when section is approaching center (when top is around 60% of viewport)
        const triggerPoint = viewportHeight * 0.6;
        const isApproachingCenter =
          sectionTop <= triggerPoint && sectionBottom > viewportHeight * 0.3;

        if (isApproachingCenter && selectedIndex === 0) {
          // Show interactive hint first
          setShowInteractiveHint(true);

          // Auto-advance after showing hint for a moment
          setTimeout(() => {
            if (!isDragging) {
              // Double-check user isn't interacting
              setSelectedIndex(1);
              setHasAutoAdvanced(true);

              // Hide hint after advancing
              setTimeout(() => {
                setShowInteractiveHint(false);
              }, 2000);
            }
          }, 1200);
        }
      }, 100);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(scrollTimeout);
    };
  }, [selectedIndex, isDragging, hasAutoAdvanced]);

  // Reset auto-advance when user manually interacts
  useEffect(() => {
    if (isDragging) {
      setHasAutoAdvanced(true); // Prevent auto-advance after manual interaction
      setShowInteractiveHint(false);
    }
  }, [isDragging]);

  return (
    <div ref={sectionRef} className="grid grid-cols-1 md:grid-cols-5 relative">
      {/* Feature Selector Selected */}
      <div className="md:col-span-2 border-b md:border-b-0 bg-background md:border-r border-border sticky lg:relative top-[var(--header-height)] lg:top-0">
        {/* Interactive Hint */}
        {showInteractiveHint && (
          <div
            className="absolute -top-8 left-4 md:hidden z-10 bg-slate-700/90 text-slate-100 text-xs px-3 py-1.5 rounded-lg shadow-lg cursor-pointer select-none backdrop-blur-sm border border-slate-600/50 transition-all duration-300"
            onClick={() => setShowInteractiveHint(false)}
            style={{
              animation: "pulse-subtle 2.5s ease-in-out infinite",
              animationFillMode: "both",
            }}
          >
            👈 👉 Swipe to explore features
          </div>
        )}

        {/* Drag Progress Indicator for Mobile */}
        {isDragging && isMobile && Math.abs(dragOffset) > 10 && (
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 z-10 md:hidden">
            <div
              className={`w-2 h-2 rounded-full transition-all duration-100 ${
                Math.abs(dragOffset) > 25
                  ? "bg-green-500 scale-150"
                  : "bg-yellow-500 scale-125"
              }`}
            />
          </div>
        )}
        <div
          ref={containerRef}
          className={`flex md:flex-col feature-btn-container overflow-x-auto p-4 pb-2 scroll-smooth ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          } ${
            showInteractiveHint
              ? "ring-2 ring-slate-400/30 ring-offset-2 ring-offset-background"
              : ""
          } ${isMobile ? "touch-pan-x" : ""}`}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          style={{
            transform: isDragging
              ? `translateX(${dragOffset * (isMobile ? 0.2 : 0.1)}px)`
              : "none",
            transition: isDragging
              ? "none"
              : "transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            WebkitOverflowScrolling: "touch",
            touchAction: isMobile ? "pan-x" : "auto",
          }}
        >
          {features.map((option, index) => {
            // Calculate if this button would be next/previous during drag
            const isNextTarget =
              isDragging && dragOffset < -15 && index === selectedIndex + 1;
            const isPrevTarget =
              isDragging && dragOffset > 15 && index === selectedIndex - 1;
            const isCurrentlySelected = selectedIndex === index;

            return (
              <button
                key={option.id}
                ref={(el) => {
                  buttonRefs.current[index] = el;
                }}
                onMouseDown={(e) => {
                  // Stop propagation to prevent container's drag from initiating
                  e.stopPropagation();
                }}
                onMouseUp={(e) => {
                  e.stopPropagation();
                  // Handle click if we're not actively dragging
                  if (!hasDraggedMinDistance) {
                    handleButtonClick(index);
                  }
                }}
                onTouchStart={(e) => {
                  // Stop propagation for touch events too
                  e.stopPropagation();
                }}
                onTouchEnd={(e) => {
                  e.stopPropagation();
                  // Handle tap if we're not actively dragging
                  if (!hasDraggedMinDistance) {
                    handleButtonClick(index);
                  }
                }}
                className={`flex-shrink-0 w-64 md:w-full text-left p-4 mb-2 mr-2 last:mr-0 md:mr-0 rounded border border-border transition-all duration-200 ${
                  isCurrentlySelected
                    ? "bg-accent/70 border-accent/50"
                    : isNextTarget || isPrevTarget
                    ? "bg-accent/30 border-accent/30 scale-[0.98]"
                    : "hover:bg-muted/50"
                }`}
              >
                <h3 className="font-medium tracking-tight">{option.title}</h3>
                <p className="text-xs text-muted-foreground">
                  {option.description}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Feature Image */}
      <div className="col-span-1 md:col-span-3">
        <Image
          className="w-full h-[415px] "
          src={features[selectedIndex].img.src || features[selectedIndex].img}
          width={300}
          height={408}
          style={{ objectFit: "cover" }}
          alt="Selected feature"
        />
      </div>
    </div>
  );
};
