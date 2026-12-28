import { useEffect, useRef, useState } from "react";
import { BookOpen, FileSpreadsheet, FileText, HelpCircle, Phone, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Thumbnail for "Sales onboarding: how to get a new sales rep selling in 90
 * days". A new rep's question drawn as a flashcard. On scroll-in, the card
 * flips over to show the answer from Ask HeiGin with the record or document
 * it came from, then fades and the next question takes its place: lead time
 * from the product guide, the last quote to the account, and who signs off
 * orders from a call summary. The footer counts questions answered in the
 * rep's first week. Loops every ~10.8s; shows the first answer when reduced
 * motion is preferred. All names are fictional.
 */
const cards = [
  {
    question: "What's our lead time on 5-ply boxes?",
    answer: "12 working days from artwork sign-off.",
    icon: FileText,
    cite: "Product guide.pdf · p.4",
  },
  {
    question: "What did we quote Kaveri Textiles last time?",
    answer: "Q-118 v2, ₹4.2L, freight extra.",
    icon: FileSpreadsheet,
    cite: "Quote Q-118 · 14 Nov",
  },
  {
    question: "Who signs off orders at Kaveri?",
    answer: "Ravi K, plant head. Purchase raises the PO.",
    icon: Phone,
    cite: "Call summary · 18 Nov",
  },
];

export function ThumbFlashcardFlip({ tone = "light" }: { tone?: "light" | "dark" } = {}) {
  const [index, setIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setFlipped(true);
      return;
    }
    let active = true;
    let timers: number[] = [];
    const run = (i: number) => {
      if (!active) return;
      timers.forEach(clearTimeout);
      setIndex(i);
      setFlipped(false);
      setVisible(true);
      timers = [
        window.setTimeout(() => active && setFlipped(true), 1100),
        window.setTimeout(() => active && setVisible(false), 2800),
        window.setTimeout(() => active && setFlipped(false), 3050),
        window.setTimeout(() => run((i + 1) % cards.length), 3600),
      ];
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          run(0);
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

  const card = cards[index]!;
  const CiteIcon = card.icon;
  const answered = index + (flipped || !visible ? 1 : 0);

  return (
    <div
      ref={ref}
      className="flex h-full w-full items-center justify-center overflow-hidden p-4"
      data-tone={tone}
    >
      <div className="w-full max-w-[290px] rounded-xl border border-border bg-surface p-3 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.3)]">
        {/* New rep header */}
        <div className="flex items-center gap-1.5">
          <span className="flex size-5 items-center justify-center rounded-full bg-info-soft-bg text-[8.5px] font-semibold text-info-ink">
            MS
          </span>
          <span className="text-[11px] font-semibold tracking-tight text-foreground">Meera S</span>
          <span className="text-[9.5px] text-faint">Joined Mon</span>
          <span className="ml-auto rounded-full bg-background px-1.5 py-0.5 text-[9.5px] font-medium text-muted-foreground">
            Week 1
          </span>
        </div>

        {/* Flashcard */}
        <div
          className={cn(
            "mt-2 h-[92px] transition-opacity duration-200 [perspective:800px]",
            visible ? "opacity-100" : "opacity-0",
          )}
        >
          <div
            className={cn(
              "relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d]",
              flipped ? "[transform:rotateY(180deg)]" : "[transform:rotateY(0deg)]",
            )}
          >
            {/* Front: the question */}
            <div
              className="absolute inset-0 flex flex-col justify-center gap-1.5 rounded-lg border border-border bg-background px-3 [-webkit-backface-visibility:hidden] [backface-visibility:hidden]"
              aria-hidden={flipped}
            >
              <span className="flex items-center gap-1 text-[9.5px] font-medium uppercase tracking-wide text-faint">
                <HelpCircle size={10} strokeWidth={1.9} aria-hidden="true" />
                Question {index + 1}
              </span>
              <p className="text-[12.5px] font-medium leading-snug text-foreground">
                {card.question}
              </p>
            </div>

            {/* Back: the answer with where it came from */}
            <div
              className="absolute inset-0 flex flex-col justify-center gap-1.5 rounded-lg border border-border bg-surface px-3 [-webkit-backface-visibility:hidden] [backface-visibility:hidden] [transform:rotateY(180deg)]"
              aria-hidden={!flipped}
            >
              <span className="flex items-center gap-1 text-[9.5px] font-medium uppercase tracking-wide text-info-ink">
                <Sparkles size={10} strokeWidth={1.9} aria-hidden="true" />
                Ask HeiGin
              </span>
              <p className="text-[12px] leading-snug text-foreground">{card.answer}</p>
              <span className="inline-flex w-fit items-center gap-1 rounded-md bg-info-soft-bg px-1.5 py-0.5 text-[9.5px] font-medium text-info-ink">
                <CiteIcon size={9} strokeWidth={2} aria-hidden="true" />
                {card.cite}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-2 flex items-center gap-1.5 border-t border-dashed border-border pt-1.5 text-[9.5px] text-muted-foreground">
          <BookOpen size={10} strokeWidth={1.8} className="text-faint" aria-hidden="true" />
          <span>Learning from the record</span>
          <span
            className={cn(
              "ml-auto rounded-full px-1.5 py-0.5 font-medium transition-colors duration-300",
              answered === cards.length
                ? "bg-success-soft-bg text-success-ink"
                : "bg-info-soft-bg text-info-ink",
            )}
          >
            {answered} of {cards.length} answered
          </span>
        </div>
      </div>
    </div>
  );
}
