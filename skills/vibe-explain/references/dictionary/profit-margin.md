---
term: profit margin
slug: profit-margin
aliases: []
fields: [ai-data-analysis, ai-writing-marketing]
topics: [finance, metrics, monetization]
level: beginner
short_definition: Profit expressed as a percentage of revenue.
example_prompt: "In scripts/margin_report.py, calculate monthly net profit margin by plan from data/pnl.csv. Sum revenue and total expenses per plan and month, then divide net profit by revenue. Flag margins below 60% and mark zero-revenue rows as undefined."
vague_phrases:
  - percentage of sales we actually keep after costs
  - how much profit we make per dollar sold
  - share of revenue left after paying expenses
ai_mistake: Asked for profit margin without naming which costs to include, an AI may subtract only server bills while ignoring payment processing fees and AI API usage, overstating profitability.
related: [pricing, business-model, kpi]
confused_with:
  - slug: revenue
    difference: Revenue is total sales income before expenses, while profit margin is the share of that revenue kept as profit after costs are deducted.
english_example: "Because every user request called an expensive model, our profit margin on the $9 plan was negative."
sources:
  - title: "Wikipedia: Profit margin"
    url: "https://en.wikipedia.org/wiki/Profit_margin"
    supports: "definition as a financial ratio measuring the percentage of profit earned in relation to revenue, showing how much profit is made per dollar of revenue"
status: reviewed
updated: 2026-12-15
---

## Explanation

Profit margin expresses profit as a share of revenue. If a sandwich shop sells a sandwich for $10 and the costs counted for that margin are $6, the profit is $4 and the margin is 40%. Gross and net profit margins count different costs.

## Why it exists

High sales numbers look impressive on paper, yet a product can still fail if every sale costs nearly as much—or more—to fulfill.
In AI-powered software, per-request token or GPU costs can quietly erase earnings on heavy users.
Tracking profit margin exposes whether pricing and unit costs actually sustain the business.

## Where the name comes from

“Profit” is what remains after the relevant costs. “Margin” is the difference between what was earned and those costs. The source documents how the ratio is calculated and gives no origin for the phrase.

## Example

If a SaaS app earns `$10,000` in monthly revenue and spends `$3,000` on hosting, API calls, and payment fees, its gross profit is `$7,000` and its gross profit margin is `7,000 / 10,000 = 70%`.

## When prompting AI

Say which margin you need. Gross margin deducts the cost of goods sold. Net profit margin uses what is left after all expenses, including interest and taxes. Give the AI your cost definitions and say how to handle periods with zero revenue.
