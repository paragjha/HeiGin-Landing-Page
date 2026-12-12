import { useEffect, useRef, useState } from "react";
import { Check, Compass, Phone, Mail, Percent, Ban } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Next best action in sales: how AI decides what each deal
 * needs next". A Deal brief shortlist for one deal: three candidate next
 * steps, each with a horizontal fit bar. On scroll-in, the bars grow, the
 * discount row is struck out by a rule, the reminder email dims, and the
 * call row wins with its reason underneath. Loops every ~6.6s; shows the
 * final state when reduced motion is preferred. All names are fictional.
 */

type Row = {
  id: "call" | "email" | "discount";
  label: string;
  icon: typeof Phone;
  fit: number;
};

const ROWS: Row[] = [
  { id: "call", label: "Call Ravi about freight terms", icon: Phone, fit: 88 },
  { id: "email", label: "Send a reminder email", icon: Mail, fit: 46 },
  { id: "discount", label: "Offer a 5% discount", icon: Percent, fit: 22 },
];

export function ThumbNextStepShortlist({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = empty, 1 = bars weighed, 2 = rule filters discount, 3 = winner picked
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(3);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [
        window.setTimeout(() => active && setStep(1), 500),
        window.setTimeout(() => active && setStep(2), 1900),
        window.setTimeout(() => active && setStep(3), 3100),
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

  const picked = step >= 3;
  const status = picked ? "Picked" : step >= 1 ? "Weighing" : "Reading";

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
            <Compass size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="truncate text-[10.5px] font-semibold tracking-tight text-foreground">
            Deal brief · Sundaram Mills
          </span>
          <span className="ml-auto shrink-0 rounded-full border border-border bg-background px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
            {status}
          </span>
        </div>

        {/* Candidate rows */}
        <div className="mt-2 space-y-1">
          {ROWS.map((row) => {
            const Icon = row.icon;
            const filtered = row.id === "discount" && step >= 2;
            const winner = row.id === "call" && picked;
            const dimmed = row.id === "email" && picked;
            return (
              <div
                key={row.id}
                className={cn(
                  "flex items-center gap-1.5 rounded-md border px-2 py-1 transition-colors duration-500",
                  winner
                    ? "border-success-ink/40 bg-success-soft-bg"
                    : "border-border bg-background",
                  (dimmed || filtered) && "opacity-60",
                )}
              >
                <Icon
                  size={10}
                  strokeWidth={1.9}
                  aria-hidden="true"
                  className={cn("shrink-0", winner ? "text-success-ink" : "text-faint")}
                />
                <span
                  className={cn(
                    "truncate text-[10.5px] font-medium",
                    winner ? "text-success-ink" : "text-foreground",
                    filtered && "text-muted-foreground line-through",
                  )}
                >
                  {row.label}
                </span>
                <div className="ml-auto h-1 w-10 shrink-0 overflow-hidden rounded-full bg-border">
                  <div
                    className={cn(
                      "h-full rounded-full transition-[width] duration-700 ease-out",
                      winner ? "bg-success-ink" : filtered ? "bg-danger-ink" : "bg-info-ink",
                    )}
                    style={{ width: step >= 1 ? `${row.fit}%` : "0%" }}
                  />
                </div>
                {winner && (
                  <Check
                    size={11}
                    strokeWidth={2.4}
                    aria-hidden="true"
                    className="shrink-0 text-success-ink"
                  />
                )}
                {filtered && (
                  <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-danger-soft-bg px-1.5 text-[9.5px] font-medium text-danger-ink">
                    <Ban size={8} strokeWidth={2} aria-hidden="true" />
                    Rule
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Reason */}
        <div className="mt-2 flex items-center gap-1.5 rounded-md border border-dashed border-border bg-background px-2 py-1 text-[10px] text-muted-foreground">
          <span className="truncate">
            {picked
              ? "Why: Ravi asked about freight on the 9 Dec call"
              : "Copilot proposes · you confirm"}
          </span>
        </div>
      </div>
    </div>
  );
}
