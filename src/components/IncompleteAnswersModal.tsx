"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import { NoiseButton } from "@/src/components/NoiseButton";

interface IncompleteAnswersModalProps {
  missedCount: number;
  onGoBack: () => void;
  onCalculateAnyway: () => void;
}

export function IncompleteAnswersModal({
  missedCount,
  onGoBack,
  onCalculateAnyway,
}: IncompleteAnswersModalProps) {
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onGoBack();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [onGoBack]);

  if (typeof document === "undefined") {
    return null;
  }

  return createPortal(
    <div className="fixed inset-0 z-[90] flex items-center justify-center px-6">
      <button
        type="button"
        aria-label="Close dialog"
        className="absolute inset-0 bg-black/65 backdrop-blur-sm"
        onClick={onGoBack}
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="incomplete-title"
        aria-describedby="incomplete-copy"
        className="relative w-full max-w-md rounded-3xl border border-white/10 bg-neutral-950/65 p-8 shadow-[0_24px_80px_rgba(0,0,0,0.45)] backdrop-blur-xl"
      >
        <h2
          id="incomplete-title"
          className="text-2xl font-semibold tracking-tight text-zinc-50"
        >
          Wait, you missed {missedCount} questions!
        </h2>
        <p
          id="incomplete-copy"
          className="mt-3 text-sm leading-6 text-zinc-400"
        >
          We can calculate a partial score, but answering all questions gives
          you the most accurate Feditscore.
        </p>
        <div className="mt-8 flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
          <button
            type="button"
            onClick={onCalculateAnyway}
            className="w-full bg-transparent px-3 py-2.5 text-center text-sm font-medium text-zinc-400 transition-colors hover:text-zinc-100 sm:w-auto"
          >
            Calculate Anyway
          </button>
          <NoiseButton onClick={onGoBack} className="w-full sm:w-auto">
            Go Back
          </NoiseButton>
        </div>
      </div>
    </div>,
    document.body,
  );
}
