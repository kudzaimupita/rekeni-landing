"use client";

import { AuroraText } from "@/components/aurora-text";
import { Icons } from "@/components/icons";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { GiMineExplosion } from "react-icons/gi";
import { TbCubePlus } from "react-icons/tb";
import { RxArrowRight } from "react-icons/rx";
import IntroucingServly from "@/assets/img/introducing.png";
import { BorderBeam } from "../magic-ui/border-beam";
import { HandIcon, Zap } from "lucide-react";

const ease = [0.16, 1, 0.3, 1];

function HeroPill() {
  return (
    <div className="w-full flex justify-center lg:justify-start mb-4">
      <motion.a
        href="/blog/introducing-servly"
        className="flex w-auto items-center space-x-2 rounded-full bg-zinc-800/10 px-1 py-1 ring-1 ring-zinc-900 whitespace-pre"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease }}
      >
        <div className="w-fit flex items-center gap-1 rounded-full bg-zinc-900 px-1.5 py-0.5 text-left text-xs sm:text-sm md:text-sm lg:text-[0.7rem] font-medium text-zinc-300 ">
          {/* 🛠️  */}
          <Zap size={12} />
          BETA
        </div>
        <p className="text-sm font-normal text-zinc-300 sm:text-base md:text-base lg:text-sm">
          Introducing Servly
        </p>
        <RxArrowRight className="w-4 h-4 mr-2" size={12} />
        {/* <svg
        width="12"
        height="12"
        className="ml-1"
        viewBox="0 0 12 12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M8.78141 5.33312L5.20541 1.75712L6.14808 0.814453L11.3334 5.99979L6.14808 11.1851L5.20541 10.2425L8.78141 6.66645H0.666748V5.33312H8.78141Z"
          fill="hsl(var(--primary))"
        />
      </svg> */}
      </motion.a>
    </div>
  );
}

function HeroTitles() {
  return (
    <div className="flex w-full max-w-3xl flex-col overflow-hidden sm:pt-10 pt-0 pb-6 items-center lg:items-start">
      <motion.h1
        className="text-center lg:text-left text-5xl font-semibold leading-tighter text-foreground sm:text-6xl md:text-7xl lg:text-6xl tracking-tighter w-full"
        initial={{ filter: "blur(10px)", opacity: 0, y: 50 }}
        animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          ease,
          staggerChildren: 0.2,
        }}
      >
        <motion.span
          className="inline-block text-balance text-zinc-200"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            delay: 0.5,
            ease,
          }}
        >
          <AuroraText className="leading-16 font text-white">
            {siteConfig.hero.title}
          </AuroraText>{" "}
          {siteConfig.hero.titleExt}
        </motion.span>
      </motion.h1>
      <motion.p
        className="text-center lg:text-left max-w-xl leading-5 text-lg sm:text-lg md:text-xl lg:text-base text-zinc-500 text-sm mt-4 mb-2 sm:mt-4 w-full"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.6,
          duration: 0.8,
          ease,
        }}
      >
        {siteConfig.hero.description}
      </motion.p>
    </div>
  );
}

function HeroCTA() {
  return (
    <div className="relative mt-8 w-full flex flex-col items-center lg:items-start">
      <motion.div
        className="flex w-full max-w-2xl flex-col items-center lg:items-start justify-center lg:justify-start space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8, ease }}
      >
        <Link
          href="/early-access"
          className={cn(
            buttonVariants({ variant: "default" }),
            "w-full lg:w-auto text-background flex gap-2 rounded-xl bg-white hover:bg-zinc-100 justify-center px-8 py-3 font-semibold transition-colors relative z-10"
          )}
          style={{ pointerEvents: "auto" }}
        >
          {/* <Icons.logo className="h-6 w-6" /> */}
          {/* <TbCubePlus className="h-4 w-4" /> */}
          {siteConfig.internalBeta.cta}
          <RxArrowRight className="w-4 h-4" />
        </Link>
      </motion.div>
      <motion.p
        className="mt-4 text-sm sm:text-base md:text-base lg:text-xs text-zinc-500 text-center lg:text-left w-full"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
      >
        {/* {siteConfig.hero.ctaDescription} */}
      </motion.p>
    </div>
  );
}

const HeroImage = () => {
  return (
    <div className="w-full flex justify-center lg:justify-start mb-6">
      <div className="relative mt-8 lg:hidden rounded-xl">
        <img
          src={IntroucingServly.src}
          className="rounded-xl border border-zinc-800 block"
          alt="Intro Image"
        />
        {/* BorderBeam for image only on mobile/tablet - matches image exactly */}
        <BorderBeam
          size={60}
          duration={8}
          colorFrom="#ffaa40"
          colorTo="#9c40ff"
          borderWidth={2}
        />
      </div>
    </div>
  );
};

