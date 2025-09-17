"use client";

import { AuroraText } from "@/components/aurora-text";
import { Icons } from "@/components/icons";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { GiMineExplosion } from "react-icons/gi";
import { TbCubePlus } from "react-icons/tb";
import { RxArrowRight } from "react-icons/rx";
import IntroucingServly from "@/assets/img/introducing.png";
import { BorderBeam } from "../magic-ui/border-beam";
import { HandIcon, Zap, Play, X } from "lucide-react";
import { showcaseImages } from "@/lib/showcase-images";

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
    <div className="flex w-full max-w-3xl flex-col overflow-hidden items-center lg:items-start">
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
        className="hidden sm:block text-center lg:text-left max-w-xl leading-5 text-lg sm:text-lg md:text-xl lg:text-base text-zinc-500 mt-6 sm:mt-8 lg:mt-6 w-full"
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

const HeroImage = ({ onPlayClick }: { onPlayClick: () => void }) => {
  return (
    <div className="w-full flex justify-center lg:justify-start mb-6 sm:mb-8 lg:mb-6">
      <div className="relative mt-6 sm:mt-8 lg:hidden rounded-xl group cursor-pointer" onClick={onPlayClick}>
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
        {/* BorderBeam for image only on desktop - hidden on mobile/tablet */}
        <div className="hidden lg:block">
          <BorderBeam
            size={60}
            duration={8}
            colorFrom="#ffaa40"
            colorTo="#9c40ff"
            borderWidth={2}
          />
        </div>
      </div>
    </div>
  );
};

