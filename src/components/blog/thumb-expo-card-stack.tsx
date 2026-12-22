import { useEffect, useRef, useState } from "react";
import { CalendarCheck, Layers, StickyNote } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Trade show lead follow-up: how to turn expo visitors into
 * B2B deals". The leads from one expo drawn as a fanned stack of lead cards.
 * On scroll-in, the stack fans out, the top card (Meera S at Kaveri
 * Textiles) lifts, its booth note appears with a Hot tier chip, and the
 * footer shows the agreed call added to the Today list. Loops every ~6.4s;
 * shows the final state when reduced motion is preferred. All names are
 * fictional.
 */

const FINAL = 3;

export function ThumbExpoCardStack({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0: stacked, 1: fanned, 2: top card lifted with note, 3: task added.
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
        window.setTimeout(() => active && setPhase(1), 700),
        window.setTimeout(() => active && setPhase(2), 1900),
        window.setTimeout(() => active && setPhase(3), 3100),
        window.setTimeout(schedule, 6400),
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

  const fanned = phase >= 1;
  const lifted = phase >= 2;
  const tasked = phase >= 3;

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
            <Layers size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[11.5px] font-semibold tracking-tight text-foreground">
            Expo leads, day 2
          </span>
          <span className="ml-auto flex-none rounded-full bg-background px-1.5 py-0.5 text-[9.5px] font-medium tabular-nums text-muted-foreground">
            42 cards
          </span>
        </div>

        {/* Fanned stack */}
        <div
          className={cn(
            "relative mt-2 transition-[height] duration-700 ease-out",
            fanned ? "h-[98px]" : "h-[64px]",
          )}
          aria-hidden="true"
        >
          {[
            { name: "Northwind Traders", who: "Arjun P", inset: "inset-x-8", y: 0, angle: -1 },
            { name: "Sundaram Mills", who: "Ravi K", inset: "inset-x-6", y: 15, angle: 0 },
          ].map((c) => (
            <div
              key={c.name}
              className={cn(
                "absolute top-0 flex items-center justify-between gap-2 rounded-lg border border-border bg-background px-2 pb-8 pt-[3px] leading-none transition-transform duration-700 ease-out",
                c.inset,
              )}
              style={{
                transform: fanned
                  ? `translateY(${c.y}px) rotate(${c.angle}deg)`
                  : "translateY(0px) rotate(0deg)",
              }}
            >
              <span className="truncate text-[9.5px] font-medium text-muted-foreground">
                {c.name}
              </span>
              <span className="flex-none text-[9.5px] text-faint">{c.who}</span>
            </div>
          ))}
          <div
            className={cn(
              "absolute inset-x-4 rounded-lg border bg-surface px-2.5 py-1.5 transition-all duration-700 ease-out",
              fanned ? "top-[34px]" : "top-0",
              lifted
                ? "-translate-y-1 border-info-ink shadow-[0_6px_14px_-6px_rgba(0,0,0,0.35)]"
                : "border-border",
            )}
          >
            <div className="flex items-center gap-1.5">
              <span className="flex size-5 flex-none items-center justify-center rounded-full bg-info-soft-bg text-[9.5px] font-semibold text-info-ink">
                MS
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[11px] font-semibold leading-tight text-foreground">
                  Meera S
                </span>
                <span className="block truncate text-[9.5px] leading-tight text-muted-foreground">
                  Kaveri Textiles · Purchase
                </span>
              </span>
              <span
                className={cn(
                  "ml-auto flex-none rounded-full px-1.5 py-0.5 text-[9.5px] font-medium transition-all duration-500",
                  lifted
                    ? "bg-danger-soft-bg text-danger-ink opacity-100"
                    : "bg-background text-faint opacity-0",
                )}
              >
                Hot
              </span>
            </div>
            <div
              className={cn(
                "mt-1 flex items-start gap-1 overflow-hidden text-[10px] leading-snug text-foreground transition-all duration-500",
                lifted ? "max-h-8 opacity-100" : "max-h-0 opacity-0",
              )}
            >
              <StickyNote
                size={10}
                strokeWidth={1.8}
                className="mt-[1px] shrink-0 text-warning"
                aria-hidden="true"
              />
              <span className="truncate">2,000 m twill, samples by Fri</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-1 flex items-center gap-1.5 rounded-md border border-dashed border-border bg-background px-2 py-1 text-[10px] text-muted-foreground">
          <CalendarCheck
            size={10}
            strokeWidth={1.8}
            aria-hidden="true"
            className={cn("shrink-0 transition-colors", tasked ? "text-success-ink" : "text-faint")}
          />
          <span className="truncate">
            {tasked ? "On Today: call Meera S, Tue 11:00" : "Sort the stack before tomorrow"}
          </span>
        </div>
      </div>
    </div>
  );
}
