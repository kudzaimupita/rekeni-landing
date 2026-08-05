"use client";

import { cn } from "@/lib/utils";
import { useId } from "react";

/** Emerald R mark. */
export function RekeniMark({
  size = 28,
  className,
}: {
  size?: number;
  className?: string;
}) {
  const gid = useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden
    >
      <rect x="2" y="2" width="28" height="28" rx="9" fill={`url(#${gid})`} />
      <path
        d="M10 9.5h6.35c2.85 0 4.65 1.55 4.65 3.9 0 1.72-.95 2.98-2.45 3.52L21.5 22.5h-3.25l-2.6-5.4H13.15V22.5H10V9.5Zm3.15 5.6h2.95c1.3 0 2.05-.68 2.05-1.72s-.75-1.72-2.05-1.72h-2.95v3.44Z"
        fill="white"
        fillOpacity="0.95"
      />
      <defs>
        <linearGradient id={gid} x1="4" y1="3" x2="28" y2="29">
          <stop offset="0%" stopColor="#34d399" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
      </defs>
    </svg>
  );
}

/** Logo lockup: mark + Dune Rise wordmark with green accent on E. */
export function RekeniWordmark({
  className,
  markSize = 28,
  showMark = false,
  accentClassName = "text-emerald-500",
  textClassName,
}: {
  className?: string;
  accentClassName?: string;
  textClassName?: string;
  uppercase?: boolean;
  markSize?: number;
  showMark?: boolean;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 select-none",
        className
      )}
    >
      {showMark ? <RekeniMark size={markSize} className="shrink-0" /> : null}
      <span
        className={cn(
          "font-['Dune_Rise'] text-[0.95rem] tracking-[0.22em] text-foreground leading-none pt-[1px]",
          textClassName
        )}
      >
        R<span className={accentClassName}>E</span>KENI
      </span>
    </span>
  );
}
