import { useEffect, useRef, useState } from "react";
import { CalendarClock, TrendingUp } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Sales forecasting: how to build a forecast your team can
 * trust". A quarter forecast shown as one stacked bar against a dashed
 * target line: closed won, commit and best case. On scroll-in, one deal's
 * close date slips from 18 Dec to 9 Jan, its chip drops from Commit to Best
 * case, and the commit segment shrinks while best case grows, so won plus
 * commit falls from ₹32L to ₹26L of a ₹40L target. Loops every ~6.6s; shows the
 * final state when reduced motion is preferred. All names and figures are
 * fictional.
 */

const TARGET = 40;
const WON = 14;
const DEAL = 6;

export function ThumbForecastRollup({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = deal in commit, 1 = close date slipped, 2 = moved to best case
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(2);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [
        window.setTimeout(() => active && setStep(1), 1400),
        window.setTimeout(() => active && setStep(2), 2800),
        window.setTimeout(schedule, 6600),
      ];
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

  const slipped = step >= 1;
  const moved = step >= 2;
  const commit = moved ? 12 : 12 + DEAL;
  const bestCase = moved ? 10 : 10 - DEAL;
  const call = WON + commit;
  const pct = (v: number) => `${(v / TARGET) * 100}%`;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Header */}
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <TrendingUp size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Q3 forecast
          </span>
          <span className="truncate text-[9.5px] text-faint">Oct to Dec</span>
          <span
            className={cn(
              "ml-auto inline-flex flex-none items-center rounded-full px-1.5 py-0.5 text-[9.5px] font-medium tabular-nums transition-colors duration-500",
              moved ? "bg-warning-soft-bg text-warning" : "bg-success-soft-bg text-success-ink",
            )}
          >
            ₹{call}L committed
          </span>
        </div>

        {/* Stacked bar against target */}
        <div className="mt-3">
          <div className="relative h-[18px] rounded-md bg-background">
            <div
              className="absolute inset-y-0 left-0 rounded-md bg-warning-soft-bg transition-[width] duration-700 ease-out"
              style={{ width: pct(WON + commit + bestCase) }}
            />
            <div
              className="absolute inset-y-0 left-0 rounded-md bg-success-soft-bg transition-[width] duration-700 ease-out"
              style={{ width: pct(WON + commit) }}
            />
            <div
              className="absolute inset-y-0 left-0 rounded-md bg-success-ink"
              style={{ width: pct(WON) }}
            />
            <div
              aria-hidden="true"
              className="absolute -top-1 -bottom-1 right-0 border-l-2 border-dashed border-danger-ink"
            />
          </div>
        </div>

        {/* Legend */}
        <div className="mt-1.5 flex items-center gap-2.5 text-[9.5px] tabular-nums text-muted-foreground">
          {[
            { label: "Won", value: WON, dot: "bg-success-ink" },
            { label: "Commit", value: commit, dot: "border border-success-ink bg-success-soft-bg" },
            {
              label: "Best case",
              value: bestCase,
              dot: "border border-warning bg-warning-soft-bg",
            },
          ].map((item) => (
            <span key={item.label} className="inline-flex flex-none items-center gap-1">
              <span aria-hidden="true" className={cn("size-[7px] rounded-full", item.dot)} />
              {item.label}
              <span className="font-semibold text-foreground">{item.value}</span>
            </span>
          ))}
          <span className="ml-auto flex-none text-danger-ink">Target ₹{TARGET}L</span>
        </div>

        {/* Deal whose close date slips */}
        <div
          className={cn(
            "mt-1.5 flex items-center gap-1.5 rounded-md border bg-background px-2 py-1 transition-colors duration-500",
            slipped ? "border-warning" : "border-border",
          )}
        >
          <CalendarClock
            size={10}
            strokeWidth={1.8}
            aria-hidden="true"
            className={cn("shrink-0 transition-colors", slipped ? "text-warning" : "text-info-ink")}
          />
          <span className="min-w-0 truncate text-[10.5px] text-foreground">Sundaram Mills</span>
          <span className="flex-none text-[9.5px] tabular-nums text-faint">₹{DEAL}L</span>
          <span className="flex-none text-[9.5px] tabular-nums">
            <span
              className={cn(
                "transition-colors",
                slipped ? "text-faint line-through" : "text-muted-foreground",
              )}
            >
              18 Dec
            </span>
            <span
              className={cn(
                "ml-1 text-warning transition-opacity duration-500",
                slipped ? "opacity-100" : "opacity-0",
              )}
            >
              9 Jan
            </span>
          </span>
          <span
            className={cn(
              "ml-auto flex-none rounded-full px-1.5 py-0.5 text-[9.5px] font-medium transition-colors duration-500",
              moved ? "bg-warning-soft-bg text-warning" : "bg-success-soft-bg text-success-ink",
            )}
          >
            {moved ? "Best case" : "Commit"}
          </span>
        </div>

        {/* Footer */}
        <div className="mt-1.5 flex items-center gap-1 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <span className={cn("truncate transition-colors", moved && "text-warning")}>
            {moved
              ? "Close date moved 22 days · out of commit"
              : slipped
                ? "Close date moved past quarter end"
                : "Commit · buyer agreed a dated next step"}
          </span>
        </div>
      </div>
    </div>
  );
}
