import { useEffect, useRef, useState } from "react";
import { Funnel, Trophy } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Sales KPIs: the few metrics a small B2B sales team should
 * track". A funnel report for one quarter, drawn as four centred bars that
 * narrow from leads to won deals, with the conversion rate between each pair
 * of stages in a small chip. On scroll-in, the bars grow one stage at a time
 * and each conversion chip appears as the next stage lands, then the won bar
 * turns green and the footer reads the quote-to-won rate off the funnel (6 of
 * 20 quotes). Loops every ~6.6s; shows the final state when reduced motion is
 * preferred. All figures are fictional.
 */

const stages = [
  { label: "Leads", count: 120, width: 100 },
  { label: "Qualified", count: 48, width: 74 },
  { label: "Quote sent", count: 20, width: 50 },
  { label: "Won", count: 6, width: 28 },
];
const WON_STEP = stages.length + 1;

const pct = (a: number, b: number) => `${Math.round((b / a) * 100)}%`;

export function ThumbFunnelSteps({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = empty, 1..4 = stages grow, 5 = won highlighted
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(WON_STEP);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [];
      stages.forEach((_, i) => {
        timers.push(window.setTimeout(() => active && setStep(i + 1), 500 + i * 650));
      });
      timers.push(
        window.setTimeout(() => active && setStep(WON_STEP), 500 + stages.length * 650 + 700),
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

  const won = step >= WON_STEP;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Report header */}
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <Funnel size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Funnel report
          </span>
          <span className="ml-auto flex-none rounded-full bg-background px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
            This quarter
          </span>
        </div>

        {/* Funnel */}
        <div className="mt-2 rounded-md border border-border bg-background px-2 py-1.5">
          {stages.map((s, i) => {
            const shown = step >= i + 1;
            const isWon = i === stages.length - 1;
            const prev = stages[i - 1];
            return (
              <div key={s.label}>
                {prev && (
                  <div className="flex h-3 items-center justify-center" aria-hidden="true">
                    <span
                      className={cn(
                        "rounded-full px-1 text-[9.5px] font-medium leading-tight tabular-nums transition-opacity duration-500",
                        shown ? "opacity-100" : "opacity-0",
                        isWon && won
                          ? "bg-success-soft-bg text-success-ink"
                          : "bg-info-soft-bg text-info-ink",
                      )}
                    >
                      {pct(prev.count, s.count)}
                    </span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <span className="w-[54px] flex-none truncate text-[9.5px] text-muted-foreground">
                    {s.label}
                  </span>
                  <div className="flex flex-1 justify-center">
                    <span
                      className={cn(
                        "flex h-[13px] items-center justify-center rounded-[3px] text-[9.5px] font-semibold tabular-nums text-surface transition-all duration-500 ease-out",
                        isWon && won ? "bg-success-ink" : "bg-info-ink",
                        !shown && "opacity-0",
                      )}
                      style={{ width: shown ? `${s.width}%` : "8%" }}
                    >
                      {shown ? s.count : ""}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-2 flex items-center gap-1.5 rounded-md border border-dashed border-border bg-background px-2 py-1 text-[10px] text-muted-foreground">
          <Trophy
            size={10}
            strokeWidth={1.8}
            aria-hidden="true"
            className={cn("shrink-0 transition-colors", won ? "text-success-ink" : "text-faint")}
          />
          <span className="truncate tabular-nums">
            {won ? "Quote to won 30% · 6 of 20 quotes" : "Leads to won, stage by stage"}
          </span>
        </div>
      </div>
    </div>
  );
}
