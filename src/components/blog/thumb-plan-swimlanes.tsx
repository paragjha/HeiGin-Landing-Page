import { useEffect, useRef, useState } from "react";
import { Check, Flag, Handshake } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Mutual action plan: how to agree the steps to a B2B deal
 * with your buyer". A shared plan drawn as a two-lane swimlane chart: the
 * seller's steps on the top lane, the buyer's steps on the bottom lane, six
 * weeks across, and a dashed go-live flag at the right edge. On scroll-in, a
 * "this week" marker steps across the weeks; each bar it passes turns green
 * with a tick, on both lanes, until the marker reaches the flag and the chip
 * reads "On track". Loops every ~7s; shows the final state when reduced
 * motion is preferred. All names and dates are fictional.
 */
type Bar = { label: string; start: number; end: number };

const WEEKS = 6;
const lanes: { name: string; bars: Bar[] }[] = [
  {
    name: "Us",
    bars: [
      { label: "Proposal", start: 0, end: 2 },
      { label: "Quote", start: 2, end: 4 },
      { label: "Delivery", start: 4, end: 6 },
    ],
  },
  {
    name: "Buyer",
    bars: [
      { label: "Trial", start: 0.5, end: 2.5 },
      { label: "Vendor", start: 2.5, end: 4.5 },
      { label: "PO", start: 4.5, end: 6 },
    ],
  },
];
const weekLabels = ["12 Jan", "26 Jan", "9 Feb"];

export function ThumbPlanSwimlanes({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // Week the marker has reached: 0..WEEKS. WEEKS means the plan is done.
  const [week, setWeek] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setWeek(WEEKS);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setWeek(0);
      timers = [
        ...Array.from({ length: WEEKS }, (_, i) =>
          window.setTimeout(() => active && setWeek(i + 1), 700 + i * 650),
        ),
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

  const done = week >= WEEKS;
  const pct = (w: number) => `${(w / WEEKS) * 100}%`;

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
            <Handshake size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Kaveri Textiles
          </span>
          <span className="truncate text-[9.5px] text-faint">Shared plan</span>
          <span
            className={cn(
              "ml-auto inline-flex flex-none items-center gap-1 rounded-full px-1.5 py-0.5 text-[9.5px] font-medium transition-colors duration-500",
              done ? "bg-success-soft-bg text-success-ink" : "bg-info-soft-bg text-info-ink",
            )}
          >
            {done ? (
              <>
                <Check size={9} strokeWidth={2.4} aria-hidden="true" />
                On track
              </>
            ) : (
              `Week ${Math.max(1, week + 1)} of ${WEEKS}`
            )}
          </span>
        </div>

        {/* Chart */}
        <div className="mt-2 rounded-md border border-border bg-background px-2 pt-1.5 pb-2">
          {/* Week axis */}
          <div className="flex text-[9.5px] leading-none text-faint">
            <span className="w-[38px] flex-none" />
            <div className="relative flex flex-1">
              {weekLabels.map((w) => (
                <span key={w} className="flex-1 truncate tabular-nums">
                  {w}
                </span>
              ))}
            </div>
            <span className="w-[26px] flex-none text-right whitespace-nowrap">2 Mar</span>
          </div>

          <div className="mt-1.5 flex">
            {/* Lane names */}
            <div className="flex w-[38px] flex-none flex-col gap-1.5">
              {lanes.map((l) => (
                <span
                  key={l.name}
                  className="flex h-[24px] items-center text-[9.5px] font-medium text-muted-foreground"
                >
                  {l.name}
                </span>
              ))}
            </div>

            {/* Bars */}
            <div className="relative flex-1">
              {/* Week grid */}
              {Array.from({ length: WEEKS - 1 }, (_, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 w-px bg-border"
                  style={{ left: pct(i + 1) }}
                />
              ))}
              <div className="relative flex flex-col gap-1.5">
                {lanes.map((l) => (
                  <div key={l.name} className="relative h-[24px]">
                    {l.bars.map((b) => {
                      const complete = week >= b.end;
                      return (
                        <span
                          key={b.label}
                          className={cn(
                            "absolute top-0 flex h-full items-center gap-0.5 overflow-hidden rounded-md border px-1 text-[9.5px] font-medium whitespace-nowrap transition-colors duration-300",
                            complete
                              ? "border-success-soft-bg bg-success-soft-bg text-success-ink"
                              : "border-border bg-surface text-muted-foreground",
                          )}
                          style={{
                            left: `calc(${pct(b.start)} + 1px)`,
                            width: `calc(${pct(b.end - b.start)} - 2px)`,
                          }}
                        >
                          {complete && (
                            <Check
                              size={9}
                              strokeWidth={2.4}
                              aria-hidden="true"
                              className="flex-none"
                            />
                          )}
                          <span className="truncate">{b.label}</span>
                        </span>
                      );
                    })}
                  </div>
                ))}
              </div>
              {/* This week marker */}
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -top-1 -bottom-1 w-0.5 rounded-full bg-info-ink transition-[left,opacity] ease-out",
                  done && "opacity-0",
                )}
                style={{
                  left: `calc(${pct(week)} - 1px)`,
                  transitionDuration: week === 0 ? "0ms" : "500ms",
                }}
              />
            </div>

            {/* Go-live flag */}
            <div className="flex w-[26px] flex-none items-stretch justify-end">
              <span
                className={cn(
                  "flex w-[18px] flex-col items-center justify-center rounded-md border border-dashed transition-colors duration-500",
                  done
                    ? "border-success-ink bg-success-soft-bg text-success-ink"
                    : "border-warning text-warning",
                )}
              >
                <Flag size={10} strokeWidth={2.2} aria-hidden="true" />
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-1.5 flex items-center gap-1 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <span className={cn("truncate transition-colors", done && "text-success-ink")}>
            {done ? "Go-live 2 Mar · both sides on time" : "Every step: one owner, one date"}
          </span>
        </div>
      </div>
    </div>
  );
}
