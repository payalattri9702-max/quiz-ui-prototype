"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { NoiseBackground } from "@/src/components/ui/noise-background";
import { cn } from "@/src/utils/cn";

const BORDER_GRADIENTS = [
  "rgb(168, 85, 247)",
  "rgb(99, 102, 241)",
  "rgb(59, 130, 246)",
];

interface NoiseButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function NoiseButton({
  children,
  className,
  type = "button",
  ...props
}: NoiseButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "pointer-events-auto relative inline-flex cursor-pointer rounded-full p-[3px]",
        className,
      )}
      {...props}
    >
      <NoiseBackground
        containerClassName="pointer-events-none absolute inset-0 rounded-full bg-transparent p-0 shadow-none dark:bg-transparent dark:shadow-none"
        className="hidden"
        gradientColors={BORDER_GRADIENTS}
        noiseIntensity={0.22}
      />
      <span className="relative z-10 inline-flex w-full items-center justify-center gap-2 rounded-full bg-zinc-950 px-7 py-2.5 text-sm font-medium text-white">
        {children}
        <ArrowRight size={16} aria-hidden />
      </span>
    </button>
  );
}
