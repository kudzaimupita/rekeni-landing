"use client";

import { Icons } from "@/components/icons";
import { MobileDrawer } from "@/components/mobile-drawer";
import { buttonVariants } from "@/components/ui/button";
import { easeInOutCubic } from "@/lib/animation";
import { siteConfig } from "@/lib/config";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useAnimation } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

export function Header() {
  return (
    <header className="sticky top-0 h-[var(--header-height)] z-50 p-0 bg-background/60 backdrop-blur">
      <div className="flex justify-between items-center container mx-auto p-2 px-6">
        <Link
          href="/"
          title="servly-logo"
          className="relative mr-6 flex items-center space-x-2 mt-2"
        >
          <Image
            src="https://studio.servly.app/servly-logo-blue.svg"
            alt="servly logo"
            className="h-7 w-auto"
            width={100}
            height={28}
            onClick={() => window.location.replace("/")}
          />
        </Link>
        <div className="hidden lg:block">
          <Link
            href="/early-access"
            className={cn(
              buttonVariants({ variant: "default" }),
              "h-8 text-white rounded-xl group tracking-tight font-medium hover:bg-zinc-800 transition-colors"
            )}
            style={{ pointerEvents: "auto" }}
          >
            {siteConfig.cta}
          </Link>
        </div>
        <div className="mt-2 cursor-pointer block lg:hidden">
          <MobileDrawer />
        </div>
      </div>
      <hr className="absolute w-full bottom-0" />
    </header>
  );
}
