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
import IntroucingServly from '@/assets/img/introducing.png';
import { BorderBeam } from "../magic-ui/border-beam";

const ease = [0.16, 1, 0.3, 1];

function HeroPill() {
  return (
    <motion.a
      href="/blog/introducing-dev-ai"
      className="flex w-auto items-center space-x-2 rounded-full bg-zinc-800/10 px-1 py-1 ring-1 ring-zinc-900 whitespace-pre"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease }}
    >
      <div className="w-fit flex items-center gap-1 rounded-full bg-zinc-900 px-1.5 py-0.5 text-left text-[0.7rem] font-medium text-zinc-300 ">
        {/* 🛠️  */}
        <GiMineExplosion size={9} />
        BETA
      </div>
      <p className="text-xs font-normal text-zinc-300 sm:text-sm">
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
  );
}

function HeroTitles() {
  return (
    <div className="flex w-full max-w-3xl flex-col overflow-hidden pt-4">
      <motion.h1
        className="text-left text-4xl font-semibold leading-tighter text-foreground sm:text-5xl md:text-6xl tracking-tighter"
        initial={{ filter: "blur(10px)", opacity: 0, y: 50 }}
        animate={{ filter: "blur(0px)", opacity: 1, y: 0 }}
        transition={{
          duration: 1,
          ease,
          staggerChildren: 0.2,
        }}
      >
        <motion.span
          className="inline-block text-balance"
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
        </motion.span>
      </motion.h1>
      <motion.p
        className="text-left max-w-xl sm:leading-3 leading-5 sm:text-sm sm:text-base text-muted-foreground sm:leading-normal text-balance mt-0 mb-2 sm:mt-4"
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
    <div className="relative mt-4">
      <motion.div
        className="flex w-full max-w-2xl flex-col items-start justify-start space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8, ease }}
      >
        <Link
          href="https://studio.servly.app/"
          className={cn(
            buttonVariants({ variant: "default" }),
            "w-full sm:w-auto text-background flex gap-2 rounded-xl bg-white"
          )}
        >
          {/* <Icons.logo className="h-6 w-6" /> */}
          <TbCubePlus className="h-4 w-4" />
          {siteConfig.hero.cta}
        </Link>
      </motion.div>
      <motion.p
        className="mt-4 text-xs text-zinc-600 text-left"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.0, duration: 0.8 }}
      >
        {siteConfig.hero.ctaDescription}
      </motion.p>
    </div>
  );
}

const HeroImage = () => {
  return (
    <div className="">
      <img
        src={IntroucingServly.src}
        className="mt-8 rounded-xl sm:hidden md:hidden lg:hidden xl:hidden border border-zinc-800"
        alt="Intro Image"
      />
      <BorderBeam />
    </div>
  )
}

export function Hero() {
  const [showSpline, setShowSpline] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const LazySpline = lazy(() => import("@splinetool/react-spline"));
  const splineRef = useRef();
  const splineOnLoad = (splineApp: any) => {
    splineRef.current = splineApp;

    // Use findObjectByName to get the camera
    setTimeout(() => {
      try {
        // Find camera by name - common names in Spline scenes
        const cameraNames = ['Camera', 'Main Camera', 'Default Camera', 'Cam'];
        let camera = null;

        for (const name of cameraNames) {
          camera = splineApp.findObjectByName(name);
          if (camera) {
            console.log(`Found camera: ${name}`, camera);
            break;
          }
        }

        if (camera) {
          // Now modify the camera position
          if (camera.position) {
            camera.position.z = 300; // Adjust this value
            console.log('Camera position updated to:', camera.position);
          }

          // If the camera has scale property (for orthographic cameras)
          if (camera.scale) {
            camera.scale.set(0.7, 0.7, 0.7); // Zoom in
          }
        } else {
          console.log('No camera found with common names');
        }

        // Try emitting camera-related events
        // These event names depend on how your Spline scene is set up
        try {
          splineApp.emitEvent('zoom', 'Camera');
          splineApp.emitEvent('camera-zoom', 'Camera');
        } catch (e) {
          console.log('Event emission failed:', e);
        }

      } catch (error) {
        console.error('Camera setup error:', error);
      }
    }, 500);
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024); // Assuming 1024px is the breakpoint for lg
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    // Don't show on mobile
    if (!isMobile) {
      const timer = setTimeout(() => {
        setShowSpline(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [isMobile]);

  return (
    <Section id="hero">
      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-x-8 w-full p-6 lg:p-12 border-x overflow-hidden">
        {/* Add video */}
        <div className="flex flex-col justify-start items-start lg:col-span-1">
          <HeroPill />
          <HeroImage />
          <HeroTitles />
          <HeroCTA />
        </div>
        {!isMobile && (
          <div className="relative lg:h-full lg:col-span-1">
            <Suspense>
              {showSpline && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 1 }}
                >
                  <div className="">
                    <LazySpline
                      scene="https://prod.spline.design/PICh5NGK55qjG8LP/scene.splinecode"
                      className="absolute inset-0 w-full h-full origin-top-left flex items-center justify-center rounded-lg"
                      onLoad={splineOnLoad}
                    />
                  </div>

                </motion.div>
              )}
            </Suspense>
          </div>
        )}
      </div>
    </Section>
  );
}
