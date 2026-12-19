import { useEffect, useRef, useState } from "react";
import { FileText, Inbox, Mail, PhoneMissed, Store, UserRoundCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Lead management: how to stop leads leaking between ads,
 * portals and missed calls". Four lead sources sit in a row at the top and
 * their lines converge into one shared lead list below. On scroll-in, the
 * sources light up one at a time, each new lead drops into the top of the
 * list with its source tag and an owner already set, and the footer counts
 * the leads still without an owner (always zero). Starts filled, loops every ~6.6s; shows
 * the filled list when reduced motion is preferred. All names are fictional.
 */

type Source = { id: string; label: string; icon: LucideIcon };

const sources: Source[] = [
  { id: "form", label: "Ad form", icon: FileText },
  { id: "portal", label: "JustDial", icon: Store },
  { id: "missed", label: "Missed", icon: PhoneMissed },
  { id: "email", label: "Email", icon: Mail },
];

// One lead per source, in arrival order.
const leads = [
  { company: "Kaveri Textiles", source: "Ad form", owner: "Meera S" },
  { company: "Sundaram Mills", source: "JustDial", owner: "Arjun K" },
  { company: "+91 98•• ••41 20", source: "Missed call", owner: "Meera S" },
  { company: "Northwind Traders", source: "Email", owner: "Arjun K" },
];

const COUNT = leads.length;
// Lines from each chip centre (x) at the top down to one point at the bottom.
const X = [32.5, 97.5, 162.5, 227.5];

export function ThumbSourceMerge({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = empty list (briefly, at each loop restart), 1..4 = leads arrived; starts filled
  const [step, setStep] = useState(COUNT);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(COUNT);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [];
      for (let i = 1; i <= COUNT; i++) {
        timers.push(window.setTimeout(() => active && setStep(i), 300 + (i - 1) * 1300));
      }
      timers.push(window.setTimeout(schedule, 6600));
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

  const current = step - 1; // index of the source that just fired
  // Newest lead first; show the two most recent.
  const visible = leads.slice(0, step).reverse().slice(0, 2);

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Source chips */}
        <div className="grid grid-cols-4 gap-1">
          {sources.map((s, i) => {
            const Icon = s.icon;
            const lit = i === current;
            const done = i < step;
            return (
              <div
                key={s.id}
                className={cn(
                  "flex min-w-0 items-center justify-center gap-1 rounded-md border px-1 py-[3px] transition-colors duration-500",
                  lit
                    ? "border-info-soft-bg bg-info-soft-bg text-info-ink"
                    : done
                      ? "border-border bg-background text-muted-foreground"
                      : "border-border bg-background text-faint",
                )}
              >
                <Icon size={10} strokeWidth={1.8} aria-hidden="true" className="shrink-0" />
                <span className="truncate text-[9.5px] font-medium leading-none">{s.label}</span>
              </div>
            );
          })}
        </div>

        {/* Converging lines */}
        <svg viewBox="0 0 260 14" className="block h-[14px] w-full" aria-hidden="true">
          {X.map((x, i) => (
            <path
              key={x}
              d={`M${x} 0 C${x} 7, 130 7, 130 14`}
              fill="none"
              stroke="currentColor"
              strokeWidth={1.4}
              vectorEffect="non-scaling-stroke"
              className={cn(
                "transition-colors duration-500",
                i === current ? "text-info-ink" : "text-border",
              )}
            />
          ))}
        </svg>

        {/* Shared lead list */}
        <div className="rounded-md border border-border bg-background px-2 py-1.5">
          <div className="flex items-center gap-1.5">
            <Inbox size={11} strokeWidth={1.8} aria-hidden="true" className="text-foreground" />
            <span className="text-[11px] font-semibold tracking-tight text-foreground">
              One lead list
            </span>
            <span className="ml-auto rounded-full bg-info-soft-bg px-1.5 py-0.5 text-[9.5px] font-medium tabular-nums text-info-ink">
              {step} new today
            </span>
          </div>
          <div className="mt-1 flex h-[52px] flex-col gap-[3px] overflow-hidden">
            {visible.map((l, i) => (
              <div
                key={l.company}
                className={cn(
                  "flex items-center gap-1.5 rounded border border-border bg-surface px-1.5 py-[3px]",
                  i === 0 && "animate-in fade-in slide-in-from-top-1 duration-500",
                )}
              >
                <span className="min-w-0 truncate text-[10.5px] font-medium text-foreground">
                  {l.company}
                </span>
                <span className="flex-none text-[9.5px] text-faint">{l.source}</span>
                <span className="ml-auto flex flex-none items-center gap-0.5 rounded-full bg-success-soft-bg px-1.5 py-[1px] text-[9.5px] font-medium text-success-ink">
                  <UserRoundCheck size={9} strokeWidth={2} aria-hidden="true" />
                  {l.owner}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-2 flex items-center gap-1.5 rounded-md border border-dashed border-border bg-background px-2 py-1 text-[10px] text-muted-foreground">
          <UserRoundCheck
            size={10}
            strokeWidth={1.8}
            aria-hidden="true"
            className="shrink-0 text-success-ink"
          />
          <span className="truncate">Four sources · one list · 0 leads without an owner</span>
        </div>
      </div>
    </div>
  );
}
