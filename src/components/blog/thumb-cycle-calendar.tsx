import { useEffect, useRef, useState } from "react";
import { CalendarDays, Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Sales cycle length: how to measure it and shorten your B2B
 * sales cycle". A five-week calendar, Monday 2 November to Sunday 6 December,
 * for one fictional won deal. On scroll-in, the days fill one by one from the
 * day the deal was qualified (3 Nov) through the quote and negotiation days
 * to the day it was won (4 Dec), while a counter ticks up. The won day gets a
 * check and the chip reads "31 days". Loops every ~6.6s; shows the final state
 * when reduced motion is preferred. All names are fictional.
 */

const START = 1; // 3 Nov, deal qualified
const QUOTE = 11; // 13 Nov, quote sent
const WON = 32; // 4 Dec, deal won
const CELLS = 35;
const CYCLE_DAYS = WON - START;

const weekdays = ["M", "T", "W", "T", "F", "S", "S"];

/** Calendar date for a cell index, counting from Monday 2 November. */
const dateOf = (i: number) => (i < 29 ? i + 2 : i - 28);

const TICK_MS = 80;

export function ThumbCycleCalendar({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // Number of cells filled so far, from START; WON + 1 means finished.
  const [filled, setFilled] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setFilled(WON + 1);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setFilled(0);
      timers = [];
      for (let i = START; i <= WON + 1; i++) {
        timers.push(window.setTimeout(() => active && setFilled(i), 400 + (i - START) * TICK_MS));
      }
      timers.push(window.setTimeout(schedule, 6600));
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

  const done = filled > WON;
  const day = Math.max(0, Math.min(CYCLE_DAYS, filled - START));

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 text-[10.5px]">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <CalendarDays size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight text-foreground">Sales cycle</span>
          <span className="ml-auto text-[9.5px] text-faint">Kaveri Textiles</span>
        </div>

        {/* Calendar */}
        <div className="mt-2 rounded-lg border border-border bg-background p-1.5">
          <div className="grid grid-cols-7 gap-[3px] pb-[3px] text-center text-[9.5px] leading-none text-faint">
            {weekdays.map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-[3px]" aria-hidden="true">
            {Array.from({ length: CELLS }, (_, i) => {
              const inCycle = i >= START && i <= WON;
              const on = inCycle && i < filled;
              const isWon = i === WON;
              return (
                <span
                  key={i}
                  className={cn(
                    "flex h-[14px] items-center justify-center rounded-[3px] text-[9.5px] leading-none tabular-nums transition-colors duration-200",
                    !on && "text-faint",
                    on && i < QUOTE && "bg-info-soft-bg text-info-ink",
                    on && i >= QUOTE && !isWon && "bg-warning-soft-bg text-warning",
                    on && isWon && "bg-success-soft-bg font-semibold text-success-ink",
                  )}
                >
                  {on && isWon ? <Check size={9} strokeWidth={2.4} /> : dateOf(i)}
                </span>
              );
            })}
          </div>
        </div>

        {/* Readout */}
        <div className="mt-1.5 flex items-center gap-1.5 border-t border-dashed border-border pt-1.5 text-[11px]">
          <span className="text-foreground">
            {done ? "Qualified 3 Nov · won 4 Dec" : `Day ${day} · qualified 3 Nov`}
          </span>
          <span
            className={cn(
              "ml-auto rounded px-1.5 py-px text-[9.5px] font-medium transition-colors duration-300",
              done ? "bg-success-soft-bg text-success-ink" : "bg-info-soft-bg text-info-ink",
            )}
          >
            {done ? `${CYCLE_DAYS} days` : "Open"}
          </span>
        </div>
      </div>
    </div>
  );
}
