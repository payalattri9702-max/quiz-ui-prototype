import type { NumericUnit } from "@/src/data/questions";

interface NumericInputProps {
  value?: string | number;
  onChange: (value: string | number) => void;
  unit?: NumericUnit;
  ariaLabel?: string;
}

function digitsOnly(value: string | number | undefined): string {
  if (value === undefined || value === "") {
    return "";
  }

  return String(value).replace(/\D/g, "");
}

function formatWithCommas(digits: string): string {
  if (!digits) {
    return "";
  }

  return Number(digits).toLocaleString("en-US");
}

export function NumericInput({
  value,
  onChange,
  unit = "inr",
  ariaLabel,
}: NumericInputProps) {
  const digits = digitsOnly(value);
  const formatted = formatWithCommas(digits);
  const isPercent = unit === "percent";

  return (
    <label className="mx-auto flex w-full max-w-lg items-end justify-center gap-2 border-b border-zinc-800 bg-zinc-900/40 px-4 py-5">
      {!isPercent && (
        <span className="pb-1 text-4xl font-light text-emerald-400 sm:text-5xl">
          Rs.
        </span>
      )}
      <input
        inputMode="numeric"
        aria-label={ariaLabel}
        value={formatted}
        placeholder="0"
        onChange={(event) => {
          const nextDigits = digitsOnly(event.target.value);
          onChange(nextDigits === "" ? "" : Number(nextDigits));
        }}
        className="w-full bg-transparent text-center text-4xl font-semibold tracking-tight text-zinc-50 outline-none placeholder:text-zinc-700 sm:text-5xl"
      />
      {isPercent && (
        <span className="pb-1 text-4xl font-light text-emerald-400 sm:text-5xl">
          %
        </span>
      )}
    </label>
  );
}
