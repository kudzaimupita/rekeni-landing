"use client";

import { Section } from "@/components/section";
import { showcaseImages } from "@/lib/showcase-images";
import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Box } from "lucide-react";

export function Showcase() {
  const [isPaused, setIsPaused] = useState(false);

  // Images are already in array format
  const images = showcaseImages;
  // Split images into two rows
  const firstRowImages = images.slice(0, 6);
  const secondRowImages = images.slice(6, 12);

  // Triple the images for smoother infinite loop
  const firstRowDuplicated = [...firstRowImages, ...firstRowImages, ...firstRowImages];
  const secondRowDuplicated = [...secondRowImages, ...secondRowImages, ...secondRowImages];

  return (
    <Section id="showcase" title="Showcase">
      <div className="border-x border-t border-b">
        <div className="relative py-2 sm:py-3 lg:py-4 overflow-hidden">
          {/* Subtitle */}
          {/* <div className="text-center mb-8 sm:mb-10 lg:mb-12 px-4">
            <p className="text-sm sm:text-base text-zinc-500 max-w-2xl mx-auto">
              Discover the endless possibilities of AI-generated designs, from stunning interfaces to creative concepts
            </p>
          </div> */}

          {/* First Row - Left to Right */}
          <div
            className="relative mb-3 sm:mb-4 lg:mb-6"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="flex overflow-hidden">
              <motion.div
                className="flex gap-2 sm:gap-3 lg:gap-4 pr-2 sm:pr-3 lg:pr-4"
                animate={{
                  x: isPaused ? 0 : "-33.33%",
                }}
                transition={{
                  x: {
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop",
                  },
                }}
              >
                {firstRowDuplicated.map((image, index) => (
                  <div
                    key={`row1-${index}`}
                    className="group relative flex-shrink-0 w-[200px] sm:w-[280px] lg:w-[360px] rounded-xl overflow-hidden bg-zinc-900/20 border border-zinc-800/30 hover:border-blue-600/50 transition-all duration-300"
                  >
                    {/* Image Container */}
                    <div className="relative w-full h-[120px] sm:h-[160px] lg:h-[200px] overflow-hidden">
                      <Image
                        src={image.url}
                        alt={image.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 640px) 200px, (max-width: 1024px) 280px, 360px"
                        priority={index < 6}
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>

                    {/* Info Section */}
                    <div className="relative px-3 pt-2 pb-2">
                      <div className="flex items-start gap-2">
                        <div className="mt-0.5 bg-blue-500 rounded p-1">
                          <Box className="w-3 h-3 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xs font-semibold text-zinc-100 group-hover:text-blue-400 transition-colors">
                            {image.name}
                          </h3>
                          <p className="text-[10px] text-zinc-400 mt-0.5">
                            {image.category}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Second Row - Right to Left */}
          <div
            className="relative"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            <div className="flex overflow-hidden">
              <motion.div
                className="flex gap-2 sm:gap-3 lg:gap-4 pr-2 sm:pr-3 lg:pr-4"
                initial={{ x: "-33.33%" }}
                animate={{
                  x: isPaused ? "-33.33%" : "0%",
                }}
                transition={{
                  x: {
                    duration: 40,
                    repeat: Infinity,
                    ease: "linear",
                    repeatType: "loop",
                  },
                }}
              >
                {secondRowDuplicated.map((image, index) => (
                  <div
                    key={`row2-${index}`}
                    className="group relative flex-shrink-0 w-[200px] sm:w-[280px] lg:w-[360px] rounded-xl overflow-hidden bg-zinc-900/20 border border-zinc-800/30 hover:border-blue-600/50 transition-all duration-300"
                  >
                    {/* Image Container */}
                    <div className="relative w-full h-[120px] sm:h-[160px] lg:h-[200px] overflow-hidden">
                      <Image
                        src={image.url}
                        alt={image.name}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                        sizes="(max-width: 640px) 200px, (max-width: 1024px) 280px, 360px"
                        priority={index < 6}
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    </div>

                    {/* Info Section */}
                    <div className="relative px-3 pt-2 pb-2">
                      <div className="flex items-start gap-2">
                        <div className="mt-0.5 bg-blue-500 rounded p-1">
                          <Box className="w-3 h-3 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-xs font-semibold text-zinc-100 group-hover:text-blue-400 transition-colors">
                            {image.name}
                          </h3>
                          <p className="text-[10px] text-zinc-400 mt-0.5">
                            {image.category}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Gradient Overlays for smooth edges - adjusted for border container */}
          <div className="absolute left-0 top-0 bottom-0 w-16 sm:w-24 lg:w-32 bg-gradient-to-r from-background via-background/80 to-transparent pointer-events-none z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-16 sm:w-24 lg:w-32 bg-gradient-to-l from-background via-background/80 to-transparent pointer-events-none z-10" />
        </div>
      </div>
    </Section>
  );
}