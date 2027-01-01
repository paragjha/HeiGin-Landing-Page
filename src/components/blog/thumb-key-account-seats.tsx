import { useEffect, useRef, useState } from "react";
import { ArrowDown, Star } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Key account management: how a small B2B team picks and
 * grows its most important customers". A short key account list drawn as
 * four seats in a 2x2 grid, each one a customer with its score out of 25.
 * On scroll-in, the seats fill one by one in score order, then the biggest
 * buyer by revenue arrives below the grid with a lower score and is kept as
 * a regular account: the list is chosen on score, not size. Loops every
 * ~7.2s; shows the final state when reduced motion is preferred. All names
 * and scores are fictional.
 */
const seats = [
  { name: "Kaveri", initial: "K", score: 21, note: "New plant" },
  { name: "Sundaram", initial: "S", score: 19, note: "Rate deal" },
  { name: "Northwind", initial: "N", score: 18, note: "Pays early" },
  { name: "Deccan", initial: "D", score: 17, note: "New line" },
];

export function ThumbKeyAccountSeats({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = empty list, 1..4 = seats filled, 5 = biggest buyer checked
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(5);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [
        ...[1, 2, 3, 4].map((s) => window.setTimeout(() => active && setStep(s), 300 + s * 650)),
        window.setTimeout(() => active && setStep(5), 3700),
        window.setTimeout(schedule, 7200),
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

  const filled = Math.min(step, seats.length);
  const checked = step >= 5;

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
            <Star size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Key accounts
          </span>
          <span className="truncate text-[9.5px] text-faint">Meera S</span>
          <span
            className={cn(
              "ml-auto inline-flex flex-none items-center rounded-full px-1.5 py-0.5 text-[9.5px] font-medium tabular-nums transition-colors duration-500",
              filled === seats.length
                ? "bg-success-soft-bg text-success-ink"
                : "bg-info-soft-bg text-info-ink",
            )}
          >
            {filled} of {seats.length} seats
          </span>
        </div>

        {/* Seats */}
        <div className="mt-2 grid grid-cols-2 gap-1.5">
          {seats.map((s, i) => {
            const on = i < filled;
            return (
              <div
                key={s.name}
                className={cn(
                  "flex h-[34px] items-center gap-1.5 rounded-md border px-1.5 transition-colors duration-300",
                  on ? "border-border bg-background" : "border-dashed border-border bg-transparent",
                )}
              >
                <span
                  className={cn(
                    "flex size-5 flex-none items-center justify-center rounded-full text-[9.5px] font-semibold transition-all duration-300",
                    on ? "bg-info-soft-bg text-info-ink" : "bg-transparent text-faint",
                  )}
                >
                  {on ? s.initial : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      "block truncate text-[10px] font-medium leading-tight transition-colors duration-300",
                      on ? "text-foreground" : "text-faint",
                    )}
                  >
                    {on ? s.name : "Open seat"}
                  </span>
                  <span className="block truncate text-[9.5px] leading-tight text-faint">
                    {on ? s.note : "Score to fill"}
                  </span>
                </span>
                <span
                  className={cn(
                    "flex-none text-[10px] font-semibold tabular-nums transition-opacity duration-300",
                    on ? "text-success-ink opacity-100" : "opacity-0",
                  )}
                >
                  {s.score}
                </span>
              </div>
            );
          })}
        </div>

        {/* Biggest buyer, checked against the list */}
        <div
          className={cn(
            "mt-1.5 flex items-center gap-1.5 rounded-md border border-border bg-background px-1.5 py-0.5 transition-all duration-500",
            checked ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
          )}
        >
          <ArrowDown
            size={10}
            strokeWidth={2}
            className="flex-none text-faint"
            aria-hidden="true"
          />
          <span className="truncate text-[10px] font-medium text-foreground">Lakshmi Agencies</span>
          <span className="truncate text-[9.5px] text-faint">Top revenue</span>
          <span className="ml-auto text-[10px] font-semibold tabular-nums text-warning">14</span>
          <span className="flex-none rounded-full bg-warning-soft-bg px-1.5 py-0.5 text-[9.5px] font-medium text-warning">
            Regular
          </span>
        </div>

        {/* Footer */}
        <div className="mt-1.5 flex items-center gap-1 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <span className="truncate">Scored out of 25 · picked on score, not size</span>
        </div>
      </div>
    </div>
  );
}