export function Hero() {
  const [showVideoModal, setShowVideoModal] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [imageIndices, setImageIndices] = useState({
    slot1: 0,
    slot2: 1,
    slot3: 2,
    slot4: 3,
    slot5: 4,
    slot6: 5,
    slot7: 6,
  });
  const [gridLayout, setGridLayout] = useState(0);

  // Extract video ID from YouTube URL
  const videoId = "rasCV6WnyBg";

  // Image array for carousel
  const images = showcaseImages;

  // Handle YouTube iframe API
  const handleVideoStateChange = (event: any) => {
    // 1 = playing, 2 = paused
    if (event.data === 1) {
      setIsVideoPlaying(true);
    } else if (event.data === 2) {
      setIsVideoPlaying(false);
    }
  };

  useEffect(() => {
    // Load YouTube IFrame API
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

    // Initialize player when API is ready
    (window as any).onYouTubeIframeAPIReady = () => {
      const player = new (window as any).YT.Player('hero-video', {
        events: {
          'onStateChange': handleVideoStateChange
        }
      });
    };

    return () => {
      // Cleanup
      delete (window as any).onYouTubeIframeAPIReady;
    };
  }, []);

  // Carousel effect for images and grid layout changes
  useEffect(() => {
    const intervals = [
      setInterval(() => {
        setImageIndices(prev => ({
          ...prev,
          slot1: (prev.slot1 + 1) % images.length
        }));
        setGridLayout(prev => (prev + 1) % 3); // Cycle through 3 different layouts
      }, 4000),
      setInterval(() => {
        setImageIndices(prev => ({
          ...prev,
          slot2: (prev.slot2 + 1) % images.length
        }));
      }, 4500),
      setInterval(() => {
        setImageIndices(prev => ({
          ...prev,
          slot3: (prev.slot3 + 1) % images.length
        }));
      }, 5000),
      setInterval(() => {
        setImageIndices(prev => ({
          ...prev,
          slot4: (prev.slot4 + 1) % images.length
        }));
      }, 5500),
      setInterval(() => {
        setImageIndices(prev => ({
          ...prev,
          slot5: (prev.slot5 + 1) % images.length
        }));
      }, 6000),
      setInterval(() => {
        setImageIndices(prev => ({
          ...prev,
          slot6: (prev.slot6 + 1) % images.length
        }));
      }, 4200),
      setInterval(() => {
        setImageIndices(prev => ({
          ...prev,
          slot7: (prev.slot7 + 1) % images.length
        }));
      }, 5300),
    ];

    return () => {
      intervals.forEach(clearInterval);
    };
  }, [images.length]);

  return (
    <Section id="hero" className="relative">
      <div
        className="relative grid grid-cols-1 lg:grid-cols-2 gap-x-8 w-full p-6 sm:p-8 lg:p-12 pb-6 sm:pb-8 lg:pb-12 border-x overflow-hidden min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] select-none"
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
        {/* Bento Grid - only show on desktop (lg+) */}
        <div className="hidden lg:block absolute inset-0 lg:left-1/2 lg:w-1/2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5 }}
            className="relative w-full h-full p-4"
          >
            <div className="relative w-full h-full grid grid-cols-6 grid-rows-5 gap-2 transition-all duration-500 overflow-hidden border border-zinc-800/30 rounded-lg bg-zinc-950/50">
              {/* Top gradient fade - inside the bordered container */}
              <div className="absolute top-0 left-0 right-0 h-24 bg-gradient-to-b from-zinc-950 via-zinc-950/80 to-transparent z-20 pointer-events-none rounded-t-lg" />

              {/* Bottom gradient fade - inside the bordered container */}
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-zinc-950 via-zinc-950/80 to-transparent z-20 pointer-events-none rounded-b-lg" />

              {/* Top row - varied landscape images with interesting layout */}
              <div className={`${gridLayout === 0 ? 'col-span-3' : gridLayout === 1 ? 'col-span-2' : 'col-span-4'} row-span-1 relative overflow-hidden rounded-xl border border-zinc-800/50 bg-zinc-900/20 transition-all duration-700`}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`slot1-${imageIndices.slot1}`}
                    initial={{ opacity: 0, y: -100 }}
                    animate={{ opacity: 0.7, y: 0 }}
                    exit={{ opacity: 0, y: 100 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="absolute inset-0 group"
                    style={{
                      background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)',
                      transform: 'perspective(1000px) rotateY(-5deg)'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent to-zinc-900/50 z-10" />
                    <Image
                      src={images[imageIndices.slot1].url}
                      alt="Showcase 1"
                      width={450}
                      height={180}
                      className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className={`${gridLayout === 0 ? 'col-span-2' : gridLayout === 1 ? 'col-span-3' : 'col-span-1'} row-span-1 relative overflow-hidden rounded-lg border border-zinc-800/50 bg-zinc-900/20 transition-all duration-700`}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`slot2-${imageIndices.slot2}`}
                    initial={{ opacity: 0, y: -100 }}
                    animate={{ opacity: 0.6, y: 0 }}
                    exit={{ opacity: 0, y: 100 }}
                    transition={{ duration: 0.7, type: "spring" }}
                    className="absolute inset-0 group"
                    style={{
                      background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)'
                    }}
                  >
                    <Image
                      src={images[imageIndices.slot2].url}
                      alt="Showcase 2"
                      width={300}
                      height={180}
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      unoptimized
                    />
                    <div className="absolute bottom-0 left-0 right-0 h-1/3 bg-gradient-to-t from-zinc-900/80 to-transparent" />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className={`${gridLayout === 0 ? 'col-span-1' : gridLayout === 1 ? 'col-span-1' : 'col-span-1'} row-span-1 relative overflow-hidden rounded-lg border border-zinc-800/50 bg-zinc-900/20 transition-all duration-700`}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`slot3-${imageIndices.slot3}`}
                    initial={{ opacity: 0, y: -100 }}
                    animate={{ opacity: 0.5, y: 0 }}
                    exit={{ opacity: 0, y: 100 }}
                    transition={{ duration: 0.6, type: "spring" }}
                    className="absolute inset-0 group"
                    style={{
                      background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)'
                    }}
                  >
                    <Image
                      src={images[imageIndices.slot3].url}
                      alt="Showcase 5"
                      width={150}
                      height={180}
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                      unoptimized
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* CENTER - Main Video with dynamic shadow */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.25, duration: 0.7, type: "spring", stiffness: 100 }}
                className="col-span-6 row-span-3 rounded-2xl overflow-hidden relative z-30 transition-all duration-700 border border-zinc-700/50 bg-zinc-950/30"
                style={{
                  boxShadow: isVideoPlaying
                    ? '0 0 15px 1px rgba(59, 130, 246, 0.3), 0 10px 20px -5px rgba(0, 0, 0, 0.3)'
                    : '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  border: isVideoPlaying ? '1px solid rgba(59, 130, 246, 0.3)' : '1px solid rgba(255, 255, 255, 0.05)',
                  transition: 'all 0.5s ease'
                }}
              >
                {/* Animated gradient overlay - only visible when playing */}
                <div className={`absolute inset-0 bg-gradient-to-r from-blue-600/20 to-blue-500/20 pointer-events-none transition-opacity duration-700 ${isVideoPlaying ? 'opacity-100 animate-pulse' : 'opacity-0'}`} />

                <iframe
                  id="hero-video"
                  width="100%"
                  height="100%"
                  src={`https://www.youtube.com/embed/${videoId}?enablejsapi=1&rel=0&modestbranding=1&autohide=1&showinfo=0`}
                  title="Servly Demo Video"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full relative z-10"
                />
              </motion.div>

              {/* Bottom row - asymmetric landscape images */}
              <div className={`${gridLayout === 0 ? 'col-span-1' : gridLayout === 1 ? 'col-span-2' : 'col-span-1'} row-span-1 relative overflow-hidden rounded-lg border border-zinc-800/50 bg-zinc-900/20 transition-all duration-700`}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`slot4-${imageIndices.slot4}`}
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 0.6, y: 0 }}
                    exit={{ opacity: 0, y: -100 }}
                    transition={{ duration: 0.7, type: "spring" }}
                    className="absolute inset-0 group"
                    style={{
                      background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)'
                    }}
                  >
                    <Image
                      src={images[imageIndices.slot4].url}
                      alt="Showcase 6"
                      width={150}
                      height={150}
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                      unoptimized
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className={`${gridLayout === 0 ? 'col-span-2' : gridLayout === 1 ? 'col-span-1' : 'col-span-3'} row-span-1 relative overflow-hidden rounded-xl border border-zinc-800/50 bg-zinc-900/20 transition-all duration-700`}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`slot5-${imageIndices.slot5}`}
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 0.7, y: 0 }}
                    exit={{ opacity: 0, y: -100 }}
                    transition={{ duration: 0.8, type: "spring" }}
                    className="absolute inset-0 group"
                    style={{
                      background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)',
                      transform: 'perspective(1000px) rotateY(3deg)'
                    }}
                  >
                    <Image
                      src={images[imageIndices.slot5].url}
                      alt="Showcase 3"
                      width={300}
                      height={150}
                      className="w-full h-full object-cover opacity-75 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-zinc-900/40" />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className={`${gridLayout === 0 ? 'col-span-3' : gridLayout === 1 ? 'col-span-3' : 'col-span-2'} row-span-1 relative overflow-hidden rounded-xl border border-zinc-800/50 bg-zinc-900/20 transition-all duration-700`}>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`slot6-${imageIndices.slot6}`}
                    initial={{ opacity: 0, y: 100 }}
                    animate={{ opacity: 0.65, y: 0 }}
                    exit={{ opacity: 0, y: -100 }}
                    transition={{ duration: 0.75, type: "spring" }}
                    className="absolute inset-0 group"
                    style={{
                      background: 'linear-gradient(135deg, #1a1a1a 0%, #2a2a2a 100%)'
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-l from-zinc-900/50 to-transparent z-10" />
                    <Image
                      src={images[imageIndices.slot6].url}
                      alt="Showcase 4"
                      width={450}
                      height={150}
                      className="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                      unoptimized
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>

        {/* BorderBeam for animated border effect - hidden on mobile */}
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
