---
term: profit margin
slug: profit-margin
aliases: [net profit margin, gross margin]
fields: [ai-data-analysis, ai-writing-marketing]
topics: [finance, metrics, monetization]
level: beginner
short_definition: The percentage of revenue that remains as profit after subtracting business costs.
example_prompt: "Calculate the monthly profit margin in scripts/margin_report.py from data/pnl.csv by dividing (revenue - total_costs) by revenue, and flag any plan tier below 60%."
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
status: draft
updated: 2026-12-15
---

## Explanation

Profit margin is the share of each dollar of sales that a business keeps after paying its costs, expressed as a percentage.
Think of selling a $10 sandwich that costs $6 in bread, fillings, and rent: you keep $4, so your profit margin is 40%.
A higher margin means the business turns revenue into cash efficiently; a thin or negative margin means growing sales can actually lose money faster.

## Why it exists

High sales numbers look impressive on paper, yet a product can still fail if every sale costs nearly as much—or more—to fulfill.
In AI-powered software, per-request token or GPU costs can quietly erase earnings on heavy users.
Tracking profit margin exposes whether pricing and unit costs actually sustain the business.

## Where the name comes from

The phrase combines "profit" (money left after costs) and "margin" (the edge or gap between two amounts—here, between revenue and cost).
The cited source does not document when accounting first coined the phrase.

## Example

If a SaaS app earns `$10,000` in monthly revenue and spends `$3,000` on hosting, API calls, and payment fees, its gross profit is `$7,000` and its gross profit margin is `7,000 / 10,000 = 70%`.

## When prompting AI

State whether you want gross margin (direct delivery costs like hosting, API tokens, and payment fees) or net profit margin (all operating expenses including salaries and marketing).
List every variable cost line item so the AI does not omit hidden fees.
