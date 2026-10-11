"use client";

import type { MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import type { QuestionOption } from "@/src/data/questions";
import { cn } from "@/src/utils/cn";

interface OptionsGridProps {
  options: QuestionOption[];
  selectedValue?: string;
  onSelect: (value: string) => void;
}

export function OptionsGrid({
  options,
  selectedValue,
  onSelect,
}: OptionsGridProps) {
  return (
    <div className="grid grid-cols-2 py-2">
      {options.map((option) => (
        <OptionCard
          key={option.value}
          option={option}
          selected={option.value === selectedValue}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}

function OptionCard({
  option,
  selected,
  onSelect,
}: {
  option: QuestionOption;
  selected: boolean;
  onSelect: (value: string) => void;
}) {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const maskImage = useMotionTemplate`radial-gradient(160px circle at ${mouseX}px ${mouseY}px, black, transparent)`;

  function handleMouseMove(event: MouseEvent<HTMLButtonElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    mouseX.set(event.clientX - bounds.left);
    mouseY.set(event.clientY - bounds.top);
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={() => onSelect(option.value)}
      onMouseMove={handleMouseMove}
      className="group relative block h-full w-full p-2 text-left"
    >
      <div
        className={cn(
          "relative z-20 h-full min-h-20 overflow-hidden rounded-2xl border bg-zinc-950 p-4 text-sm leading-6 text-zinc-200 transition-colors duration-300",
          selected
            ? "border-indigo-500 bg-indigo-500/10 shadow-[0_0_22px_rgba(99,102,241,0.35)]"
            : "border-white/10",
        )}
      >
        <motion.div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.32) 0%, rgba(168,85,247,0.12) 40%, transparent 70%)",
            maskImage,
            WebkitMaskImage: maskImage,
          }}
        />
        <span className="relative z-10">{option.label}</span>
      </div>
    </button>
  );
}