export function Hero() {
  const [showSpline, setShowSpline] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isSplineReady, setIsSplineReady] = useState(false);
  const LazySpline = lazy(() => import("@splinetool/react-spline"));
  const splineRef = useRef();
  const splineOnLoad = (splineApp: any) => {
    splineRef.current = splineApp;

    // A brief delay to ensure the scene is fully ready for manipulation
    setTimeout(() => {
      try {
        const camera =
          splineApp.findObjectByName("Camera") ||
          splineApp.findObjectByName("Main Camera");

        // --- Adjust Camera (for both Perspective and Orthographic) ---
        if (camera) {
          // For Perspective cameras, moving it back makes the object smaller.
          camera.position.z = 800; // Increased value for a more noticeable effect

          // For Orthographic cameras, you adjust the 'zoom'. A smaller value zooms out.
          if (camera.orthographic) {
            camera.zoom = 0.5;
          }

          // Reset camera's position before we move the object
          camera.position.x = 0;
          camera.position.y = 80;
        } else {
          console.warn("Could not find a camera to adjust.");
        }

        // Try different approaches to find objects
        try {
          // Method 1: Try to get all objects by iterating through scene
          if (splineApp.scene && splineApp.scene.children) {
            console.log("Scene children:", splineApp.scene.children);
            splineApp.scene.children.forEach((obj: any, index: number) => {
              console.log(`Object ${index}:`, obj.name, obj.type, obj.position);
              if (
                obj.position &&
                obj.type !== "PerspectiveCamera" &&
                obj.type !== "OrthographicCamera"
              ) {
                obj.position.y += 80; // Higher
                obj.position.x -= 45; // Move more to the left
                if (obj.scale) {
                  obj.scale.multiplyScalar(0.85); // Reduce scale by 15%
                }
              }
            });
          }

          // Method 2: Try using splineApp's built-in methods
          if (typeof splineApp.getAllObjects === "function") {
            const allObjects = splineApp.getAllObjects();
            console.log("All objects from getAllObjects:", allObjects);
            allObjects.forEach((obj: any) => {
              if (obj.position && !obj.name?.includes("Camera")) {
                obj.position.y += 100; // Higher
                obj.position.x -= 45; // Move more to the left
                if (obj.scale) {
                  obj.scale.multiplyScalar(0.85); // Reduce scale by 15%
                }
              }
            });
          }

          // Method 3: Try accessing the root/main object directly
          const rootObjects = ["Scene", "Root", "Group", "Main", "Object"];
          rootObjects.forEach((name) => {
            const obj = splineApp.findObjectByName(name);
            if (obj && obj.position) {
              console.log(`Found object by name ${name}:`, obj);
              obj.position.y += 100; // Higher
              obj.position.x -= 45; // Move more to the left
              if (obj.scale) {
                obj.scale.multiplyScalar(0.8); // Reduce scale by 15%
              }
              // console.log(
              //   `Moved ${name} up by 130, left by 35, scaled by 0.85`
              // );
            }
          });
        } catch (debugError) {
          console.error("Debug error:", debugError);
        }
      } catch (error) {
        console.error("Error manipulating Spline scene:", error);
      }
      setIsSplineReady(true);
    }, 500);
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // Hide Spline on tablet and below (below lg breakpoint)
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Don't show on tablet and below
    if (!isMobile) {
      const timer = setTimeout(() => {
        setShowSpline(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [isMobile]);

  return (
    <Section id="hero" className="relative">
      <div
        className="relative grid grid-cols-1 lg:grid-cols-2 gap-x-8 w-full p-6 lg:p-12 border-x overflow-hidden min-h-[300px] sm:min-h-[350px] lg:min-h-[400px] select-none"
        onContextMenu={(e) => e.preventDefault()}
        style={{
          userSelect: "none",
          WebkitUserSelect: "none",
          WebkitTouchCallout: "none",
        }}
      >
        {/* Content section */}
        <div className="flex flex-col justify-start items-center lg:items-start lg:col-span-1 w-full">
          <HeroPill />
          <HeroImage />
          <HeroTitles />
          <HeroCTA />
        </div>
        {/* Spline and overlay - only show on desktop (lg+) */}
        <div className="hidden lg:block">
          {!isMobile && (
            <Suspense>
              {showSpline && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: isSplineReady ? 1 : 0 }}
                  transition={{ duration: 1.5 }}
                  className="absolute inset-0 lg:left-1/2 w-full lg:w-1/2 h-full flex items-center justify-center"
                  onContextMenu={(e) => e.preventDefault()}
                  onWheel={(e) => e.preventDefault()}
                  onTouchStart={(e) => {
                    if (e.touches.length > 1) e.preventDefault();
                  }}
                  onTouchMove={(e) => {
                    if (e.touches.length > 1) e.preventDefault();
                  }}
                  style={{
                    touchAction: "pan-x pan-y",
                    userSelect: "none",
                    WebkitUserSelect: "none",
                    WebkitTouchCallout: "none",
                    WebkitTapHighlightColor: "transparent",
                  }}
                >
                  <LazySpline
                    enterKeyHint="enter"
                    scene="https://prod.spline.design/PICh5NGK55qjG8LP/scene.splinecode"
                    className="w-full h-full pointer-events-auto select-none"
                    onLoad={splineOnLoad}
                    style={{
                      touchAction: "none",
                      userSelect: "none",
                      WebkitUserSelect: "none",
                      WebkitTouchCallout: "none",
                    }}
                    onContextMenu={(e: any) => e.preventDefault()}
                    onWheel={(e: any) => e.preventDefault()}
                  />
                  {/* Overlay to cover Spline watermark */}
                  <div className="absolute bottom-1 right-1 w-40 h-15 bg-background z-10 rounded-lg pointer-events-none select-none" />
                </motion.div>
              )}
            </Suspense>
          )}
        </div>

        {/* BorderBeam for whole section on desktop */}
        <div className="hidden lg:block">
          <BorderBeam />
        </div>
      </div>
    </Section>
  );
}
