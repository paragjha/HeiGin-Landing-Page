import type { ComponentType } from "react";
import { ThumbAgenticCrm } from "./thumb-agentic-crm";
import { ThumbFollowUps } from "./thumb-follow-ups";
import { ThumbAgentTrust } from "./thumb-agent-trust";
import { ThumbDpdpReadiness } from "./thumb-dpdp-readiness";
import { ThumbLeadIntent } from "./thumb-lead-intent";
import { ThumbSheetImport } from "./thumb-sheet-import";
import { ThumbGroundedReply } from "./thumb-grounded-reply";
import { ThumbPipelineStages } from "./thumb-pipeline-stages";
import { ThumbGstQuote } from "./thumb-gst-quote";
import { ThumbCallCapture } from "./thumb-call-capture";
import { ThumbResponseDecay } from "./thumb-response-decay";
import { ThumbRuleOrAgent } from "./thumb-rule-or-agent";
import { ThumbLostReason } from "./thumb-lost-reason";
import { ThumbHinglishTranscript } from "./thumb-hinglish-transcript";
import { ThumbAccountHandover } from "./thumb-account-handover";
import { ThumbQuietAccount } from "./thumb-quiet-account";
import { ThumbAskBeforeCall } from "./thumb-ask-before-call";
import { ThumbPaymentDueRing } from "./thumb-payment-due-ring";
import { ThumbRecordSpotCheck } from "./thumb-record-spot-check";
import { ThumbGiveGetBalance } from "./thumb-give-get-balance";
import { ThumbForecastRollup } from "./thumb-forecast-rollup";
import { ThumbNextStepShortlist } from "./thumb-next-step-shortlist";
import { ThumbQualificationStamp } from "./thumb-qualification-stamp";
import { ThumbObjectionThread } from "./thumb-objection-thread";
import { ThumbEmailTimeline } from "./thumb-email-timeline";
import { ThumbCycleCalendar } from "./thumb-cycle-calendar";
import { ThumbExpansionMap } from "./thumb-expansion-map";
import { ThumbWarmingSteps } from "./thumb-warming-steps";
import { ThumbSourceMerge } from "./thumb-source-merge";
import { ThumbFunnelSteps } from "./thumb-funnel-steps";
import { ThumbBuyerTree } from "./thumb-buyer-tree";
import { ThumbExpoCardStack } from "./thumb-expo-card-stack";
import { ThumbReplySorter } from "./thumb-reply-sorter";
import { ThumbAgentRepVenn } from "./thumb-agent-rep-venn";
import { ThumbReviewScatter } from "./thumb-review-scatter";
import { ThumbTabCollapse } from "./thumb-tab-collapse";
import { ThumbPlaybookSpread } from "./thumb-playbook-spread";
import { ThumbFlashcardFlip } from "./thumb-flashcard-flip";
import { ThumbIcpBullseye } from "./thumb-icp-bullseye";
import { ThumbBidGauge } from "./thumb-bid-gauge";
import { ThumbPlanSwimlanes } from "./thumb-plan-swimlanes";
import { ThumbKeyAccountSeats } from "./thumb-key-account-seats";
import { ThumbWeekDonut } from "./thumb-week-donut";

/**
 * Registry mapping a blog post's `thumb` frontmatter value to its coded
 * thumbnail React component. Add an entry here whenever a new post lands,
 * then reference it by key in the post's frontmatter.
 *
 * Each component takes an optional `tone="light" | "dark"` prop. The
 * NewsroomCard renders a dark backdrop; the article hero renders light.
 */
export type ThumbKey =
  | "agentic-crm"
  | "follow-ups"
  | "agent-trust"
  | "dpdp-readiness"
  | "lead-intent"
  | "sheet-import"
  | "grounded-reply"
  | "pipeline-stages"
  | "gst-quote"
  | "call-capture"
  | "response-decay"
  | "rule-or-agent"
  | "lost-reason"
  | "hinglish-transcript"
  | "account-handover"
  | "quiet-account"
  | "ask-before-call"
  | "payment-due-ring"
  | "record-spot-check"
  | "give-get-balance"
  | "forecast-rollup"
  | "next-step-shortlist"
  | "qualification-stamp"
  | "objection-thread"
  | "email-timeline"
  | "cycle-calendar"
  | "expansion-map"
  | "warming-steps"
  | "source-merge"
  | "funnel-steps"
  | "buyer-tree"
  | "expo-card-stack"
  | "reply-sorter"
  | "agent-rep-venn"
  | "review-scatter"
  | "tab-collapse"
  | "playbook-spread"
  | "flashcard-flip"
  | "icp-bullseye"
  | "bid-gauge"
  | "plan-swimlanes"
  | "key-account-seats"
  | "week-donut";

export const blogThumbs: Record<ThumbKey, ComponentType<{ tone?: "light" | "dark" }>> = {
  "agentic-crm": ThumbAgenticCrm,
  "follow-ups": ThumbFollowUps,
  "agent-trust": ThumbAgentTrust,
  "dpdp-readiness": ThumbDpdpReadiness,
  "lead-intent": ThumbLeadIntent,
  "sheet-import": ThumbSheetImport,
  "grounded-reply": ThumbGroundedReply,
  "pipeline-stages": ThumbPipelineStages,
  "gst-quote": ThumbGstQuote,
  "call-capture": ThumbCallCapture,
  "response-decay": ThumbResponseDecay,
  "rule-or-agent": ThumbRuleOrAgent,
  "lost-reason": ThumbLostReason,
  "hinglish-transcript": ThumbHinglishTranscript,
  "account-handover": ThumbAccountHandover,
  "quiet-account": ThumbQuietAccount,
  "ask-before-call": ThumbAskBeforeCall,
  "payment-due-ring": ThumbPaymentDueRing,
  "record-spot-check": ThumbRecordSpotCheck,
  "give-get-balance": ThumbGiveGetBalance,
  "forecast-rollup": ThumbForecastRollup,
  "next-step-shortlist": ThumbNextStepShortlist,
  "qualification-stamp": ThumbQualificationStamp,
  "objection-thread": ThumbObjectionThread,
  "email-timeline": ThumbEmailTimeline,
  "cycle-calendar": ThumbCycleCalendar,
  "expansion-map": ThumbExpansionMap,
  "warming-steps": ThumbWarmingSteps,
  "source-merge": ThumbSourceMerge,
  "funnel-steps": ThumbFunnelSteps,
  "buyer-tree": ThumbBuyerTree,
  "expo-card-stack": ThumbExpoCardStack,
  "reply-sorter": ThumbReplySorter,
  "agent-rep-venn": ThumbAgentRepVenn,
  "review-scatter": ThumbReviewScatter,
  "tab-collapse": ThumbTabCollapse,
  "playbook-spread": ThumbPlaybookSpread,
  "flashcard-flip": ThumbFlashcardFlip,
  "icp-bullseye": ThumbIcpBullseye,
  "bid-gauge": ThumbBidGauge,
  "plan-swimlanes": ThumbPlanSwimlanes,
  "key-account-seats": ThumbKeyAccountSeats,
  "week-donut": ThumbWeekDonut,
};

export function isThumbKey(value: unknown): value is ThumbKey {
  return typeof value === "string" && value in blogThumbs;
}
