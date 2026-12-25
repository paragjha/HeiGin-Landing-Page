import { useEffect, useRef, useState } from "react";
import { CalendarCheck } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Pipeline review: how to run a weekly sales pipeline review
 * that moves deals". One rep's open deals plotted as a scatter chart: days
 * since the buyer last replied across the bottom, deal value up the side,
 * with a dashed 14-day line. On scroll-in, the dots settle into place, then
 * the three deals past the line turn amber and get a ring, and the footer
 * switches to the review list for Monday. Loops every ~7s; shows the final
 * state when reduced motion is preferred. All names and figures are
 * fictional.
 */

type Deal = { x: number; y: number; name?: string };

// x = days since buyer reply (0 to 30), y = deal value as % of chart height
const DEALS: Deal[] = [
  { x: 2, y: 30 },
  { x: 4, y: 62 },
  { x: 5, y: 18 },
  { x: 7, y: 44 },
  { x: 8, y: 78 },
  { x: 10, y: 26 },
  { x: 11, y: 56 },
  { x: 12, y: 36 },
  { x: 16, y: 60, name: "Kaveri Textiles" },
  { x: 21, y: 40, name: "Northwind Traders" },
  { x: 26, y: 22, name: "Sundaram Mills" },
];

const LIMIT = 14;
const MAX_DAYS = 30;

export function ThumbReviewScatter({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = dots hidden, 1 = dots placed, 2 = stale deals flagged
  const [phase, setPhase] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase(2);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setPhase(0);
      timers = [
        window.setTimeout(() => active && setPhase(1), 400),
        window.setTimeout(() => active && setPhase(2), 2200),
        window.setTimeout(schedule, 7000),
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

  const flagged = phase === 2;
  const staleCount = DEALS.filter((deal) => deal.x > LIMIT).length;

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
            <CalendarCheck size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Pipeline review
          </span>
          <span className="truncate text-[9.5px] text-faint">11 open deals</span>
          <span className="ml-auto flex-none rounded-full bg-background px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
            Monday
          </span>
        </div>

        {/* Scatter chart */}
        <div className="mt-2 flex gap-1">
          <span className="flex w-2.5 items-center justify-center">
            <span className="-rotate-90 whitespace-nowrap text-[9.5px] text-faint">Value</span>
          </span>
          <div className="relative h-[84px] flex-1 rounded-md border border-border bg-background">
            {/* Stale zone */}
            <div
              className={cn(
                "absolute inset-y-0 right-0 rounded-r-md transition-colors duration-700",
                flagged ? "bg-warning-soft-bg" : "bg-transparent",
              )}
              style={{ left: `${(LIMIT / MAX_DAYS) * 100}%` }}
            />
            {/* 14-day line */}
            <div
              className="absolute inset-y-0 border-l border-dashed border-warning/50"
              style={{ left: `${(LIMIT / MAX_DAYS) * 100}%` }}
            />
            <span
              className="absolute top-0.5 text-[9.5px] font-medium text-warning"
              style={{ left: `calc(${(LIMIT / MAX_DAYS) * 100}% + 3px)` }}
            >
              14 days
            </span>
            {DEALS.map((deal, i) => {
              const stale = deal.x > LIMIT;
              const lit = flagged && stale;
              return (
                <span
                  key={i}
                  className={cn(
                    "absolute size-2 -translate-x-1/2 translate-y-1/2 rounded-full transition-all duration-500",
                    phase === 0 ? "scale-0 opacity-0" : "scale-100 opacity-100",
                    lit
                      ? "bg-warning ring-2 ring-warning/30"
                      : stale
                        ? "bg-muted-foreground/60"
                        : "bg-info-ink",
                  )}
                  style={{
                    left: `${(deal.x / MAX_DAYS) * 100}%`,
                    bottom: `${deal.y}%`,
                    transitionDelay: phase === 1 ? `${i * 60}ms` : "0ms",
                  }}
                />
              );
            })}
          </div>
        </div>
        <div className="mt-0.5 flex justify-between pl-3.5 text-[9.5px] text-faint">
          <span>0</span>
          <span>Days since buyer replied</span>
          <span>30</span>
        </div>

        {/* Footer */}
        <div className="mt-1.5 flex items-center gap-1 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <span className={cn("truncate transition-colors", flagged && "text-warning")}>
            {flagged
              ? `${staleCount} to discuss: ${DEALS.filter((deal) => deal.name)
                  .map((deal) => deal.name?.split(" ")[0])
                  .join(", ")}`
              : "Open deals by last buyer reply"}
          </span>
        </div>
      </div>
    </div>
  );
}
