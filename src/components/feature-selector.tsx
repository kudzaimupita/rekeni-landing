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

  // Touch/drag handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    setDragStart(e.touches[0].clientX);
    setIsDragging(true);
    setDragOffset(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;

    const currentX = e.touches[0].clientX;
    const diff = currentX - dragStart;
    setDragOffset(diff);

    // Prevent page scroll during horizontal drag
    if (Math.abs(diff) > 10) {
      e.preventDefault();
    }
  };

  const handleTouchEnd = () => {
    if (!isDragging) return;

    const threshold = 50; // Minimum drag distance to change feature

    if (Math.abs(dragOffset) > threshold) {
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

    const threshold = 50;

    if (Math.abs(dragOffset) > threshold) {
      if (dragOffset > 0 && selectedIndex > 0) {
        setSelectedIndex(selectedIndex - 1);
      } else if (dragOffset < 0 && selectedIndex < features.length - 1) {
        setSelectedIndex(selectedIndex + 1);
      }
    }

    setIsDragging(false);
    setDragOffset(0);
  };

  const handleButtonClick = (index: number) => {
    if (!isDragging) {
      // Only respond to clicks if not dragging
      setSelectedIndex(index);
      setHasAutoAdvanced(true); // Prevent auto-advance after manual click
      setShowInteractiveHint(false);
    }
  };

  // Auto-center when selectedIndex changes
  useEffect(() => {
    centerSelectedButton(selectedIndex);
  }, [selectedIndex]);

  // Handle mouse events outside container
  useEffect(() => {
    const handleGlobalMouseUp = () => {
      if (isDragging) {
        // Apply the same logic as handleMouseUp
        const threshold = 50;

        if (Math.abs(dragOffset) > threshold) {
          if (dragOffset > 0 && selectedIndex > 0) {
            setSelectedIndex(selectedIndex - 1);
          } else if (dragOffset < 0 && selectedIndex < features.length - 1) {
            setSelectedIndex(selectedIndex + 1);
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
  }, [isDragging, dragStart, dragOffset, selectedIndex, features.length]);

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
        <div
          ref={containerRef}
          className={`flex md:flex-col feature-btn-container overflow-x-auto p-4 pb-2 scroll-smooth ${
            isDragging ? "cursor-grabbing select-none" : "cursor-grab"
          } ${
            showInteractiveHint
              ? "ring-2 ring-slate-400/30 ring-offset-2 ring-offset-background"
              : ""
          }`}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          style={{
            transform: isDragging
              ? `translateX(${dragOffset * 0.1}px)`
              : "none",
            transition: isDragging ? "none" : "transform 0.2s ease",
          }}
        >
          {features.map((option, index) => (
            <button
              key={option.id}
              ref={(el) => {
                buttonRefs.current[index] = el;
              }}
              onClick={() => handleButtonClick(index)}
              className={`flex-shrink-0 w-64 md:w-full text-left p-4 mb-2 mr-2 last:mr-0 md:mr-0 rounded border border-border transition-colors ${
                selectedIndex === index ? "bg-accent/70" : "hover:bg-muted/50"
              }`}
            >
              <h3 className="font-medium tracking-tight">{option.title}</h3>
              <p className="text-xs text-muted-foreground">
                {option.description}
              </p>
            </button>
          ))}
        </div>
      </div>

      {/* Feature Image */}
      <div className="col-span-1 md:col-span-3">
        <img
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
