---
title: "Sales forecasting: how to build a forecast your team can trust"
summary: Sales forecasting is estimating how much your team will sell in a period, deal by deal. Here is how a B2B sales team can use weighted pipeline, commit and best case categories, and a weekly review to call its number with confidence.
category: Sales workflows
date: 2026-12-11
slug: sales-forecasting
thumb: forecast-rollup
keyword: sales forecasting
---

## Sales forecasting: how to build a forecast your team can trust

**Sales forecasting** is estimating how much revenue your team will close in a month or quarter, based on the deals you have now and how deals like them have gone before. A forecast you can trust needs three things: deal stages and close dates that reflect what the buyer has actually done, clear rules for what counts as "commit", and a short weekly review that checks the evidence behind each big deal. The maths is simple. The discipline is the hard part.

## What is sales forecasting?

It is a number, plus the reasoning behind it, for what will close in a set period. A good forecast says how much is already won, how much is very likely, and how much could come in if things go well.

Owners use it to plan cash, hiring, stock and production. Sales managers use it to decide where to spend time. When it is wrong, everyone downstream plans for money that never arrives.

Most teams are not confident in theirs. A Gartner survey of sales leaders and sellers found that only 45% had high confidence in their organisation's forecast accuracy, and only 47% believed their data was high quality ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2020-02-12-gartner-says-less-than-50--of-sales-leaders-and-selle)). Gartner noted that a weak forecast pushes leaders back to gut feel, and can affect spending and decisions on key deals, such as whether to approve a discount.

## What are the main sales forecasting methods?

