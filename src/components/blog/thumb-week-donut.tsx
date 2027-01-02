import { useEffect, useRef, useState } from "react";
import { Bot, PieChart, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "AI sales assistant: what it should do in your CRM, and what
 * it should ask you first". A rep's week drawn as a segmented donut with a
 * legend beside it: selling in green, then three admin slices (logging
 * calls, writing follow-ups, research) in grey. On scroll-in, the
 * admin slices turn blue one at a time as each is picked up by the AI, the
 * legend row gains an "AI logs / AI drafts / AI answers" chip, and the
 * footer reminds that the rep still confirms every change. Loops every
 * ~7s; shows the final state when reduced motion is preferred.
 */

type Slice = {
  label: string;
  size: number;
  chip: string;
  admin: boolean;
};

const slices: Slice[] = [
  { label: "Selling", size: 40, chip: "You", admin: false },
  { label: "Logging calls", size: 22, chip: "AI logs", admin: true },
  { label: "Writing follow-ups", size: 20, chip: "AI drafts", admin: true },
  { label: "Research", size: 18, chip: "AI answers", admin: true },
];

const GAP = 1.6;

export function ThumbWeekDonut({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  const [handed, setHanded] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setHanded(3);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setHanded(0);
      timers = [
        window.setTimeout(() => active && setHanded(1), 1000),
        window.setTimeout(() => active && setHanded(2), 2000),
        window.setTimeout(() => active && setHanded(3), 3000),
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

  let start = 0;
  const arcs = slices.map((s, i) => {
    const arc = { ...s, start, index: i };
    start += s.size;
    return arc;
  });

  const isOn = (i: number) => i === 0 || i <= handed;
  const done = handed >= 3;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 text-[10.5px]">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <PieChart size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight text-foreground">Where the week goes</span>
          <span className="ml-auto text-[9.5px] text-faint">Meera S</span>
        </div>

        <div className="mt-2.5 flex items-center gap-3">
          {/* Donut */}
          <div className="relative size-[84px] shrink-0" aria-hidden="true">
            <svg viewBox="0 0 54 54" className="size-full -rotate-90">
              {arcs.map((a) => (
                <circle
                  key={a.label}
                  cx="27"
                  cy="27"
                  r="21"
                  fill="none"
                  pathLength={100}
                  stroke="currentColor"
                  strokeWidth={7}
                  strokeDasharray={`${a.size - GAP} ${100 - a.size + GAP}`}
                  strokeDashoffset={-a.start}
                  className={cn(
                    "transition-colors duration-500",
                    !a.admin
                      ? "text-success-ink"
                      : isOn(a.index)
                        ? "text-info-ink"
                        : "text-faint opacity-40",
                  )}
                />
              ))}
            </svg>
            <span className="absolute inset-0 flex flex-col items-center justify-center text-center leading-tight">
              {done ? (
                <>
                  <Bot size={12} strokeWidth={2} className="text-info-ink" />
                  <span className="mt-0.5 text-[9.5px] font-semibold text-foreground">
                    You + AI
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[9.5px] text-faint">Admin</span>
                  <span className="text-[11px] font-semibold text-foreground">
                    {3 - handed} left
                  </span>
                </>
              )}
            </span>
          </div>

          {/* Legend */}
          <ul className="min-w-0 flex-1 space-y-1.5">
            {arcs.map((a) => {
              const on = isOn(a.index);
              return (
                <li key={a.label} className="flex items-center gap-1.5 text-[10.5px]">
                  <span
                    className={cn(
                      "size-2 shrink-0 rounded-full transition-colors duration-500",
                      !a.admin ? "bg-success-ink" : on ? "bg-info-ink" : "bg-faint opacity-40",
                    )}
                    aria-hidden="true"
                  />
                  <span className="truncate text-foreground">{a.label}</span>
                  <span
                    className={cn(
                      "ml-auto flex shrink-0 items-center gap-0.5 rounded px-1 py-px text-[9.5px] font-medium transition-all duration-500",
                      !a.admin
                        ? "bg-success-soft-bg text-success-ink"
                        : on
                          ? "bg-info-soft-bg text-info-ink opacity-100"
                          : "bg-background text-faint opacity-0",
                    )}
                  >
                    {a.admin ? (
                      <Bot size={8} strokeWidth={2} aria-hidden="true" />
                    ) : (
                      <UserRound size={8} strokeWidth={2} aria-hidden="true" />
                    )}
                    {a.chip}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Footer */}
        <div className="mt-2.5 flex items-center gap-1.5 border-t border-dashed border-border pt-1.5 text-[11px]">
          <span className="truncate text-muted-foreground">
            {done ? "Every change waits for Confirm" : "AI sales assistant"}
          </span>
          <span
            className={cn(
              "ml-auto shrink-0 rounded px-1.5 py-px text-[9.5px] font-medium transition-colors duration-300",
              done ? "bg-success-soft-bg text-success-ink" : "bg-background text-faint",
            )}
          >
            {done ? "Rep decides" : `${handed} of 3`}
          </span>
        </div>
      </div>
    </div>
  );
}
