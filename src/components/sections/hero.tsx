"use client";

import { AuroraText } from "@/components/aurora-text";
import { Icons } from "@/components/icons";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { GiMineExplosion } from "react-icons/gi";
import { TbCubePlus } from "react-icons/tb";
import { RxArrowRight } from "react-icons/rx";
import IntroucingServly from "@/assets/img/introducing.png";
import { BorderBeam } from "../magic-ui/border-beam";
import { HandIcon, Zap, Play, X } from "lucide-react";

const ease = [0.16, 1, 0.3, 1];

function HeroPill() {
  return (
    <div className="w-full flex justify-center lg:justify-start mb-">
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
    <div className="flex w-full max-w-3xl flex-col overflow-hidden sm:pt-2 pt-0 pb- items-center lg:items-start">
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
      {/* <motion.p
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
      </motion.p> */}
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

const HeroImage = ({ onPlayClick }: { onPlayClick: () => void }) => {
  return (
    <div className="w-full flex justify-center lg:justify-start mb-6">
      <div className="relative mt-8 lg:hidden rounded-xl group cursor-pointer" onClick={onPlayClick}>
        <Image
          src={IntroucingServly}
          className="rounded-xl border border-zinc-800 block"
          alt="Intro Image"
          width={600}
          height={400}
        />
        {/* Play button overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 rounded-xl transition-opacity group-hover:bg-black/40">
          <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center shadow-lg transform transition-transform group-hover:scale-110">
            <Play className="w-8 h-8 text-zinc-900 ml-1" fill="currentColor" />
          </div>
        </div>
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
  const [showVideoModal, setShowVideoModal] = useState(false);
  const LazySpline = lazy(() => import("@splinetool/react-spline"));
  const splineRef = useRef();

  // Extract video ID from YouTube URL
  const videoId = "rasCV6WnyBg";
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
          // For Perspective cameras, moving it closer makes the object bigger.
          camera.position.z = 600; // Decreased value to make object appear larger

          // For Orthographic cameras, you adjust the 'zoom'. A larger value zooms in.
          if (camera.orthographic) {
            camera.zoom = 0.7;
          }

          // Reset camera's position before we move the object
          camera.position.x = 0;
          camera.position.y = 40; // Lower camera position to bring object down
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
                obj.position.y += 30; // Move down from top (reduced from 80)
                obj.position.x -= 30; // Move slightly to the left
                if (obj.scale) {
                  obj.scale.multiplyScalar(1.15); // Increase scale by 15% to make bigger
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
                obj.position.y += 30; // Move down from top
                obj.position.x -= 30; // Move slightly to the left
                if (obj.scale) {
                  obj.scale.multiplyScalar(1.15); // Increase scale by 15% to make bigger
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
              obj.position.y += 30; // Move down from top
              obj.position.x -= 30; // Move slightly to the left
              if (obj.scale) {
                obj.scale.multiplyScalar(1.2); // Increase scale by 20% to make bigger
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
        className="relative grid grid-cols-1 lg:grid-cols-2 gap-x-8 w-full p-6 pb-2 lg:p-12 border-x overflow-hidden min-h-[240px] sm:min-h-[320px] lg:min-h-[360px] select-none"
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
          <HeroImage onPlayClick={() => setShowVideoModal(true)} />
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

                  {/* YouTube Video Player on top of Spline for desktop */}
                  <div className="absolute top-[45%] left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[420px] h-[236px] z-20 rounded-xl overflow-hidden shadow-2xl border border-zinc-800">
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${videoId}?rel=0&modestbranding=1&autohide=1&showinfo=0`}
                      title="Servly Demo Video"
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="w-full h-full"
                    />
                  </div>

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

      {/* Video Modal for Mobile */}
      {showVideoModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={() => setShowVideoModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-3xl aspect-video bg-zinc-900 rounded-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowVideoModal(false)}
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&autohide=1&showinfo=0`}
              title="Servly Demo Video"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </motion.div>
        </motion.div>
      )}
    </Section>
  );
}
