"use client";

import { useEffect, useRef } from "react";
import type { Dispatch, SetStateAction } from "react";
import {
  type AssessmentAnswers,
  type PublicQuestion,
} from "@/src/data/questions";
import { NumericInput } from "@/src/components/NumericInput";
import { OptionsGrid } from "@/src/components/OptionsGrid";

interface QuestionCardProps {
  question: PublicQuestion;
  answers: AssessmentAnswers;
  setAnswers: Dispatch<SetStateAction<AssessmentAnswers>>;
  handleNext?: () => void;
}

export function QuestionCard({
  question,
  answers,
  setAnswers,
  handleNext,
}: QuestionCardProps) {
  const advanceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const currentAnswer = answers[question.code];

  useEffect(() => {
    return () => {
      if (advanceTimerRef.current) {
        clearTimeout(advanceTimerRef.current);
      }
    };
  }, []);

  function handleOptionSelect(value: string) {
    setAnswers((previous) => ({
      ...previous,
      [question.code]: value,
    }));

    if (!handleNext) {
      return;
    }

    if (advanceTimerRef.current) {
      clearTimeout(advanceTimerRef.current);
    }

    advanceTimerRef.current = setTimeout(() => {
      advanceTimerRef.current = null;
      handleNext();
    }, 300);
  }

  return (
    <article className="rounded-2xl border border-white/10 bg-neutral-950/70 p-5 backdrop-blur-sm">
      <p className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-500">
        Question {question.id}
      </p>
      <h3 className="mt-2 text-lg font-semibold tracking-tight text-balance text-zinc-50 sm:text-xl">
        {question.prompt}
      </h3>
      <div className="mt-5">
        {question.type === "single_choice" ? (
          <OptionsGrid
            options={question.options}
            selectedValue={
              typeof currentAnswer === "string" ? currentAnswer : undefined
            }
            onSelect={handleOptionSelect}
          />
        ) : (
          <NumericInput
            value={currentAnswer}
            unit={question.unit}
            ariaLabel={question.prompt}
            onChange={(value) =>
              setAnswers((previous) => ({
                ...previous,
                [question.code]: value,
              }))
            }
          />
        )}
      </div>
    </article>
  );
}
