---
title: "Next best action in sales: how AI decides what each deal needs next"
summary: A next best action is the single most useful step a seller can take on a deal right now, picked from what the buyer has said and done. Here is how next best action works in a CRM, where AI helps, and why a person should still confirm it.
category: Agentic CRM
date: 2026-12-12
slug: next-best-action
thumb: next-step-shortlist
keyword: next best action
---

## Next best action in sales: how AI decides what each deal needs next

A **next best action** is the one step a seller should take on a deal right now, chosen from everything the buyer has said and done so far. In a CRM, it works by reading the deal's history, spotting what changed, listing the possible moves, ruling out the ones your policies forbid, and ranking the rest by the evidence. AI makes this fast enough to run on every deal, every day. A person should still confirm any action that reaches the customer.

## What is a next best action?

It is a recommendation, attached to one customer or deal, that answers a simple question: what should happen next, and why? A good one names the action, the person it is for and the reason, such as "Call Ravi about the freight terms he asked about on Tuesday."

Bain describes next best action models as tools that recommend, in real time, what a sales or service person should do with a customer, based on the customer's profile, past actions and needs ([Bain](https://www.bain.com/insights/customer-experience-tools-next-best-action-model/)). Pipedrive's guide makes a useful distinction: the action is chosen for what the individual customer needs, not just for what the business wants to sell them ([Pipedrive](https://www.pipedrive.com/en/blog/next-best-action)).

The idea is old. Every good sales manager asks "what's the next step?" in a pipeline review. What has changed is that software can now ask that question of every open deal, not just the five discussed on Monday.

## Why does the next step matter so much?

Because a deal without an agreed next step usually stops moving. Gong Labs analysed 8,382 deals and reported a close rate of 20% when next steps were discussed, against 5% when they were not ([Gong](https://www.gong.io/blog/driving-next-steps-isnt-enough-this-is-what-really-moves-deals-forward)).

The same article found that what is discussed matters too. Sellers who spent calls listing product features were much less likely to earn a follow-up call than those who talked about the buyer's business impact and use cases. So a useful next action is not just "follow up". It is a follow-up about the thing the buyer cares about.

Gartner's 2026 research points the same way. In a release from its CSO and Sales Leader Conference, it said sales organisations that give sellers AI-enabled next best actions are 2.6 times more likely to achieve commercial growth ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sales-organizations-that-provide-ai-enabled-next-best-actions-are-two-point-six-times-more-likely-to-achieve-commercial-growth)). Gartner listed next best actions alongside account research, personalised messaging and signal monitoring as work where AI fits well, while empathy and judgement remain the seller's job.

## How does a next best action engine work?

Most systems follow the same five steps, whether they are built on rules, AI or both:

1. **Read the context.** Emails, calls, quotes, tasks and stage history on the deal.
2. **Spot a signal.** Something changed: a quote was opened again, a buyer went quiet, a close date moved.
3. **List the candidate actions.** Call, email, send a revised quote, loop in a manager, wait.
4. **Filter by your rules.** Remove anything your policies forbid, such as a discount above the approval limit.
5. **Rank what is left, then hand it to a person.** The top action goes to the deal owner with its reason, and the outcome is logged.

![How a next best action is chosen, in five steps. 1, read the context: emails, calls, quotes, tasks and stage history. 2, spot a signal, such as a quote opened again, a buyer gone quiet or a close date that moved. 3, list candidate actions: call, email, revised quote, manager help or wait. 4, filter by rules, removing anything policy forbids, such as a discount above the approval limit. 5, rank what is left and hand the top action to the deal owner with its reason, then log the outcome](/images/blog/next-best-action-five-steps.webp)

Salesforce's Einstein Next Best Action is a well-documented example of this shape. Its Trailhead module describes recommendations passing through a strategy that applies business rules and can use a predictive score, until one recommendation is left to show on the record. When the user accepts it, a linked flow runs ([Salesforce Trailhead](https://trailhead.salesforce.com/content/learn/modules/einstein-next-best-action/understand-how-einstein-next-best-action-works)). Microsoft took a similar route in Dynamics 365 Sales back in 2019, letting organisations define suggested actions for sellers, set when each one appears, and target them at particular seller roles ([Microsoft Learn](https://learn.microsoft.com/en-us/dynamics365-release-plan/2019wave2/artificial-intelligence/dynamics365-sales-insights/guide-sellers-next-best-actions-through-assistant-studio)).

## What is the difference between rule-based and AI next best actions?

Rules are good at the predictable cases. AI is good at reading the messy ones. Most teams need both.

- **Rules** handle clear triggers: no reply in five days, send a reminder. Quote expiring tomorrow, call the buyer. They are easy to explain and easy to audit.
- **AI** handles what rules cannot see: a buyer who said "let me check with my partner" on a Hinglish call, or an email that sounds keen but asks for a delay. It reads the words, not just the dates.
- **Rules still set the limits.** Even when AI picks the action, your policies should decide what it is allowed to suggest. Pipedrive's guide recommends combining business rules with AI, and keeping people involved in high-value sales ([Pipedrive](https://www.pipedrive.com/en/blog/next-best-action)).

We compare the two approaches in more depth in [AI agents vs automation](https://heigin.com/blog/ai-agents-vs-automation).

## What does a good next best action look like on a real deal?

Consider a fictional textile buyer, Sundaram Mills. The deal sits at Quote sent with a close date of 20 December. Ravi, the buyer, asked about freight terms on a call on 9 December. There has been no reply since, and the quote was opened again yesterday.

The system could suggest three things:

- **Call Ravi about the freight terms.** This answers the open question he raised himself. It wins.
- **Send a general reminder email.** Polite, but it ignores the question and adds another unread message.
- **Offer a 5% discount.** Ravi has not raised price, and the discount would need approval. The rules filter it out before anyone sees it.

![Worked example for a fictional deal, Sundaram Mills, at Quote sent with a close date of 20 December. Signals: the buyer, Ravi, asked about freight terms on a call on 9 December, there has been no reply since, and the quote was opened again yesterday. Three candidate actions: call Ravi about freight terms is chosen because it answers his open question; a general reminder email is ranked lower because it ignores the question; a 5% discount is filtered out because price was never raised and it needs approval](/images/blog/next-best-action-worked-example.webp)

The best action is specific, tied to something the buyer did, and easy to act on. "Follow up with Sundaram Mills" is a task. "Call Ravi about freight terms, he opened the quote again yesterday" is a next best action.

## Why should a person confirm the next best action?

Because the seller knows things the system does not, and because the action reaches a real customer. Bain put it plainly: "analytics will not replace human judgment" ([Bain](https://www.bain.com/insights/customer-experience-tools-next-best-action-model/)).

Gartner's 2026 research also found that buyers still value people. Compared with generative AI, buyers were 28 percentage points more likely to say a rep helped them move to the next purchase step ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sales-organizations-that-provide-ai-enabled-next-best-actions-are-two-point-six-times-more-likely-to-achieve-commercial-growth)). The best setup lets AI do the reading and ranking, and leaves the decision and the conversation to the seller.

In practice, that means:

- **Show the reason.** A suggestion without its evidence is hard to trust and easy to ignore.
- **Draft, don't send.** Let the system prepare the email or task. Let the owner check it and send it.
- **Log the outcome.** Record whether the action was taken and what happened, so you can see which suggestions help.

We explain the approval side of this in [how we think about agent trust](https://heigin.com/blog/how-we-think-about-agent-trust).

## How do you start with next best actions without new software?

Start with the habit, then add the tools. A small team can do this in a week:

1. **Make "next step" a required field on every open deal**, with a date and an owner. Our guide to [sales pipeline stages](https://heigin.com/blog/sales-pipeline-stages) shows how to tie stages to buyer actions.
2. **Write down five rules you already follow.** For example: reply to a quote question within a day, never offer a discount the buyer has not asked for.
3. **Review deals with no next step every week.** Either agree one or move the deal out of the pipeline.
4. **Note which actions worked.** After a month, you will see patterns worth turning into rules.

Once the habit exists, software can take over the reading and the reminding.

## How does HeiGin suggest the next step on a deal?

HeiGin is an [agentic CRM](https://heigin.com/blog/what-is-an-agentic-crm) for Indian B2B sales teams. Its agents read customer context, notice what needs attention and work out the most useful next step, then help your team act inside the limits you set:

- **Deal brief on every deal.** It sits on the deal page and tells the owner what the deal needs next. When a deal goes quiet, it flags the inactivity as it happens and suggests a next step that refers to the last conversation.
- **A Today list built from open loops.** Copilot builds your Today list from open loops across your accounts. Each task carries the account, the reason it is there, and the context an agent already gathered.
- **Signals from calls and replies.** The Call agent turns Hinglish calls into a transcript, summary, intent and suggested tasks. Intent scoring rates email replies as Hot, Warm or Cold.
- **You confirm every change.** Copilot proposes the message or change and never commits one without you clicking Confirm. Every proposal and action is logged with who approved it.

See the full workspace on the [product page](https://heigin.com/product), and what each agent reads and does on the [AI agents page](https://heigin.com/ai-agents). Before you act on a suggestion, our checklist for [sales call preparation](https://heigin.com/blog/sales-call-preparation) helps you walk into the call ready.

## Frequently asked questions

### What is next best action in sales?

Next best action is a recommendation for the single most useful step a seller can take on a deal or account right now. It is chosen from the customer's history, recent signals and your business rules. A good one names the action, the person and the reason.

### How does AI decide the next best action?

It reads the deal's context, such as emails, calls, quotes and stage history, and looks for signals like a buyer going quiet or reopening a quote. It lists possible actions, removes any your rules forbid, and ranks the rest by how well they fit the evidence. The top suggestion goes to the deal owner with its reason.

### Is next best action the same as lead scoring?

No. Lead scoring estimates how likely a lead is to buy, while next best action tells you what to do about it. They work well together: a high-intent reply might trigger a next best action to call the buyer the same day. Our guide to [AI lead scoring](https://heigin.com/blog/ai-lead-scoring-buying-intent) covers the scoring side.

### Do next best actions really improve sales results?

Gartner reported in May 2026 that sales organisations giving sellers AI-enabled next best actions are 2.6 times more likely to achieve commercial growth. Gong Labs found deals closed far more often when next steps were discussed on calls. Results depend on clean deal data and on sellers trusting the suggestions enough to act on them.

### Should AI send the next best action automatically?

For anything that reaches a customer, a person should usually confirm it first. Let the AI read the deal, rank the options and draft the message, then have the deal owner check and send it. Simple internal actions, such as creating a reminder task, carry less risk.

## Sources

- [Gartner Survey Finds Sales Organizations That Provide AI-Enabled Next Best Actions Are 2.6 Times More Likely to Achieve Commercial Growth (Gartner, May 2026)](https://www.gartner.com/en/newsroom/press-releases/2026-05-20-gartner-survey-finds-sales-organizations-that-provide-ai-enabled-next-best-actions-are-two-point-six-times-more-likely-to-achieve-commercial-growth)
- [Driving next steps isn't enough: this is what really moves deals forward (Devin Reed, Gong, July 2021)](https://www.gong.io/blog/driving-next-steps-isnt-enough-this-is-what-really-moves-deals-forward)
- [Customer Experience Tools: Next-Best-Action Model (Bain & Company, September 2020)](https://www.bain.com/insights/customer-experience-tools-next-best-action-model/)
- [Next best action: definition, benefits and guide (Pipedrive)](https://www.pipedrive.com/en/blog/next-best-action)
- [Understand How Einstein Next Best Action Works (Salesforce Trailhead)](https://trailhead.salesforce.com/content/learn/modules/einstein-next-best-action/understand-how-einstein-next-best-action-works)
- [Guide sellers with next best actions through the Assistant Studio (Microsoft Learn, 2019 release wave 2)](https://learn.microsoft.com/en-us/dynamics365-release-plan/2019wave2/artificial-intelligence/dynamics365-sales-insights/guide-sellers-next-best-actions-through-assistant-studio)
