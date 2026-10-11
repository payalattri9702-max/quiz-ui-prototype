export type QuestionCategory =
  | "income"
  | "spending"
  | "savings"
  | "debt"
  | "credit_history";

export type QuestionType = "single_choice" | "numeric";

export type NumericUnit = "inr" | "percent";

export interface QuestionOption {
  value: string;
  label: string;
  points: number;
  min?: number;
  max?: number;
}

export interface PublicQuestion {
  id: number;
  code: string;
  category: QuestionCategory;
  type: QuestionType;
  prompt: string;
  options: QuestionOption[];
  unit?: NumericUnit;
}

export type AssessmentAnswers = Record<string, string | number>;

export const CATEGORY_LABELS: Record<QuestionCategory, string> = {
  income: "Income",
  spending: "Spending",
  savings: "Savings",
  debt: "Debt",
  credit_history: "Credit History",
};

export const assessmentQuestions: PublicQuestion[] = [
  {
    id: 1,
    code: "INCOME_SOURCE",
    category: "income",
    type: "single_choice",
    prompt: "What is your main source of income?",
    options: [
      { value: "permanent_salary", label: "Permanent salary", points: 10 },
      { value: "contract_or_business", label: "Contract or steady business", points: 7 },
      { value: "irregular", label: "Irregular income", points: 3 },
      { value: "none", label: "No regular income", points: 0 },
    ],
  },
  {
    id: 2,
    code: "INCOME_TAKE_HOME",
    category: "income",
    type: "numeric",
    prompt: "What is your average monthly take-home income, in INR?",
    unit: "inr",
    options: [
      { value: "under_80000", label: "Under Rs. 80,000", points: 1, min: 0, max: 79999 },
      { value: "80000_199999", label: "Rs. 80,000 – Rs. 199,999", points: 3, min: 80000, max: 199999 },
      { value: "200000_499999", label: "Rs. 200,000 – Rs. 499,999", points: 6, min: 200000, max: 499999 },
      { value: "500000_999999", label: "Rs. 500,000 – Rs. 999,999", points: 8, min: 500000, max: 999999 },
      { value: "1000000_plus", label: "Rs. 1,000,000 or more", points: 10, min: 1000000 },
    ],
  },
  {
    id: 3,
    code: "INCOME_FREQUENCY",
    category: "income",
    type: "single_choice",
    prompt: "How often do you receive income?",
    options: [
      { value: "monthly", label: "Monthly", points: 10 },
      { value: "biweekly", label: "Bi-weekly", points: 8 },
      { value: "weekly", label: "Weekly", points: 5 },
      { value: "daily_or_irregular", label: "Daily or irregular", points: 2 },
    ],
  },
  {
    id: 4,
    code: "INCOME_DIVERSIFICATION",
    category: "income",
    type: "single_choice",
    prompt: "How diversified are your income streams?",
    options: [
      { value: "single", label: "Single source of income", points: 4 },
      { value: "main_plus_side", label: "One main source plus side hustle", points: 6 },
      { value: "multiple_balanced", label: "Multiple balanced streams", points: 8 },
      { value: "passive_covers_needs", label: "Passive income covers basic needs", points: 10 },
    ],
  },
  {
    id: 5,
    code: "INCOME_INDUSTRY_STABILITY",
    category: "income",
    type: "single_choice",
    prompt: "How stable is the industry you earn from?",
    options: [
      { value: "highly_stable", label: "Highly stable (e.g., government, healthcare)", points: 10 },
      { value: "moderately_stable", label: "Moderately stable", points: 6 },
      { value: "volatile", label: "Volatile (e.g., gig economy, seasonal)", points: 2 },
    ],
  },
  {
    id: 6,
    code: "INCOME_TRAJECTORY",
    category: "income",
    type: "single_choice",
    prompt: "What do you expect your income trajectory to look like over the next year?",
    options: [
      { value: "increase", label: "Expecting a significant increase", points: 10 },
      { value: "stable", label: "Expecting it to remain stable", points: 7 },
      { value: "decrease", label: "Expecting a decrease", points: 1 },
      { value: "uncertain", label: "Uncertain", points: 3 },
    ],
  },
  {
    id: 7,
    code: "INCOME_DEPENDENTS",
    category: "income",
    type: "single_choice",
    prompt: "How many people financially depend on you?",
    options: [
      { value: "0", label: "0", points: 10 },
      { value: "1_2", label: "1–2", points: 7 },
      { value: "3_4", label: "3–4", points: 4 },
      { value: "5_plus", label: "5 or more", points: 1 },
    ],
  },
  {
    id: 8,
    code: "INCOME_HOUSEHOLD_CONTRIBUTION",
    category: "income",
    type: "single_choice",
    prompt: "How much of the household income do you contribute?",
    options: [
      { value: "sole", label: "I am the sole earner", points: 4 },
      { value: "majority", label: "I contribute the majority", points: 6 },
      { value: "equal", label: "We contribute equally", points: 10 },
      { value: "minority", label: "I contribute a minority", points: 7 },
    ],
  },
  {
    id: 9,
    code: "SPENDING_BUDGETING",
    category: "spending",
    type: "single_choice",
    prompt: "Do you keep a budget?",
    options: [
      { value: "strict", label: "Yes, strictly tracked", points: 10 },
      { value: "rough", label: "Roughly, without tracking", points: 5 },
      { value: "none", label: "I don't budget", points: 1 },
    ],
  },
  {
    id: 10,
    code: "SPENDING_EXPENSE_RATIO",
    category: "spending",
    type: "numeric",
    prompt:
      "What percentage of your monthly income do you spend on living costs and discretionary purchases?",
    unit: "percent",
    options: [
      { value: "under_50", label: "Under 50%", points: 10, min: 0, max: 50 },
      { value: "51_70", label: "51–70%", points: 7, min: 51, max: 70 },
      { value: "71_85", label: "71–85%", points: 4, min: 71, max: 85 },
      { value: "86_100", label: "86–100%", points: 1, min: 86, max: 100 },
      { value: "over_100", label: "Over 100%", points: 0, min: 101 },
    ],
  },
  {
    id: 11,
    code: "SPENDING_HOUSING_BURDEN",
    category: "spending",
    type: "single_choice",
    prompt: "What share of your income goes to housing?",
    options: [
      { value: "under_30", label: "Under 30% of income", points: 10 },
      { value: "30_50", label: "30–50% of income", points: 6 },
      { value: "over_50", label: "Over 50% of income", points: 2 },
      { value: "none", label: "I do not pay for housing", points: 8 },
    ],
  },
  {
    id: 12,
    code: "SPENDING_DISCRETIONARY_TRACKING",
    category: "spending",
    type: "single_choice",
    prompt: "How well do you track spending on wants?",
    options: [
      { value: "exact", label: 'I know exactly what I spend on "wants"', points: 10 },
      { value: "general", label: "I have a general idea", points: 6 },
      { value: "overspend", label: "I frequently overspend my target", points: 2 },
      { value: "no_idea", label: "I have no idea", points: 1 },
    ],
  },
  {
    id: 13,
    code: "SPENDING_SUBSCRIPTIONS",
    category: "spending",
    type: "single_choice",
    prompt: "How do you manage subscriptions?",
    options: [
      { value: "monthly_review", label: "I review and cancel unused subs monthly", points: 10 },
      { value: "occasional", label: "I check them occasionally", points: 5 },
      { value: "unused", label: "I pay for things I haven't used in months", points: 1 },
    ],
  },
  {
    id: 14,
    code: "SPENDING_LARGE_PURCHASES",
    category: "spending",
    type: "single_choice",
    prompt: "How do you typically pay for large purchases?",
    options: [
      { value: "save_up", label: "I save up over months", points: 10 },
      { value: "next_paycheck", label: "I wait until my next paycheck", points: 6 },
      { value: "credit_over_time", label: "I use a credit card and pay it off over time", points: 3 },
      { value: "bnpl", label: "I use Buy-Now-Pay-Later (BNPL)", points: 1 },
    ],
  },
  {
    id: 15,
    code: "SPENDING_IMPULSE",
    category: "spending",
    type: "single_choice",
    prompt: "How often do you make impulse purchases?",
    options: [
      { value: "rarely", label: "Rarely or never", points: 10 },
      { value: "monthly", label: "Once or twice a month", points: 6 },
      { value: "weekly", label: "Weekly", points: 3 },
      { value: "multiple_weekly", label: "Multiple times a week", points: 0 },
    ],
  },
  {
    id: 16,
    code: "SPENDING_STRESS_TRIGGER",
    category: "spending",
    type: "single_choice",
    prompt: "Thinking about upcoming bills makes me:",
    options: [
      { value: "calm", label: "Completely calm", points: 10 },
      { value: "slightly_anxious", label: "Slightly anxious", points: 6 },
      { value: "very_stressed", label: "Very stressed", points: 2 },
      { value: "panicked", label: "Panicked", points: 0 },
    ],
  },
  {
    id: 17,
    code: "SAVINGS_EMERGENCY_FUND",
    category: "savings",
    type: "single_choice",
    prompt: "How many months of expenses does your emergency fund cover?",
    options: [
      { value: "6_plus", label: "6 months or more", points: 10 },
      { value: "3_6", label: "3 to 6 months", points: 8 },
      { value: "1_3", label: "1 to 3 months", points: 5 },
      { value: "under_1", label: "Less than 1 month", points: 2 },
      { value: "none", label: "No savings", points: 0 },
    ],
  },
  {
    id: 18,
    code: "SAVINGS_RATE",
    category: "savings",
    type: "numeric",
    prompt: "What percentage of your monthly income do you actively save or invest?",
    unit: "percent",
    options: [
      { value: "0", label: "0%", points: 0, min: 0, max: 0 },
      { value: "1_4", label: "1–4%", points: 2, min: 1, max: 4 },
      { value: "5_9", label: "5–9%", points: 4, min: 5, max: 9 },
      { value: "10_19", label: "10–19%", points: 7, min: 10, max: 19 },
      { value: "20_plus", label: "20% or more", points: 10, min: 20 },
    ],
  },
  {
    id: 19,
    code: "SAVINGS_AUTOMATION",
    category: "savings",
    type: "single_choice",
    prompt: "Do you automate your savings?",
    options: [
      { value: "auto", label: "Yes, a portion is automatically deducted on payday", points: 10 },
      { value: "manual", label: "Sometimes, I transfer manually", points: 5 },
      { value: "leftovers", label: "No, I only save whatever is left at the end of the month", points: 1 },
    ],
  },
  {
    id: 20,
    code: "SAVINGS_PORTFOLIO",
    category: "savings",
    type: "single_choice",
    prompt: "How would you describe your investment portfolio?",
    options: [
      { value: "diversified", label: "Diversified (stocks, bonds, real estate)", points: 10 },
      { value: "low_risk", label: "Low-risk only (savings accounts, FDs)", points: 7 },
      { value: "high_risk", label: "High-risk only (crypto)", points: 3 },
      { value: "none", label: "No investments", points: 0 },
    ],
  },
  {
    id: 21,
    code: "SAVINGS_RETIREMENT",
    category: "savings",
    type: "single_choice",
    prompt: "How actively are you planning for retirement?",
    options: [
      { value: "aggressive", label: "Aggressively contributing", points: 10 },
      { value: "minimum", label: "Contributing the minimum", points: 6 },
      { value: "planning", label: "Planning to start soon", points: 3 },
      { value: "none", label: "Haven't thought about it", points: 0 },
    ],
  },
  {
    id: 22,
    code: "SAVINGS_LIQUIDITY",
    category: "savings",
    type: "single_choice",
    prompt: "How quickly can you access cash in an emergency?",
    options: [
      { value: "instant", label: "I can access cash for emergencies instantly", points: 10 },
      { value: "few_days", label: "It would take a few days", points: 7 },
      { value: "locked", label: "My money is locked up", points: 3 },
      { value: "none", label: "I have no cash reserves", points: 0 },
    ],
  },
  {
    id: 23,
    code: "SAVINGS_GOAL_BASED",
    category: "savings",
    type: "single_choice",
    prompt: "Do you save toward specific goals?",
    options: [
      { value: "specific", label: "I have specific funds (e.g., car, house, travel)", points: 10 },
      { value: "pooled", label: "I just pool all my savings together", points: 5 },
      { value: "none", label: "I don't save for goals", points: 0 },
    ],
  },
  {
    id: 24,
    code: "SAVINGS_SAFETY_NET",
    category: "savings",
    type: "single_choice",
    prompt: "If you needed urgent cash, what would you rely on first?",
    options: [
      { value: "own_savings", label: "My own savings", points: 10 },
      { value: "family_friends", label: "Family or friends", points: 5 },
      { value: "bank_loan", label: "A bank loan", points: 3 },
      { value: "loan_sharks", label: "High-interest loan sharks", points: 0 },
    ],
  },
  {
    id: 25,
    code: "DEBT_TO_INCOME",
    category: "debt",
    type: "numeric",
    prompt: "What percentage of your monthly income goes to loan and credit repayments?",
    unit: "percent",
    options: [
      { value: "0_20", label: "0–20%", points: 10, min: 0, max: 20 },
      { value: "21_36", label: "21–36%", points: 7, min: 21, max: 36 },
      { value: "37_50", label: "37–50%", points: 3, min: 37, max: 50 },
      { value: "over_50", label: "Over 50%", points: 0, min: 51 },
    ],
  },
  {
    id: 26,
    code: "DEBT_HIGH_INTEREST_BALANCE",
    category: "debt",
    type: "numeric",
    prompt: "What is your total outstanding balance on credit cards and personal loans?",
    unit: "inr",
    options: [
      { value: "0", label: "Rs. 0", points: 10, min: 0, max: 0 },
      { value: "1_100000", label: "Rs. 1 – Rs. 100,000", points: 7, min: 1, max: 100000 },
      { value: "100001_500000", label: "Rs. 100,001 – Rs. 500,000", points: 4, min: 100001, max: 500000 },
      { value: "500001_2000000", label: "Rs. 500,001 – Rs. 2,000,000", points: 2, min: 500001, max: 2000000 },
      { value: "over_2000000", label: "Over Rs. 2,000,000", points: 0, min: 2000001 },
    ],
  },
  {
    id: 27,
    code: "DEBT_PAYMENT_STRATEGY",
    category: "debt",
    type: "single_choice",
    prompt: "How do you typically pay your credit or loan bills?",
    options: [
      { value: "full_balance", label: "Always pay the full statement balance", points: 10 },
      { value: "more_than_min", label: "Pay more than the minimum", points: 6 },
      { value: "minimum", label: "Pay exactly the minimum", points: 3 },
      { value: "miss_minimum", label: "Sometimes miss the minimum", points: 0 },
    ],
  },
  {
    id: 28,
    code: "DEBT_TYPES",
    category: "debt",
    type: "single_choice",
    prompt: "Which type of debt do you primarily hold?",
    options: [
      { value: "mortgage", label: "Only a mortgage", points: 10 },
      { value: "auto_or_student", label: "Auto or student loans", points: 7 },
      { value: "credit_cards", label: "Credit cards", points: 3 },
      { value: "payday", label: "Mobile app loans or payday loans", points: 0 },
    ],
  },
  {
    id: 29,
    code: "DEBT_BNPL",
    category: "debt",
    type: "single_choice",
    prompt: "How often do you use Buy-Now-Pay-Later?",
    options: [
      { value: "never", label: "Never", points: 10 },
      { value: "rarely", label: "Rarely", points: 7 },
      { value: "1_2_active", label: "I have 1–2 active plans", points: 3 },
      { value: "rely", label: "I rely on it for most purchases", points: 0 },
    ],
  },
  {
    id: 30,
    code: "DEBT_STRESS",
    category: "debt",
    type: "single_choice",
    prompt: "How would you describe your current debt stress level?",
    options: [
      { value: "under_control", label: "Fully under control", points: 10 },
      { value: "manageable", label: "Manageable but tight", points: 6 },
      { value: "struggling", label: "Struggling to keep up", points: 2 },
      { value: "overwhelmed", label: "Overwhelmed and falling behind", points: 0 },
    ],
  },
  {
    id: 31,
    code: "DEBT_PERSONAL_LOAN_FREQUENCY",
    category: "debt",
    type: "single_choice",
    prompt: "How often do you take personal loans?",
    options: [
      { value: "rarely", label: "Haven't taken one in years", points: 10 },
      { value: "occasional", label: "Take one occasionally for emergencies", points: 6 },
      { value: "yearly", label: "Take one yearly", points: 3 },
      { value: "rolling", label: "Constantly rolling over loans", points: 0 },
    ],
  },
  {
    id: 32,
    code: "DEBT_PAYOFF_PLAN",
    category: "debt",
    type: "single_choice",
    prompt: "Do you have a plan to pay off your debt?",
    options: [
      { value: "timeline", label: "I have a strict timeline to be debt-free", points: 10 },
      { value: "what_i_can", label: "I pay what I can", points: 6 },
      { value: "maintaining", label: "I am just maintaining the balances", points: 3 },
      { value: "accumulating", label: "I am accumulating more debt", points: 0 },
    ],
  },
  {
    id: 33,
    code: "CREDIT_MISSED_PAYMENTS",
    category: "credit_history",
    type: "single_choice",
    prompt: "Have you missed any credit payments?",
    options: [
      { value: "never", label: "Never", points: 10 },
      { value: "once", label: "Once", points: 6 },
      { value: "2_3", label: "2 to 3 times", points: 3 },
      { value: "more_than_3", label: "More than 3 times", points: 0 },
      { value: "no_history", label: "No credit history", points: 4 },
    ],
  },
  {
    id: 34,
    code: "CREDIT_UTILIZATION",
    category: "credit_history",
    type: "numeric",
    prompt: "What percentage of your total available credit limit are you currently using?",
    unit: "percent",
    options: [
      { value: "0_10", label: "0–10%", points: 10, min: 0, max: 10 },
      { value: "11_30", label: "11–30%", points: 8, min: 11, max: 30 },
      { value: "31_50", label: "31–50%", points: 4, min: 31, max: 50 },
      { value: "51_75", label: "51–75%", points: 2, min: 51, max: 75 },
      { value: "over_75", label: "Over 75%", points: 0, min: 76 },
    ],
  },
  {
    id: 35,
    code: "CREDIT_AGE",
    category: "credit_history",
    type: "single_choice",
    prompt: "How old is your oldest credit line?",
    options: [
      { value: "over_5", label: "Over 5 years", points: 10 },
      { value: "2_5", label: "2 to 5 years", points: 7 },
      { value: "under_2", label: "Under 2 years", points: 4 },
      { value: "none", label: "No credit lines", points: 2 },
    ],
  },
  {
    id: 36,
    code: "CREDIT_ACTIVE_LINES",
    category: "credit_history",
    type: "single_choice",
    prompt: "How many active credit lines do you have?",
    options: [
      { value: "1_2", label: "1–2", points: 10 },
      { value: "3_5", label: "3–5", points: 7 },
      { value: "6_plus", label: "6 or more", points: 3 },
      { value: "none", label: "None", points: 2 },
    ],
  },
  {
    id: 37,
    code: "CREDIT_HARD_INQUIRIES",
    category: "credit_history",
    type: "single_choice",
    prompt: "How many recent hard credit inquiries do you have?",
    options: [
      { value: "none", label: "None in the last year", points: 10 },
      { value: "1_2", label: "1–2", points: 7 },
      { value: "3_4", label: "3–4", points: 3 },
      { value: "5_plus", label: "5 or more", points: 0 },
    ],
  },
  {
    id: 38,
    code: "CREDIT_DEFAULT_HISTORY",
    category: "credit_history",
    type: "single_choice",
    prompt: "Have you ever defaulted on a credit obligation?",
    options: [
      { value: "never", label: "Never", points: 10 },
      { value: "once_resolved", label: "Once, fully resolved", points: 5 },
      { value: "current_default", label: "Currently in default", points: 1 },
      { value: "bankruptcy", label: "History of bankruptcy", points: 0 },
    ],
  },
  {
    id: 39,
    code: "CREDIT_MONITORING",
    category: "credit_history",
    type: "single_choice",
    prompt: "How often do you check your credit score?",
    options: [
      { value: "monthly", label: "I check my score monthly", points: 10 },
      { value: "yearly", label: "I check it once a year", points: 6 },
      { value: "when_applying", label: "I only check when applying for a loan", points: 3 },
      { value: "never", label: "I have never checked my score", points: 1 },
    ],
  },
  {
    id: 40,
    code: "CREDIT_BILL_AUTOMATION",
    category: "credit_history",
    type: "single_choice",
    prompt: "How do you make sure bills are paid on time?",
    options: [
      { value: "autopay", label: "All bills are set to auto-pay", points: 10 },
      { value: "calendar", label: "I have calendar reminders", points: 7 },
      { value: "remember", label: "I pay them when I remember", points: 3 },
      { value: "late_fees", label: "I frequently incur late fees", points: 0 },
    ],
  },
];
