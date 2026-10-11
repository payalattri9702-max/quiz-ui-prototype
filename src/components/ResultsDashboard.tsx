"use client";

import { useEffect, useState } from "react";
import {
  CreditCard,
  PiggyBank,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import {
  assessmentQuestions,
  type AssessmentAnswers,
} from "@/src/data/questions";
import { NoiseButton } from "@/src/components/NoiseButton";
import { SparklesCore } from "@/src/components/ui/sparkles";

interface ResultsDashboardProps {
  answers: AssessmentAnswers;
}

interface Insight {
  title: string;
  detail: string;
  icon: LucideIcon;
}

const RING_SIZE = 240;
const RING_STROKE = 14;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

function mockScore(answers: AssessmentAnswers): number {
  const maxPoints = assessmentQuestions.length * 10;
  let earned = 0;

  for (const question of assessmentQuestions) {
    const answer = answers[question.code];

    if (answer === undefined || answer === "") {
      continue;
    }

    if (question.type === "single_choice") {
      const option = question.options.find((item) => item.value === answer);
      earned += option?.points ?? 0;
      continue;
    }

    const amount = typeof answer === "number" ? answer : Number(answer);
    const band = question.options.find((option) => {
      const aboveMin = option.min === undefined || amount >= option.min;
      const belowMax = option.max === undefined || amount <= option.max;
      return aboveMin && belowMax;
    });

    earned += band?.points ?? 0;
  }

  return Math.round((earned / maxPoints) * 1000);
}

function getInsights(answers: AssessmentAnswers): Insight[] {
  const insights: Insight[] = [];

  const emergency = answers.SAVINGS_EMERGENCY_FUND;
  if (
    emergency === undefined ||
    emergency === "none" ||
    emergency === "under_1" ||
    emergency === "1_3"
  ) {
    insights.push({
      title: "Build Emergency Fund",
      detail: "Set aside 3–6 months of expenses in a liquid account.",
      icon: PiggyBank,
    });
  }

  const utilization = Number(answers.CREDIT_UTILIZATION ?? 100);
  if (
    answers.CREDIT_UTILIZATION === undefined ||
    answers.CREDIT_UTILIZATION === "" ||
    utilization > 30
  ) {
    insights.push({
      title: "Lower Credit Utilization",
      detail: "Keep revolving balances below 30% of your available limit.",
      icon: CreditCard,
    });
  }

  if (
    answers.SAVINGS_AUTOMATION !== "auto" ||
    answers.SPENDING_BUDGETING !== "strict"
  ) {
    insights.push({
      title: "Automate Your Savings",
      detail: "Move money on payday before discretionary spending starts.",
      icon: Wallet,
    });
  }

  const fallback: Insight[] = [
    {
      title: "Build Emergency Fund",
      detail: "Set aside 3–6 months of expenses in a liquid account.",
      icon: PiggyBank,
    },
    {
      title: "Lower Credit Utilization",
      detail: "Keep revolving balances below 30% of your available limit.",
      icon: CreditCard,
    },
    {
      title: "Automate Your Savings",
      detail: "Move money on payday before discretionary spending starts.",
      icon: Wallet,
    },
  ];

  for (const item of fallback) {
    if (insights.length >= 3) {
      break;
    }

    if (!insights.some((insight) => insight.title === item.title)) {
      insights.push(item);
    }
  }

  return insights.slice(0, 3);
}

function ProcessingState() {
  return (
    <div className="relative flex min-h-full flex-1 flex-col items-center justify-center overflow-hidden px-6">
      <div className="absolute inset-0">
        <SparklesCore
          id="feditscore-sparkles"
          background="transparent"
          minSize={0.4}
          maxSize={1.4}
          particleDensity={140}
          className="h-full w-full"
          particleColor="#86efac"
          speed={3}
        />
      </div>
      <div className="relative z-10 flex flex-col items-center">
        <div className="h-56 w-56 animate-pulse rounded-full bg-zinc-800/80 ring-1 ring-zinc-700/80" />
        <div className="mt-8 h-8 w-40 animate-pulse rounded-full bg-zinc-800" />
        <div className="mt-3 h-4 w-56 animate-pulse rounded-full bg-zinc-800/80" />
        <p className="mt-8 text-sm tracking-wide text-zinc-400">
          Processing complex financial data…
        </p>
      </div>
    </div>
  );
}

export function ResultsDashboard({ answers, onRetake }: { answers: Record<string, string | number>, onRetake: () => void }) {
  const score = mockScore(answers);
  const insights = getInsights(answers);
  const [isLoading, setIsLoading] = useState(true);
  const [displayedScore, setDisplayedScore] = useState(0);
  const progress = score / 1000;
  const offset = RING_CIRCUMFERENCE * (1 - progress);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (isLoading) {
      return;
    }

    const duration = 1100;
    const startedAt = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const elapsed = Math.min(1, (now - startedAt) / duration);
      const eased = 1 - (1 - elapsed) ** 3;
      setDisplayedScore(Math.round(score * eased));

      if (elapsed < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [isLoading, score]);

  if (isLoading) {
    return <ProcessingState />;
  }

  return (
    <div className="flex min-h-full flex-1 flex-col text-zinc-50">
      <header className="mx-auto flex w-full max-w-4xl items-center justify-between px-6 py-5">
        <p className="text-sm font-semibold tracking-tight">Fedible</p>
        <p className="text-sm text-zinc-400">Assessment complete</p>
      </header>

      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col items-center px-6 pb-12">
        <p className="text-xs font-medium uppercase tracking-widest text-zinc-50">
          Feditscore
        </p>

        <div className="mt-8 rounded-[24px] border border-white/10 bg-neutral-950/70 px-8 py-10 sm:px-12">
          <div className="relative flex items-center justify-center">
            <svg
              width={RING_SIZE}
              height={RING_SIZE}
              viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}
              className="rotate-[-90deg]"
              aria-hidden="true"
            >
              <circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RING_RADIUS}
                fill="none"
                stroke="#27272a"
                strokeWidth={RING_STROKE}
              />
              <circle
                cx={RING_SIZE / 2}
                cy={RING_SIZE / 2}
                r={RING_RADIUS}
                fill="none"
                stroke="#6366f1"
                strokeWidth={RING_STROKE}
                strokeLinecap="round"
                strokeDasharray={RING_CIRCUMFERENCE}
                strokeDashoffset={offset}
                className="transition-[stroke-dashoffset] duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <p className="text-6xl font-semibold tracking-tight tabular-nums sm:text-7xl">
                {displayedScore.toLocaleString("en-US")}
              </p>
              <p className="mt-1 text-sm text-zinc-400">out of 1,000</p>
            </div>
          </div>
        </div>

        <h2 className="mt-12 self-start text-sm font-medium uppercase tracking-[0.16em] text-zinc-500">
          Actionable insights
        </h2>
        <div className="mt-4 grid w-full grid-cols-1 gap-4 md:grid-cols-3">
          {insights.map((insight) => {
            const Icon = insight.icon;

            return (
              <article
                key={insight.title}
                className="rounded-2xl border border-zinc-800 bg-zinc-950/70 p-5 transition-[border-color,box-shadow] duration-300 hover:border-zinc-500 hover:shadow-[0_0_28px_rgba(255,255,255,0.06)]"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-800/80 text-zinc-400">
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 text-base font-semibold">{insight.title}</h3>
                <p className="mt-2 text-sm leading-6 text-zinc-400">
                  {insight.detail}
                </p>
              </article>
            );
          })}
        </div>

        <NoiseButton onClick={onRetake} className="mt-8">
          Retake Assessment
        </NoiseButton>
      </main>
    </div>
  );
}
