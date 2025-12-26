"use client";

import { AuroraText } from "@/components/aurora-text";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Suspense, lazy } from "react";
import { RxArrowRight } from "react-icons/rx";
import IntroucingServly from "@/assets/img/introducing.png";
import { BorderBeam } from "../magic-ui/border-beam";
import { Zap, Loader2 } from "lucide-react";

// Lazy load 3D fluid blob
const BuildingBlocks3D = lazy(() => import("@/components/three/FluidBlob"));

const ease = [0.16, 1, 0.3, 1];

function HeroPill() {
  return (
    <div className="w-full flex justify-center lg:justify-start mb-6 sm:mb-8 lg:mb-6">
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
          World's first universal component registry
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
    <div className="flex w-full max-w-3xl flex-col overflow-hidden items-center lg:items-start">
      <motion.h1
        className="text-center lg:text-left text-4xl font-semibold leading-tighter text-foreground sm:text-5xl md:text-5xl lg:text-4xl tracking-tighter w-full"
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
          <AuroraText className="leading-12 font text-white">
            {siteConfig.hero.title}
          </AuroraText>{" "}
          {siteConfig.hero.titleExt}
        </motion.span>
      </motion.h1>
      <motion.p
        className="hidden sm:block text-center lg:text-left max-w-md leading-5 text-sm sm:text-sm md:text-base lg:text-sm text-zinc-500 mt-4 sm:mt-6 lg:mt-4 w-full"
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
    <div className="relative mt-8 sm:mt-10 lg:mt-8 w-full flex flex-col items-center lg:items-start">
      <motion.div
        className="flex w-full max-w-2xl flex-col items-center lg:items-start justify-center lg:justify-start space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.8, ease }}
      >
        <div className="relative group">
          {/* Smoother animated gradient background on hover */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/50 to-purple-500/50 rounded-xl opacity-0 group-hover:opacity-75 blur-sm transition-all duration-700 animate-gradient-x" />

          <Link
            href="/early-access"
            className={cn(
              buttonVariants({ variant: "default" }),
              "relative w-full lg:w-auto text-background flex gap-2 rounded-xl bg-white hover:bg-zinc-100 justify-center px-8 py-3 font-semibold transition-all duration-300 group-hover:shadow-lg"
            )}
            style={{ pointerEvents: "auto" }}
          >
            {/* <Icons.logo className="h-6 w-6" /> */}
            {/* <TbCubePlus className="h-4 w-4" /> */}
            {siteConfig.internalBeta.cta}
            <RxArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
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
    <div className="w-full flex justify-center lg:justify-start mb-6 sm:mb-8 lg:mb-6">
      <div className="relative mt-6 sm:mt-8 lg:hidden rounded-xl group">
        <Image
          src={IntroucingServly}
          className="rounded-xl border border-zinc-800 block"
          alt="Servly Platform"
          width={600}
          height={400}
        />
        {/* BorderBeam for image - visible on mobile/tablet, hidden on desktop */}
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
  return (
    <Section id="hero" className="relative">
      <div
        className="relative grid grid-cols-1 lg:grid-cols-2 gap-x-8 w-full p-6 sm:p-8 lg:p-12 pb-6 sm:pb-8 lg:pb-12 border-x overflow-hidden min-h-[260px] sm:min-h-[340px] lg:min-h-[480px] select-none"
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

        {/* 3D Scene - only show on desktop (lg+) */}
        <div className="hidden lg:block absolute inset-0 lg:left-[45%] lg:w-[55%] lg:-right-12">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="relative w-full h-full"
          >
            {/* 3D Scene */}
            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center">
                <Loader2 className="w-8 h-8 text-blue-500 animate-spin" />
              </div>
            }>
              <BuildingBlocks3D />
            </Suspense>
          </motion.div>
        </div>

        {/* BorderBeam for animated border effect - hidden on mobile */}
        <div className="hidden lg:block">
          <BorderBeam />
        </div>
      </div>
    </Section>
  );
}