There are a handful of common methods, and most small teams use two of them together. Salesforce lists these among the usual approaches ([Salesforce](https://www.salesforce.com/sales/analytics/sales-forecasting-techniques/?bc=OTH)):

- **Historical forecasting.** Last year's same quarter, adjusted for growth and seasonality. Quick, but blind to the deals in front of you.
- **Opportunity stage forecasting.** Each deal's value multiplied by the chance of winning at its stage. This is the weighted pipeline.
- **Forecast categories.** Each deal owner puts deals into buckets such as commit, best case and pipeline, and the manager adds them up.
- **Intuitive forecasting.** Experience and judgement, used when there is little history.
- **AI-based forecasting.** Software that looks for patterns, such as deals likely to stall.

For a B2B team with a few dozen open deals, the useful pair is a weighted pipeline for the big picture and forecast categories for the call you actually commit to.

## How do you calculate a weighted pipeline forecast?

Multiply each open deal's value by the win rate for its stage, then add the results to what is already closed. HubSpot defines the weighted amount the same way: the deal amount multiplied by the deal probability ([HubSpot](https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool?faq=5)).

Take the probabilities from your own history, not from a template. Look at the last four quarters and ask: of the deals that reached "Quote sent", how many were won? If your stages are vague, fix them first. Our guide to [sales pipeline stages](https://heigin.com/blog/sales-pipeline-stages) explains how to define each stage by what the buyer has done.

Consider a fictional distributor, Northwind Traders, with a quarterly target of ₹40 lakh and ₹14 lakh already won:

- ₹12 lakh sits in Negotiation, where it historically wins 60% of the time: ₹7.2 lakh weighted.
- ₹10 lakh sits in Quote sent, at 30%: ₹3 lakh weighted.
- ₹18 lakh sits in Qualified, at 10%: ₹1.8 lakh weighted.

The weighted forecast is ₹14 + 7.2 + 3 + 1.8 = ₹26 lakh.

![Two ways to forecast the same fictional pipeline. Northwind Traders has 14 lakh rupees won and a target of 40 lakh. Weighted pipeline: 12 lakh in Negotiation at 60% gives 7.2 lakh, 10 lakh in Quote sent at 30% gives 3 lakh, 18 lakh in Qualified at 10% gives 1.8 lakh, for a forecast of 26 lakh. Category call: won 14 lakh plus commit 12 lakh plus 30% of the 10 lakh best case, 3 lakh, gives a forecast of 29 lakh and a best case of 36 lakh. Both fall short of the 40 lakh target](/images/blog/sales-forecasting-two-methods.webp)

There is a catch for small teams. A ₹6 lakh deal at 30% is booked as ₹1.8 lakh, but it will land as either ₹6 lakh or nothing. With only a few large deals, the weighted number is a fair average and a poor prediction. That is why the call should come from categories.

## What do commit, best case and pipeline mean?

They are buckets for how likely a deal is to close in the period. HubSpot's forecast tool describes them like this ([HubSpot](https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool?faq=5)):

- **Closed won:** deals already closed in the period.
- **Commit:** a high likelihood of closing, and the owner has committed it to the forecast.
- **Best case:** a moderate likelihood. It closes if things go well.
- **Pipeline:** a low likelihood of closing this period.

Seth DeHart of Point Nine suggests building the forecast as closed won plus committed plus a conservative share of the in-play deals, using your historical close rate for that share. Best case is closed won plus committed plus all in-play deals, and the two numbers converge as the period ends ([Point Nine](https://writing.pointnine.com/p/sales-forecasts-and-pipeline-reviews)).

For Northwind Traders, that gives a forecast of ₹14 + 12 + 3 = ₹29 lakh and a best case of ₹14 + 12 + 10 = ₹36 lakh. Both are short of ₹40 lakh, and the team knows it in week three instead of week twelve.

## Why are sales forecasts inaccurate?

Mostly because the inputs are wrong, not the formula.

- **Bad data.** Gartner found that data quality was a main reason forecasts miss, and pointed to CRM adoption, data governance and data inspection as the causes ([Gartner](https://www.gartner.com/en/newsroom/press-releases/2020-02-12-gartner-says-less-than-50--of-sales-leaders-and-selle)). Our post on [CRM data quality](https://heigin.com/blog/crm-data-quality) covers the basics.
- **Optimism and sandbagging.** Mark Cranney of a16z warns that rep forecasts get skewed by optimism, sandbagging or perfectionism, so managers need to test them ([a16z](https://a16z.com/control-or-be-controlled-sales-forecasting-done-right/)).
- **Close dates that keep moving.** Gong analysed 13,439 B2B opportunities and found win rates were highest when the close date moved by five days or less, and dropped significantly once pushes reached 30 days or more ([Gong](https://www.gong.io/blog/your-crm-close-date-isnt-giving-you-the-full-picture-heres-what-youre-missing)). A deal whose date keeps sliding should not sit in commit.
- **One big deal.** Cranney also advises forecasting unusually large deals only partly, or outside the normal process, because a single slip can sink the quarter ([a16z](https://a16z.com/control-or-be-controlled-sales-forecasting-done-right/)).
- **Stale deals.** DeHart recommends moving deals that stall without a clear next step to closed lost ([Point Nine](https://writing.pointnine.com/p/sales-forecasts-and-pipeline-reviews)).

## How do you run a weekly forecast review?

Keep it short, fixed and focused on evidence. Thirty minutes a week is enough for most small teams.

1. **Agree the rules once.** Write down what commit means for your business. For example: the buyer has the quote, the decision maker is known, and the buyer has agreed a dated next step.
2. **Check every commit deal.** Ask what the buyer has done, not what the rep feels. No evidence, no commit.
3. **Look at close-date changes.** Any deal that moved its date since last week gets a reason, or drops a category.
4. **Clear out stale deals.** No activity and no next step means it leaves the forecast. It can come back if the buyer does.
5. **Compare the call with last week's.** Write down this week's forecast and best case, then compare them with last week's, and with actual results at quarter end, rep by rep.

![Weekly forecast review in five steps. 1, agree what commit means once, for example quote received, decision maker known and a dated next step. 2, check every commit deal against what the buyer has done. 3, any close date that moved since last week needs a reason or drops a category. 4, deals with no activity and no next step leave the forecast. 5, record the forecast and best case and compare them with last week and with actual results at quarter end](/images/blog/sales-forecasting-weekly-review.webp)

When a deal is lost, record the real reason so next quarter's win rates are honest. Our guide to [win-loss analysis](https://heigin.com/blog/win-loss-analysis) shows how.

## How accurate should a sales forecast be?

There is no single standard. Measure your own error and shrink it over time. A simple measure is the gap between the forecast and the actual result, as a share of the forecast, taken at the same week each quarter. Expect the gap to narrow as the quarter goes on, since more deals are already decided. If one rep's forecast misses in the same direction every quarter, that is a coaching conversation, not a maths problem.

## How does HeiGin help keep a forecast honest?

HeiGin is an [agentic CRM](https://heigin.com/blog/what-is-an-agentic-crm) for Indian B2B sales teams. A forecast is only as good as the deal records under it, so HeiGin focuses on keeping those records current:

- **One timeline per customer.** Every email, call, quote and task sits on one customer record, as shown on the [product page](https://heigin.com/product).
- **Risk flags on the deal.** Stalled deals and buying signals surface on the pipeline as they happen, each with the reason attached.
- **A brief for every deal.** Deal brief sits on the deal page and tells the owner what the deal needs next.
- **Calls that update the record.** The Call agent turns Hinglish calls into a transcript, summary, intent and suggested tasks, so the evidence for a stage is written down.
- **Intent from replies.** Intent scoring rates email replies as Hot, Warm or Cold.
- **People confirm changes.** Copilot proposes changes and never commits one without you clicking Confirm, and every proposal and action is logged with who approved it.

You can see what each agent reads and does on the [AI agents page](https://heigin.com/ai-agents). If your reps avoid updating records, start with [why sales reps don't update the CRM](https://heigin.com/blog/why-sales-reps-dont-update-crm).

## Frequently asked questions

### What is sales forecasting?

Sales forecasting is estimating how much revenue a sales team will close in a set period, such as a month or quarter. It combines the deals you have open now with how similar deals have gone before. A good forecast separates what is won, what is very likely and what is possible.

### How do you calculate a weighted pipeline?

Multiply each open deal's value by the historical win rate for its stage, then add the results together. Add revenue already closed in the period to get the weighted forecast. Use win rates from your own last few quarters rather than a template's defaults.

### What is the difference between commit and best case?

Commit deals have a high likelihood of closing in the period and the owner stands behind them. Best case deals could close if things go well. A common approach is to forecast closed won plus commit plus a conservative share of best case, and to report best case separately as the upside.

### Why are sales forecasts usually wrong?

Most misses come from the inputs: stale stages, close dates that keep slipping, missing data and reps who are too optimistic or too cautious. A Gartner survey found only 45% of sales leaders and sellers had high confidence in their forecast accuracy. A weekly review that checks buyer evidence fixes more than a new formula does.

### What is the best sales forecasting method for a small business?

Use a weighted pipeline for the overall picture and forecast categories for the number you commit to. With few deals, a weighted value can mislead, because each deal closes in full or not at all. Check both against actual results every quarter and adjust your stage win rates.

## Sources

- [Gartner Says Less Than 50% of Sales Leaders and Sellers Have High Confidence in Forecasting Accuracy (Gartner, February 2020)](https://www.gartner.com/en/newsroom/press-releases/2020-02-12-gartner-says-less-than-50--of-sales-leaders-and-selle)
- [5 Sales Forecasting Techniques That Fuel Growth (Salesforce)](https://www.salesforce.com/sales/analytics/sales-forecasting-techniques/?bc=OTH)
- [Set up the forecast tool (HubSpot Knowledge Base)](https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool?faq=5)
- [Sales Forecasts and Pipeline Reviews: Why and How (Seth DeHart, Point Nine, December 2020)](https://writing.pointnine.com/p/sales-forecasts-and-pipeline-reviews)
- [Control, or Be Controlled: Sales Forecasting Done Right (Mark Cranney, a16z, April 2016)](https://a16z.com/control-or-be-controlled-sales-forecasting-done-right/)
- [Your CRM close date isn't giving you the full picture (Gong, June 2021)](https://www.gong.io/blog/your-crm-close-date-isnt-giving-you-the-full-picture-heres-what-youre-missing)
