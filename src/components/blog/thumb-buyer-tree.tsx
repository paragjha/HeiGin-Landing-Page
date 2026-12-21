import { useEffect, useRef, useState } from "react";
import { Building2, Check, Users } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Multithreading in sales: how to stop a deal depending on one
 * contact". The people at one buying account drawn as a small top-down tree:
 * the account at the top, four roles hanging below it. At first only the
 * purchase manager is reached (solid branch) and the chip reads "1 thread".
 * On scroll-in, the plant head and then accounts are reached one at a time,
 * their branches turn solid and their dashed tiles fill in, the chip moves
 * from "1 thread" to "3 threads" and the footer notes who made the
 * introduction. The director stays dashed as the next person to reach. Loops
 * every ~6.6s; shows the final state when reduced motion is preferred. All
 * names are fictional.
 */

interface Person {
  initials: string;
  role: string;
  note: string;
  /** Phase from which this person counts as reached. */
  from: number;
  x: number;
}

const people: Person[] = [
  { initials: "MS", role: "Purchase", note: "1st call", from: 0, x: 12.5 },
  { initials: "RK", role: "Plant head", note: "Samples", from: 1, x: 37.5 },
  { initials: "AP", role: "Accounts", note: "Terms", from: 2, x: 62.5 },
  { initials: "VI", role: "Director", note: "Not yet", from: 99, x: 87.5 },
];
const FINAL = 2;

export function ThumbBuyerTree({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0: purchase only, 1: plant head reached, 2: accounts reached.
  const [phase, setPhase] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase(FINAL);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setPhase(0);
      timers = [
        window.setTimeout(() => active && setPhase(1), 1300),
        window.setTimeout(() => active && setPhase(2), 2600),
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

  const threads = people.filter((p) => phase >= p.from).length;
  const multi = threads > 1;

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
            <Users size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            People on this deal
          </span>
          <span
            className={cn(
              "ml-auto flex-none rounded-full px-1.5 py-0.5 text-[9.5px] font-medium tabular-nums transition-colors duration-500",
              multi ? "bg-success-soft-bg text-success-ink" : "bg-warning-soft-bg text-warning",
            )}
          >
            {threads} {threads === 1 ? "thread" : "threads"}
          </span>
        </div>

        {/* Tree */}
        <div className="mt-2" aria-hidden="true">
          <div className="flex justify-center">
            <span className="flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-[10.5px] font-medium text-foreground">
              <Building2 size={10} strokeWidth={1.8} className="text-muted-foreground" />
              Kaveri Textiles
            </span>
          </div>
          <svg className="block h-[16px] w-full" viewBox="0 0 100 16" preserveAspectRatio="none">
            <line
              x1={50}
              y1={0}
              x2={50}
              y2={7}
              stroke="currentColor"
              strokeWidth={1.2}
              vectorEffect="non-scaling-stroke"
              className="text-faint"
            />
            <line
              x1={12.5}
              y1={7}
              x2={87.5}
              y2={7}
              stroke="currentColor"
              strokeWidth={1.2}
              vectorEffect="non-scaling-stroke"
              className="text-faint"
            />
            {people.map((p) => {
              const on = phase >= p.from;
              return (
                <line
                  key={p.role}
                  x1={p.x}
                  y1={7}
                  x2={p.x}
                  y2={16}
                  stroke="currentColor"
                  strokeWidth={on ? 1.8 : 1.2}
                  strokeDasharray={on ? undefined : "2 2"}
                  vectorEffect="non-scaling-stroke"
                  className={cn(
                    "transition-colors duration-500",
                    on ? "text-info-ink" : "text-faint",
                  )}
                />
              );
            })}
          </svg>
          <div className="grid grid-cols-4 gap-1">
            {people.map((p) => {
              const on = phase >= p.from;
              const fresh = on && p.from > 0 && phase === p.from;
              return (
                <div
                  key={p.role}
                  className={cn(
                    "flex flex-col items-center rounded-md border px-0.5 py-1 text-center transition-colors duration-500",
                    on
                      ? "border-info-ink bg-info-soft-bg"
                      : "border-dashed border-border bg-background",
                    fresh && "animate-pulse",
                  )}
                >
                  <span
                    className={cn(
                      "flex size-5 items-center justify-center rounded-full text-[9.5px] font-semibold transition-colors duration-500",
                      on ? "bg-info-ink text-surface" : "bg-surface text-faint",
                    )}
                  >
                    {p.initials}
                  </span>
                  <span className="mt-0.5 w-full truncate text-[9.5px] font-medium text-foreground">
                    {p.role}
                  </span>
                  <span
                    className={cn(
                      "flex w-full items-center justify-center gap-0.5 truncate text-[9.5px]",
                      on ? "text-info-ink" : "text-faint",
                    )}
                  >
                    {on && <Check size={8} strokeWidth={2.4} className="shrink-0" />}
                    {on ? p.note : "Not yet"}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-2 flex items-center gap-1.5 rounded-md border border-dashed border-border bg-background px-2 py-1 text-[10px] text-muted-foreground">
          <Users
            size={10}
            strokeWidth={1.8}
            aria-hidden="true"
            className={cn("shrink-0 transition-colors", multi ? "text-success-ink" : "text-faint")}
          />
          <span className="truncate">
            {multi ? "Meera S brought in the plant head" : "Every message goes through Meera S"}
          </span>
        </div>
      </div>
    </div>
  );
}
