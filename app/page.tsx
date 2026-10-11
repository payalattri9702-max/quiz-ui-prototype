"use client";

import { useEffect, useMemo, useState } from "react";
import { IncompleteAnswersModal } from "@/src/components/IncompleteAnswersModal";
import { NoiseButton } from "@/src/components/NoiseButton";
import { QuestionCard } from "@/src/components/QuestionCard";
import { ResultsDashboard } from "@/src/components/ResultsDashboard";
import { BackgroundBeams } from "@/src/components/ui/background-beams";
import { BackgroundRippleEffect } from "@/src/components/ui/background-ripple-effect";
import { Timeline } from "@/src/components/ui/timeline";
import {
  assessmentQuestions,
  CATEGORY_LABELS,
  type AssessmentAnswers,
  type QuestionCategory,
} from "@/src/data/questions";

type AppView = "home" | "timeline" | "results";

const CATEGORY_ORDER: QuestionCategory[] = [
  "income",
  "spending",
  "savings",
  "debt",
  "credit_history",
];

export default function Home() {
  const [view, setView] = useState<AppView>("home");
  const [answers, setAnswers] = useState<AssessmentAnswers>({});
  const [showIncompleteModal, setShowIncompleteModal] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [view]);

  const answeredCount = Object.keys(answers).length;
  const missedCount = assessmentQuestions.length - answeredCount;

  const timelineData = useMemo(
    () =>
      CATEGORY_ORDER.map((category) => ({
        title: CATEGORY_LABELS[category].toUpperCase(),
        content: (
          <div className="space-y-5">
            {assessmentQuestions
              .filter((question) => question.category === category)
              .map((question) => (
                <div
                  key={question.id}
                  id={`question-${question.id}`}
                  className="pointer-events-auto scroll-mt-28 rounded-2xl transition-colors duration-500"
                >
                  <QuestionCard
                    question={question}
                    answers={answers}
                    setAnswers={setAnswers}
                  />
                </div>
              ))}
          </div>
        ),
      })),
    [answers],
  );

  function handleCalculateScore() {
    if (Object.keys(answers).length < assessmentQuestions.length) {
      setShowIncompleteModal(true);
      return;
    }

    setView("results");
  }

  function handleGoBack() {
    setShowIncompleteModal(false);

    const firstMissing = assessmentQuestions.find((question) => {
      const value = answers[question.code];
      return value === undefined || value === "";
    });

    if (!firstMissing) {
      return;
    }

    window.setTimeout(() => {
      const element = document.getElementById(`question-${firstMissing.id}`);
      if (!element) {
        return;
      }

      const rect = element.getBoundingClientRect();
      const targetY =
        window.scrollY + rect.top - window.innerHeight / 2 + rect.height / 2;
      window.scrollTo({ top: Math.max(0, targetY), behavior: "smooth" });
      element.style.backgroundColor = "rgba(99, 102, 241, 0.16)";
      window.setTimeout(() => {
        element.style.backgroundColor = "transparent";
      }, 1600);
    }, 200);
  }

  function handleCalculateAnyway() {
    setShowIncompleteModal(false);
    setView("results");
  }

  function handleRetake() {
    setAnswers({});
    setView("home");
  }

  return (
    <div className="relative min-h-screen bg-neutral-950 text-zinc-50 overflow-x-hidden">
      {view !== "results" && <BackgroundRippleEffect cellSize={56} />}

      <div className="pointer-events-none relative z-10">
        {view === "home" ? (
          <section className="flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
            <p className="text-sm font-semibold tracking-widest text-zinc-50">
              FEDIBLE
            </p>
            <h1 className="mt-6 max-w-3xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              A clear read on your financial health
            </h1>
            <p className="mt-5 max-w-xl text-base leading-7 text-zinc-400 sm:text-lg">
              Forty questions across income, spending, savings, debt, and
              credit. Scroll through the timeline and get a Feditscore out of
              1,000.
            </p>
            <NoiseButton
              onClick={() => setView("timeline")}
              className="mt-10"
            >
              Start
            </NoiseButton>
          </section>
        ) : null}

        {view === "timeline" ? (
          <div className="pb-24">
            <Timeline
              data={timelineData}
              title="Your financial timeline"
              description="Five categories. Forty questions. Answer what you can, then calculate your Feditscore."
            />
            <div className="mx-auto flex max-w-3xl flex-col items-center px-6 mt-10">
              <p className="text-sm text-zinc-500">
                {answeredCount} / {assessmentQuestions.length} answered
              </p>
              <NoiseButton onClick={handleCalculateScore} className="mt-4">
                Calculate Score
              </NoiseButton>
            </div>
          </div>
        ) : null}

        {view === "results" ? (
          <div className="pointer-events-auto relative min-h-screen">
            <BackgroundBeams />
            <div className="relative z-10">
              <ResultsDashboard answers={answers} onRetake={handleRetake} />
            </div>
          </div>
        ) : null}
      </div>

      {showIncompleteModal ? (
        <div className="pointer-events-auto">
          <IncompleteAnswersModal
            missedCount={missedCount}
            onGoBack={handleGoBack}
            onCalculateAnyway={handleCalculateAnyway}
          />
        </div>
      ) : null}
    </div>
  );
}