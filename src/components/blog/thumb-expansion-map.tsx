import { useEffect, useRef, useState } from "react";
import { Check, MessageSquareText, Network } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Upselling and cross-selling: how to grow revenue from
 * existing B2B customers". A repeat buyer drawn as a small hub-and-spoke map:
 * the account in the middle, four of the seller's product lines around it.
 * Two lines are already bought (solid spokes), two are not (dashed spokes).
 * On scroll-in, a buying signal from a call appears in the footer, then the
 * spoke to the product the buyer asked about lights up and that line turns
 * into an opening. Loops every ~6.4s; shows the final state when reduced
 * motion is preferred. All names are fictional.
 */

type Status = "buying" | "open" | "signal";

interface Line {
  name: string;
  status: Status;
  /** Pill position, as classes, and the spoke's outer end in % of the map. */
  pos: string;
  x: number;
  y: number;
}

const lines: Line[] = [
  { name: "Cotton yarn", status: "buying", pos: "left-0 top-0", x: 32, y: 16 },
  { name: "Poly blend", status: "buying", pos: "left-0 bottom-0", x: 32, y: 84 },
  { name: "Reactive dyes", status: "signal", pos: "right-0 top-0", x: 68, y: 16 },
  { name: "Packaging", status: "open", pos: "right-0 bottom-0", x: 68, y: 84 },
];

export function ThumbExpansionMap({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0: two lines bought, 1: signal arrives, 2: spoke lit, line is an opening.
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
        window.setTimeout(() => active && setPhase(1), 1100),
        window.setTimeout(() => active && setPhase(2), 2200),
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

  const lit = phase >= 2;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 text-[10.5px]">
          <span className="flex size-5 items-center justify-center rounded-md bg-success-soft-bg text-success-ink">
            <Network size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight text-foreground">Sundaram Mills</span>
          <span className="ml-auto text-[9.5px] text-faint">Repeat buyer</span>
        </div>

        {/* Hub and spokes */}
        <div className="relative mt-2 h-[92px]" aria-hidden="true">
          <svg
            className="absolute inset-0 h-full w-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            {lines.map((l) => {
              const on = l.status === "buying" || (l.status === "signal" && lit);
              return (
                <line
                  key={l.name}
                  x1={50}
                  y1={50}
                  x2={l.x}
                  y2={l.y}
                  stroke="currentColor"
                  strokeWidth={1.4}
                  strokeDasharray={on ? undefined : "3 3"}
                  vectorEffect="non-scaling-stroke"
                  className={cn(
                    "transition-colors duration-500",
                    l.status === "buying" && "text-success-ink",
                    l.status === "signal" && (lit ? "text-info-ink" : "text-faint"),
                    l.status === "open" && "text-faint",
                  )}
                />
              );
            })}
          </svg>

          {/* Account hub */}
          <span className="absolute left-1/2 top-1/2 flex size-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-border bg-background text-[10.5px] font-semibold text-foreground shadow-sm">
            SM
          </span>

          {lines.map((l) => {
            const signal = l.status === "signal";
            return (
              <span
                key={l.name}
                className={cn(
                  "absolute flex w-[86px] flex-col rounded-md border px-1.5 py-1 leading-tight transition-colors duration-500",
                  l.pos,
                  l.status === "buying" && "border-success-soft-bg bg-success-soft-bg",
                  l.status === "open" && "border-dashed border-border bg-background",
                  signal && !lit && "border-dashed border-border bg-background",
                  signal && lit && "border-info-ink bg-info-soft-bg",
                  signal && phase === 1 && "animate-pulse",
                )}
              >
                <span className="truncate text-[10.5px] font-medium text-foreground">{l.name}</span>
                <span
                  className={cn(
                    "flex items-center gap-0.5 text-[9.5px]",
                    l.status === "buying" && "text-success-ink",
                    l.status === "open" && "text-faint",
                    signal && (lit ? "text-info-ink" : "text-faint"),
                  )}
                >
                  {l.status === "buying" && <Check size={9} strokeWidth={2.4} />}
                  {l.status === "buying" ? "Buying" : signal && lit ? "Opening" : "Not yet"}
                </span>
              </span>
            );
          })}
        </div>

        {/* Signal footer */}
        <div className="mt-2 flex items-center gap-1.5 border-t border-dashed border-border pt-1.5 text-[11px]">
          {phase === 0 ? (
            <span className="text-muted-foreground">Buys 2 of 4 product lines</span>
          ) : (
            <>
              <MessageSquareText
                size={11}
                strokeWidth={1.8}
                className="shrink-0 text-info-ink"
                aria-hidden="true"
              />
              <span className="truncate text-foreground">Asked about dye prices on call</span>
            </>
          )}
          <span
            className={cn(
              "ml-auto shrink-0 rounded px-1.5 py-px text-[9.5px] font-medium transition-colors duration-300",
              phase === 0 ? "bg-background text-faint" : "bg-info-soft-bg text-info-ink",
            )}
          >
            {phase === 0 ? "12 Dec" : "Buying signal"}
          </span>
        </div>
      </div>
    </div>
  );
}
