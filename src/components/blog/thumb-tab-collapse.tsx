import { useEffect, useRef, useState } from "react";
import { FileSpreadsheet, Layers, ListChecks, Mail, NotebookPen } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Customer 360 view: how to put every customer's history in
 * one place your team and AI can use". A tab strip with four tabs open for
 * one customer (Inbox, Quotes, Calls, Tasks), each holding one
 * fragment of the relationship. On scroll-in, the tabs slide shut into a
 * single "Kaveri Textiles" tab, the fragments give way to one account view
 * with counts for emails, calls, quotes and tasks plus the next step, and
 * the footer chip moves from "4 tabs open" to "1 record". Loops every
 * ~6.6s; shows the final state when reduced motion is preferred. All names
 * are fictional.
 */
export function ThumbTabCollapse({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  const [step, setStep] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(2);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const schedule = () => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setStep(0);
      timers = [
        window.setTimeout(() => active && setStep(1), 1400),
        window.setTimeout(() => active && setStep(2), 2400),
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

  const merging = step >= 1;
  const merged = step >= 2;

  const tabs = [
    { icon: Mail, label: "Inbox", fragment: "Re: sample for Q-118" },
    { icon: FileSpreadsheet, label: "Quotes", fragment: "Q-118 · ₹4.2L · v2" },
    { icon: NotebookPen, label: "Calls", fragment: "Wants bulk rate" },
    { icon: ListChecks, label: "Tasks", fragment: "Send sample by Thu" },
  ];

  const counts = [
    { label: "Emails", value: "12" },
    { label: "Calls", value: "4" },
    { label: "Quotes", value: "2" },
    { label: "Tasks", value: "3" },
  ];

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* Tab strip */}
        <div className="flex items-end gap-1 rounded-t-lg bg-background px-1 pt-1">
          {tabs.map(({ icon: Icon, label }, i) => {
            const first = i === 0;
            const hidden = merging && !first;
            return (
              <span
                key={label}
                className={cn(
                  "flex min-w-0 items-center gap-1 overflow-hidden whitespace-nowrap rounded-t-md text-[9.5px] font-medium transition-all duration-500",
                  first ? "bg-surface text-foreground" : "bg-transparent text-muted-foreground",
                  hidden
                    ? "max-w-0 px-0 opacity-0"
                    : "max-w-[130px] shrink-0 px-1.5 py-1 opacity-100",
                )}
                style={{ transitionDelay: hidden ? `${(3 - i) * 90}ms` : "0ms" }}
              >
                {first && merged ? (
                  <span className="flex size-3.5 items-center justify-center rounded-[4px] bg-info-soft-bg text-[7.5px] font-semibold text-info-ink">
                    KT
                  </span>
                ) : (
                  <Icon size={10} strokeWidth={1.9} aria-hidden="true" />
                )}
                <span className="truncate">{first && merged ? "Kaveri Textiles" : label}</span>
              </span>
            );
          })}
        </div>

        {/* Tab body: fragments, then one account view */}
        <div className="relative h-[100px] rounded-b-lg border border-t-0 border-border bg-surface">
          <ul
            className={cn(
              "absolute inset-0 flex flex-col justify-center gap-1 px-2.5 transition-opacity duration-300",
              merging ? "opacity-0" : "opacity-100",
            )}
            aria-hidden={merging}
          >
            {tabs.map(({ icon: Icon, label, fragment }) => (
              <li key={label} className="flex items-center gap-1.5 text-[10.5px]">
                <Icon size={10} strokeWidth={1.9} className="text-faint" aria-hidden="true" />
                <span className="w-[40px] shrink-0 truncate text-[9.5px] text-faint">{label}</span>
                <span className="truncate text-muted-foreground">{fragment}</span>
              </li>
            ))}
          </ul>

          <div
            className={cn(
              "absolute inset-0 flex flex-col justify-center gap-2 px-2.5 transition-all duration-500",
              merged ? "translate-y-0 opacity-100" : "translate-y-1 opacity-0",
            )}
            aria-hidden={!merged}
          >
            <div className="flex items-baseline gap-1.5">
              <span className="text-[12px] font-semibold tracking-tight text-foreground">
                Kaveri Textiles
              </span>
              <span className="text-[9.5px] text-faint">3 contacts</span>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {counts.map(({ label, value }) => (
                <span
                  key={label}
                  className="flex flex-col items-center rounded-md bg-background py-1 leading-tight"
                >
                  <span className="text-[11.5px] font-semibold text-foreground">{value}</span>
                  <span className="text-[9.5px] text-muted-foreground">{label}</span>
                </span>
              ))}
            </div>
            <p className="text-[10.5px] text-muted-foreground">
              Next: <span className="font-medium text-foreground">send sample, Thu</span>
            </p>
          </div>
        </div>

        <div className="mt-2 flex items-center gap-1.5 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <Layers
            size={10}
            strokeWidth={1.8}
            className={merged ? "text-info-ink" : "text-faint"}
            aria-hidden="true"
          />
          <span>Customer view</span>
          <span
            className={cn(
              "ml-auto rounded-full px-1.5 py-0.5 font-medium transition-colors duration-300",
              merged
                ? "bg-success-soft-bg text-success-ink"
                : merging
                  ? "bg-info-soft-bg text-info-ink"
                  : "bg-warning-soft-bg text-warning-ink",
            )}
          >
            {merged ? "1 record" : merging ? "Merging" : "4 tabs open"}
          </span>
        </div>
      </div>
    </div>
  );
}
