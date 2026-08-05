import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export function PageHeader({
  label,
  title,
  description,
  className,
}: {
  label: string;
  title: ReactNode;
  description?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "border-x border-t px-6 sm:px-10 lg:px-16 py-16 sm:py-20 text-center",
        className
      )}
    >
      <p className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground font-medium">
        {label}
      </p>
      <h1 className="mt-4 text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-foreground leading-[1.1]">
        {title}
      </h1>
      {description ? (
        <p className="mt-4 text-[15px] text-muted-foreground max-w-lg mx-auto leading-relaxed">
          {description}
        </p>
      ) : null}
    </div>
  );
}

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <div className="relative mx-auto container max-w-[var(--container-max-width)]">
      {children}
    </div>
  );
}
