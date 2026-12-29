import { useEffect, useRef, useState } from "react";
import { Check, Crosshair } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Ideal customer profile (ICP): how a small B2B team decides
 * who to sell to". A team's ICP drawn as a bullseye: past customers sit as
 * small dots, the best ones in the centre, poor fits on the outer rings. On
 * the right, the profile's three traits. On scroll-in, a new enquiry from
 * Kaveri Textiles appears outside the target, and each trait it matches
 * ticks in turn while its dot steps one ring closer to the centre. When all
 * three match, the dot turns green in the bullseye and the footer reads
 * "Good fit". Loops every ~7s; shows the final state when reduced motion is
 * preferred. All names are fictional.
 */

const TRAITS = ["Textile machinery", "Micro or small", "Reorders quarterly"];

// Past customers as [left %, top %, tone]. "fit" dots sit near the centre.
const PAST: Array<[number, number, "fit" | "near" | "poor"]> = [
  [46, 44, "fit"],
  [55, 52, "fit"],
  [48, 57, "fit"],
  [36, 38, "near"],
  [64, 64, "near"],
  [30, 60, "near"],
  [18, 30, "poor"],
  [80, 74, "poor"],
  [22, 82, "poor"],
  [84, 40, "poor"],
];

// Kaveri's dot position for 0, 1, 2 and 3 traits matched.
const STEPS: Array<[number, number]> = [
  [94, 10],
  [78, 24],
  [66, 36],
  [53, 47],
];

export function ThumbIcpBullseye({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = enquiry outside, 1..3 = traits matched
  const [phase, setPhase] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setPhase(3);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setPhase(0);
      timers = [
        window.setTimeout(() => active && setPhase(1), 1100),
        window.setTimeout(() => active && setPhase(2), 2100),
        window.setTimeout(() => active && setPhase(3), 3100),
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

  const done = phase === 3;
  const [left, top] = STEPS[phase]!;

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
            <Crosshair size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Our ICP
          </span>
          <span className="truncate text-[9.5px] text-faint">3 traits</span>
          <span className="ml-auto flex-none rounded-full bg-background px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
            v1
          </span>
        </div>

        <div className="mt-2 flex items-center gap-3">
          {/* Bullseye */}
          <div className="relative size-[92px] flex-none">
            <span className="absolute inset-0 rounded-full border border-border bg-background" />
            <span className="absolute inset-[15%] rounded-full border border-border bg-surface" />
            <span
              className={cn(
                "absolute inset-[32%] rounded-full border transition-colors duration-500",
                done
                  ? "border-success-ink/40 bg-success-soft-bg"
                  : "border-info-ink/30 bg-info-soft-bg",
              )}
            />
            {PAST.map(([x, y, kind], i) => (
              <span
                key={i}
                className={cn(
                  "absolute size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full",
                  kind === "fit"
                    ? "bg-info-ink/70"
                    : kind === "near"
                      ? "bg-muted-foreground/50"
                      : "bg-muted-foreground/25",
                )}
                style={{ left: `${x}%`, top: `${y}%` }}
              />
            ))}
            {/* The new enquiry */}
            <span
              className={cn(
                "absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 transition-all duration-700 ease-out",
                done ? "bg-success-ink ring-success-ink/30" : "bg-warning ring-warning/30",
              )}
              style={{ left: `${left}%`, top: `${top}%` }}
            />
          </div>

          {/* Traits */}
          <div className="min-w-0 flex-1">
            <div className="truncate text-[10.5px] font-medium text-foreground">
              New enquiry: Kaveri Textiles
            </div>
            <ul className="mt-1 space-y-1">
              {TRAITS.map((trait, i) => {
                const hit = phase > i;
                return (
                  <li
                    key={trait}
                    className={cn(
                      "flex items-center gap-1.5 rounded-md px-1.5 py-[3px] text-[9.5px] transition-colors duration-300",
                      hit
                        ? "bg-success-soft-bg text-success-ink"
                        : "bg-background text-muted-foreground",
                    )}
                  >
                    <span
                      className={cn(
                        "flex size-3 flex-none items-center justify-center rounded-full border transition-colors duration-300",
                        hit ? "border-success-ink bg-success-ink text-surface" : "border-border",
                      )}
                    >
                      {hit && <Check size={8} strokeWidth={3} aria-hidden="true" />}
                    </span>
                    <span className="truncate">{trait}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-2 flex items-center gap-1 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <span className={cn("truncate transition-colors", done && "text-success-ink")}>
            {done ? "Good fit: matches 3 of 3 traits" : `Checking fit: ${phase} of 3 traits`}
          </span>
        </div>
      </div>
    </div>
  );
}
