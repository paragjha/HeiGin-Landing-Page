import { useEffect, useRef, useState } from "react";
import { ArrowRight, Building2, FileText, History, ListTodo, Mail, PhoneCall } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Sales account handover: what to do when a salesperson
 * leaves". An account header with an owner change: the leaving rep on the
 * left, the new owner on the right. On scroll-in, a marker travels from one
 * owner to the other, then the account's history (emails, calls, quotes and
 * open tasks) lights up tile by tile as it stays with the account, and the
 * footer records the confirmed change. Loops every ~6.6s; shows the final
 * state when reduced motion is preferred. All names and counts are fictional.
 */

const tiles = [
  { id: "emails", label: "Emails", count: 42, icon: Mail },
  { id: "calls", label: "Calls", count: 9, icon: PhoneCall },
  { id: "quotes", label: "Quotes", count: 3, icon: FileText },
  { id: "tasks", label: "Tasks", count: 4, icon: ListTodo },
] as const;

export function ThumbAccountHandover({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  // 0 = old owner, 1 = moving, 2..5 = tiles carried, 6 = confirmed
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(6);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [
        window.setTimeout(() => active && setStep(1), 800),
        window.setTimeout(() => active && setStep(2), 1900),
        window.setTimeout(() => active && setStep(3), 2400),
        window.setTimeout(() => active && setStep(4), 2900),
        window.setTimeout(() => active && setStep(5), 3400),
        window.setTimeout(() => active && setStep(6), 4100),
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

  const moved = step >= 1;
  const confirmed = step >= 6;

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Account header */}
        <div className="flex items-center gap-2">
          <span className="flex size-5 items-center justify-center rounded-md bg-info-soft-bg text-info-ink">
            <Building2 size={11} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="text-[11.5px] font-semibold tracking-tight text-foreground">
            Sundaram Mills
          </span>
          <span className="ml-auto rounded-full bg-sidebar px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
            Account owner
          </span>
        </div>

        {/* Owner change */}
        <div className="mt-2.5 flex items-center gap-1.5">
          <div
            className={cn(
              "flex min-w-0 flex-1 items-center gap-1.5 rounded-md border border-border px-1.5 py-1 transition-opacity duration-500",
              moved ? "bg-background opacity-60" : "bg-background",
            )}
          >
            <span className="flex size-5 flex-none items-center justify-center rounded-full bg-sidebar text-[9px] font-semibold text-muted-foreground">
              RK
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[10.5px] font-medium text-foreground">
                Ravi K
              </span>
              <span className="block truncate text-[9.5px] text-faint">Leaving 31 Dec</span>
            </span>
          </div>

          <span className="relative flex h-5 w-7 flex-none items-center" aria-hidden="true">
            <span className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 border-t border-dashed border-border" />
            <span
              className={cn(
                "absolute top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-info-ink transition-all duration-700 ease-out",
                moved ? "left-[calc(100%-6px)]" : "left-0",
              )}
            />
            <ArrowRight
              size={10}
              strokeWidth={2}
              aria-hidden="true"
              className="absolute -right-0.5 top-1/2 -translate-y-1/2 text-faint"
            />
          </span>

          <div
            className={cn(
              "flex min-w-0 flex-1 items-center gap-1.5 rounded-md border px-1.5 py-1 transition-colors duration-500",
              moved
                ? "border-success-ink/30 bg-success-soft-bg"
                : "border-dashed border-border bg-background",
            )}
          >
            <span
              className={cn(
                "flex size-5 flex-none items-center justify-center rounded-full text-[9px] font-semibold transition-colors duration-500",
                moved ? "bg-success-ink text-background" : "bg-sidebar text-faint",
              )}
            >
              MS
            </span>
            <span className="min-w-0">
              <span className="block truncate text-[10.5px] font-medium text-foreground">
                Meera S
              </span>
              <span
                className={cn(
                  "block truncate text-[9.5px]",
                  moved ? "text-success-ink" : "text-faint",
                )}
              >
                New owner
              </span>
            </span>
          </div>
        </div>

        {/* History that moves with the account */}
        <div className="mt-2 grid grid-cols-4 gap-1">
          {tiles.map((t, i) => {
            const on = step >= i + 2;
            const Icon = t.icon;
            return (
              <div
                key={t.id}
                className={cn(
                  "rounded-md border px-1.5 py-1 transition-colors duration-500",
                  on ? "border-info-ink/25 bg-info-soft-bg" : "border-border bg-background",
                )}
              >
                <span className="flex items-center gap-1">
                  <Icon
                    size={10}
                    strokeWidth={1.8}
                    aria-hidden="true"
                    className={on ? "text-info-ink" : "text-faint"}
                  />
                  <span
                    className={cn(
                      "text-[12px] font-semibold leading-none tabular-nums",
                      on ? "text-info-ink" : "text-muted-foreground",
                    )}
                  >
                    {t.count}
                  </span>
                </span>
                <span className="mt-0.5 block truncate text-[9.5px] text-muted-foreground">
                  {t.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-2 flex items-center gap-1.5 rounded-md border border-dashed border-border bg-background px-2 py-1 text-[10px] text-muted-foreground">
          <History size={10} strokeWidth={1.8} aria-hidden="true" className="shrink-0 text-faint" />
          <span className="truncate">
            {confirmed
              ? "Owner changed · history kept · in audit log"
              : "Copilot proposed · awaiting Confirm"}
          </span>
        </div>
      </div>
    </div>
  );
}
