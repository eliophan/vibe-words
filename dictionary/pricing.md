---
term: pricing
slug: pricing
aliases: [pricing strategy, pricing model]
fields: [ai-writing-marketing, ai-data-analysis]
topics: [monetization, startups, strategy]
level: beginner
short_definition: The process of deciding what to charge for a product or service and how to structure tiers, billing, and discounts.
example_prompt: "Compare 3 pricing options in docs/pricing-options.md for our PDF invoice API: flat monthly tiers, per-document usage billing, and a hybrid base-plus-usage model, with unit cost assumptions for 1,000 and 100,000 calls."
vague_phrases:
  - how much to charge customers
  - setting up subscription plans and rates
  - deciding the cost of each tier
ai_mistake: Asked to design a pricing page without cost or customer context, an AI copies a generic three-tier SaaS table ($9 / $29 / $99) with arbitrary feature gates that ignore your real infrastructure costs.
related: [business-model, revenue, profit-margin, value-proposition]
english_example: "Switching from per-seat pricing to usage-based pricing doubled signups from small agencies."
sources:
  - title: "Wikipedia: Pricing"
    url: "https://en.wikipedia.org/wiki/Pricing"
    supports: "definition as the process whereby a business sets and displays the price for its products and services, taking into account costs, marketplace, competition, and quality"
status: draft
updated: 2026-12-15
---

## Explanation

Pricing is how a business decides what amount to charge for a product, what unit it bills by (such as per user, per month, or per API call), and how it presents those options to buyers.
Think of a coffee shop setting prices for small, medium, and large cups: it balances bean and rent costs, what nearby cafes charge, and what customers feel is fair for each size.
Good pricing aligns what a customer pays with the value they receive while still covering your costs.

## Why it exists

Picking a price by guessing often leaves a business in one of two traps: charging too little to cover servers and support, or charging in a way that scares away buyers before they see value.
Because price also signals quality and shapes which customers sign up, it is a core product and marketing decision rather than a last-minute label.

## Where the name comes from

"Pricing" is the noun form of the verb "to price" (to set a price on something).
The cited source does not document a special origin for the term.

## When prompting AI

Give the AI your target customer, variable costs (such as AI API tokens or hosting per user), and two real competitors' prices.
Ask it to check margin at both low and high usage levels so a heavy user cannot make a tier unprofitable.
