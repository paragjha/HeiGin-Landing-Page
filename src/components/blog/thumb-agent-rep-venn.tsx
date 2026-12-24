import { useEffect, useRef, useState } from "react";
import { Bot, Check, UserRound, UsersRound } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "AI SDR: what an AI sales development rep can do, and where
 * a person still signs off". Who does what, drawn as two overlapping circles:
 * the agent on the left (research, drafts), the rep on the right
 * (calls, pricing). On scroll-in, the circles slide together, the overlap
 * lights up with "Approve", and the footer shows the draft going out
 * under the rep's name. Loops every ~6.4s.
 */
export function ThumbAgentRepVenn({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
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
        window.setTimeout(() => active && setPhase(1), 900),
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

  const together = phase >= 1;
  const lit = phase >= 2;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        <div className="flex items-center gap-2 text-[10.5px]">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <UsersRound size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="font-semibold tracking-tight text-foreground">
            AI SDR · who does what
          </span>
          <span className="ml-auto text-[9.5px] text-faint">Inbound replies</span>
        </div>

        {/* Two overlapping circles */}
        <div className="relative mt-2 h-[112px]" aria-hidden="true">
          <div
            className={cn(
              "absolute left-1/2 top-1/2 flex size-[108px] -translate-y-1/2 flex-col items-start justify-center rounded-full border border-info-ink/30 bg-info-soft-bg/80 pl-3 transition-transform duration-700 ease-out",
              together ? "-translate-x-[90px]" : "-translate-x-[112px]",
            )}
          >
            <span className="flex items-center gap-1 text-[10px] font-semibold text-info-ink">
              <Bot size={10} strokeWidth={2} />
              Agent
            </span>
            <span className="mt-1 text-[9.5px] leading-tight text-muted-foreground">Research</span>
            <span className="text-[9.5px] leading-tight text-muted-foreground">Drafts</span>
          </div>
          <div
            className={cn(
              "absolute left-1/2 top-1/2 flex size-[108px] -translate-y-1/2 flex-col items-end justify-center rounded-full border border-success-ink/30 bg-success-soft-bg/60 pr-3 text-right transition-transform duration-700 ease-out",
              together ? "-translate-x-[18px]" : "translate-x-[4px]",
            )}
          >
            <span className="flex items-center gap-1 text-[10px] font-semibold text-success-ink">
              Rep
              <UserRound size={10} strokeWidth={2} />
            </span>
            <span className="mt-1 text-[9.5px] leading-tight text-muted-foreground">Calls</span>
            <span className="text-[9.5px] leading-tight text-muted-foreground">Pricing</span>
          </div>

          {/* Overlap label */}
          <span
            className={cn(
              "absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center rounded-md border px-1 py-1 text-center leading-tight transition-all duration-500",
              lit
                ? "border-info-ink bg-background opacity-100"
                : "border-dashed border-border bg-background opacity-0",
              phase === 1 && "opacity-60",
            )}
          >
            <Check size={10} strokeWidth={2.4} className="text-info-ink" />
            <span className="text-[9.5px] font-semibold text-foreground">Approve</span>
          </span>
        </div>

        {/* Footer */}
        <div className="mt-2 flex items-center gap-1.5 border-t border-dashed border-border pt-1.5 text-[11px]">
          <span className="truncate text-muted-foreground">
            {lit ? "Reply to Kaveri Textiles" : "Every send has a named owner"}
          </span>
          <span
            className={cn(
              "ml-auto shrink-0 rounded px-1.5 py-px text-[9.5px] font-medium transition-colors duration-300",
              lit ? "bg-success-soft-bg text-success-ink" : "bg-background text-faint",
            )}
          >
            {lit ? "Sent by Meera S" : "Draft"}
          </span>
        </div>
      </div>
    </div>
  );
}
