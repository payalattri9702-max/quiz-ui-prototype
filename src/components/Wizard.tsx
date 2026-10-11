"use client";

import { useEffect, useState } from "react";
import { QuestionCard } from "@/src/components/QuestionCard";
import { ResultsDashboard } from "@/src/components/ResultsDashboard";
import { AuroraBackground } from "@/src/components/ui/aurora-background";
import { preloadSparkles } from "@/src/components/ui/sparkles";
import {
  assessmentQuestions,
  type AssessmentAnswers,
} from "@/src/data/questions";

export function Wizard() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<AssessmentAnswers>({});
  const totalQuestions = assessmentQuestions.length;

  useEffect(() => {
    preloadSparkles();
  }, []);

  function handleNext() {
    setCurrentIndex((index) => Math.min(totalQuestions, index + 1));
  }

  function handleBack() {
    setCurrentIndex((index) => Math.max(0, index - 1));
  }

  function handleRetake() {
    setAnswers({});
    setCurrentIndex(0);
  }

  if (currentIndex === assessmentQuestions.length) {
    return (
      <AuroraBackground className="justify-start bg-zinc-950 text-zinc-50 dark:bg-zinc-950">
        <ResultsDashboard answers={answers} onRetake={handleRetake} />
      </AuroraBackground>
    );
  }

  const question = assessmentQuestions[currentIndex];
  const progress = ((currentIndex + 1) / totalQuestions) * 100;
  const isFirst = currentIndex === 0;

  return (
    <AuroraBackground className="justify-start bg-zinc-950 text-zinc-50 dark:bg-zinc-950">
      <header className="border-b border-zinc-800/80 bg-zinc-950/40 backdrop-blur">
        <div className="mx-auto flex w-full max-w-3xl items-center justify-between px-6 py-4">
          <p className="text-sm font-semibold tracking-tight">Fedible</p>
          <p className="text-sm text-zinc-400">
            {currentIndex + 1} / {totalQuestions}
          </p>
        </div>
        <div
          className="h-1 w-full bg-zinc-800"
          role="progressbar"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
          aria-label="Assessment progress"
        >
          <div
            className="h-full bg-emerald-500 transition-[width] duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-6 py-10">
        <QuestionCard
          key={question.id}
          question={question}
          answers={answers}
          setAnswers={setAnswers}
          handleNext={handleNext}
        />

        <div className="mt-10 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={handleBack}
            disabled={isFirst}
            className="rounded-full border border-zinc-700 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-colors hover:bg-zinc-900 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Back
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-emerald-500"
          >
            Next
          </button>
        </div>
      </main>
    </AuroraBackground>
  );
}
