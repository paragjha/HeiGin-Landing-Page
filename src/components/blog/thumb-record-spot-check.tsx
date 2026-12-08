import { useEffect, useRef, useState } from "react";
import { Check, Clock3, Copy, ScanSearch, X } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "CRM data quality: how to keep records clean enough for AI
 * to use". A weekly spot check shown as a small grid: four account records
 * down the side, five checks across the top (phone, email, owning rep,
 * stage, next step). On scroll-in, each row is checked in turn and its cells
 * light up as passed, stale or missing, then the last row is marked as a
 * duplicate of the first because both carry the same GSTIN, and the header
 * chip totals what needs fixing. Loops every ~6.6s; shows the final state
 * when reduced motion is preferred. All names are fictional.
 */

type Cell = "ok" | "stale" | "missing";

const columns = ["Phone", "Email", "Rep", "Stage", "Next"];

const rows: { name: string; cells: Cell[]; duplicate?: boolean }[] = [
  { name: "Kaveri Textiles", cells: ["ok", "ok", "ok", "ok", "ok"] },
  { name: "Sundaram Mills", cells: ["ok", "stale", "ok", "ok", "missing"] },
  { name: "Northwind Traders", cells: ["ok", "ok", "ok", "stale", "ok"] },
  { name: "Kaveri Textiles Pvt", cells: ["ok", "ok", "ok", "ok", "ok"], duplicate: true },
];

const ROW_STEPS = rows.length;
const DUP_STEP = ROW_STEPS + 1;
const DONE_STEP = ROW_STEPS + 2;

const cellStyles: Record<Cell, string> = {
  ok: "bg-success-soft-bg text-success-ink",
  stale: "bg-warning-soft-bg text-warning",
  missing: "bg-danger-soft-bg text-danger-ink",
};

function CellIcon({ cell }: { cell: Cell }) {
  if (cell === "ok") return <Check size={9} strokeWidth={2.6} aria-hidden="true" />;
  if (cell === "stale") return <Clock3 size={9} strokeWidth={2.2} aria-hidden="true" />;
  return <X size={9} strokeWidth={2.6} aria-hidden="true" />;
}

export function ThumbRecordSpotCheck({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = unchecked, 1..4 = rows checked, 5 = duplicate flagged, 6 = totals shown
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(DONE_STEP);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [];
      for (let i = 1; i <= ROW_STEPS; i++) {
        timers.push(window.setTimeout(() => active && setStep(i), 500 + i * 520));
      }
      timers.push(
        window.setTimeout(() => active && setStep(DUP_STEP), 500 + ROW_STEPS * 520 + 800),
        window.setTimeout(() => active && setStep(DONE_STEP), 500 + ROW_STEPS * 520 + 1700),
        window.setTimeout(schedule, 6600),
      );
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          schedule();
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    io.observe(el);
    return () => {
      active = false;
      timers.forEach(clearTimeout);
      io.disconnect();
    };
  }, []);

  const dupFlagged = step >= DUP_STEP;
  const done = step >= DONE_STEP;
  const scanning = step >= 1 && step <= ROW_STEPS;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[296px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Header */}
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <ScanSearch size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Weekly spot check
          </span>
          <span
            className={cn(
              "ml-auto flex-none rounded-full px-1.5 py-0.5 text-[9.5px] font-medium tabular-nums transition-colors duration-500",
              done ? "bg-warning-soft-bg text-warning" : "bg-info-soft-bg text-info-ink",
            )}
          >
            {done ? "4 to fix" : scanning ? `Record ${step} of 4` : "4 records"}
          </span>
        </div>

        {/* Grid */}
        <div className="mt-2 rounded-md border border-border bg-background px-1.5 pb-1 pt-1">
          <div className="grid grid-cols-[1fr_repeat(5,28px)] items-center px-1">
            <span className="text-[9.5px] text-faint">Account</span>
            {columns.map((c) => (
              <span key={c} className="text-center text-[9.5px] text-faint">
                {c}
              </span>
            ))}
          </div>

          <div className="mt-0.5 space-y-0.5">
            {rows.map((row, r) => {
              const checked = step >= r + 1;
              const isDup = row.duplicate && dupFlagged;
              return (
                <div
                  key={row.name}
                  className={cn(
                    "relative grid grid-cols-[1fr_repeat(5,28px)] items-center rounded-[5px] px-1 py-[2px] transition-colors duration-500",
                    step === r + 1 && !row.duplicate && "bg-info-soft-bg",
                    isDup && "bg-warning-soft-bg",
                  )}
                >
                  <span
                    className={cn(
                      "truncate pr-1 text-[10.5px] font-medium transition-colors duration-500",
                      isDup ? "text-warning" : "text-foreground",
                    )}
                  >
                    {row.name}
                  </span>
                  {row.cells.map((cell, c) => (
                    <span
                      key={c}
                      className={cn(
                        "mx-auto flex size-4 items-center justify-center rounded-[4px] transition-all duration-300",
                        checked ? cellStyles[cell] : "bg-muted text-transparent",
                        isDup && "opacity-0",
                      )}
                      style={{ transitionDelay: checked && !isDup ? `${c * 60}ms` : "0ms" }}
                    >
                      {checked && <CellIcon cell={cell} />}
                    </span>
                  ))}
                  {row.duplicate && (
                    <span
                      className={cn(
                        "absolute inset-y-0 right-1 flex w-[140px] items-center justify-center gap-1 text-[9.5px] font-medium text-warning transition-opacity duration-500",
                        isDup ? "opacity-100" : "opacity-0",
                      )}
                    >
                      <Copy size={9} strokeWidth={2} aria-hidden="true" />
                      Same GSTIN as row 1
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
