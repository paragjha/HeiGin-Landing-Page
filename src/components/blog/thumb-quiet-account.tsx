import { useEffect, useRef, useState } from "react";
import { BellRing, Building2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Customer churn warning signs: how to spot a B2B account
 * going quiet". A repeat buyer's weekly activity shown as a bar strip. On
 * scroll-in, the bars rise week by week in a steady rhythm, then the last
 * weeks stay empty, a bracket marks the quiet stretch, the status chip turns
 * from Active to Going quiet and the footer records the inactivity flag.
 * Loops every ~6.6s; shows the final state when reduced motion is
 * preferred. All names and figures are fictional.
 */

// Relative activity per week (emails, calls, quotes). Zero = no activity.
const weeks = [55, 70, 45, 80, 60, 75, 50, 65, 0, 0, 0, 0];
const ACTIVE_WEEKS = weeks.filter((w) => w > 0).length;
const QUIET_STEP = ACTIVE_WEEKS + 1;
const FLAG_STEP = ACTIVE_WEEKS + 2;

export function ThumbQuietAccount({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = empty, 1..8 = bars rise, 9 = quiet stretch marked, 10 = flagged
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(FLAG_STEP);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [];
      for (let i = 1; i <= ACTIVE_WEEKS; i++) {
        timers.push(window.setTimeout(() => active && setStep(i), 500 + i * 220));
      }
      timers.push(
        window.setTimeout(() => active && setStep(QUIET_STEP), 500 + ACTIVE_WEEKS * 220 + 900),
        window.setTimeout(() => active && setStep(FLAG_STEP), 500 + ACTIVE_WEEKS * 220 + 1900),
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

  const quiet = step >= QUIET_STEP;
  const flagged = step >= FLAG_STEP;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Account header */}
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <Building2 size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Northwind Traders
          </span>
          <span
            className={cn(
              "ml-auto flex-none rounded-full px-1.5 py-0.5 text-[9.5px] font-medium transition-colors duration-500",
              quiet ? "bg-warning-soft-bg text-warning" : "bg-success-soft-bg text-success-ink",
            )}
          >
            {quiet ? "Going quiet" : "Active"}
          </span>
        </div>

        {/* Weekly activity strip */}
        <div className="mt-2 rounded-md border border-border bg-background px-2 pb-1 pt-1.5">
          <div className="flex items-center justify-between text-[9.5px] text-muted-foreground">
            <span>Activity, last 12 weeks</span>
            <span className="tabular-nums text-faint">Usual gap 6 days</span>
          </div>

          <div className="relative mt-1.5">
            {/* Bracket over the quiet stretch */}
            <div
              className={cn(
                "absolute -top-0.5 right-0 flex w-[calc(33.3%-2px)] flex-col items-center transition-opacity duration-500",
                quiet ? "opacity-100" : "opacity-0",
              )}
              aria-hidden="true"
            >
              <span className="rounded bg-warning-soft-bg px-1 text-[9.5px] font-semibold tabular-nums leading-tight text-warning">
                27 days quiet
              </span>
              <span className="mt-0.5 h-1 w-full rounded-t-sm border-x border-t border-warning/50" />
            </div>

            <div className="flex h-10 items-end gap-[3px]">
              {weeks.map((h, i) => {
                const isActive = h > 0;
                const shown = isActive ? step >= i + 1 : quiet;
                return (
                  <span
                    key={i}
                    className={cn(
                      "flex-1 rounded-[3px] transition-all duration-500 ease-out",
                      isActive
                        ? "bg-info-ink"
                        : "border border-dashed border-warning/50 bg-warning-soft-bg",
                      isActive && !shown && "opacity-0",
                      !isActive && !shown && "opacity-0",
                    )}
                    style={{ height: isActive ? (shown ? `${h}%` : "6%") : "18%" }}
                  />
                );
              })}
            </div>
          </div>

          <div className="mt-1 flex justify-between text-[9.5px] text-faint">
            <span>Sep</span>
            <span>Oct</span>
            <span>Nov</span>
            <span>Now</span>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-2 flex items-center gap-1.5 rounded-md border border-dashed border-border bg-background px-2 py-1 text-[10px] text-muted-foreground">
          <BellRing
            size={10}
            strokeWidth={1.8}
            aria-hidden="true"
            className={cn("shrink-0 transition-colors", flagged ? "text-warning" : "text-faint")}
          />
          <span className="truncate">
            {flagged
              ? "Inactivity flagged · next step suggested"
              : "Timeline: emails, calls and quotes"}
          </span>
        </div>
      </div>
    </div>
  );
}
