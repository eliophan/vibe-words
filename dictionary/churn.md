---
term: churn
slug: churn
aliases: [churn rate, customer churn, customer attrition]
fields: [ai-data-analysis, ai-writing-marketing]
topics: [metrics, retention, startups]
level: beginner
short_definition: The proportion of customers, subscribers, or users who stop using or paying for a service during a given period.
example_prompt: "In sql/monthly_churn.sql, calculate monthly customer churn for 2026. Divide the number of accounts paying at the start of each month that are no longer paying at month end by the start-of-month count. Exclude free trials and return NULL when the starting count is zero."
vague_phrases:
  - rate of customers canceling
  - percentage of subscribers who leave each month
  - how fast we lose existing users
ai_mistake: Asked to calculate churn without specifying the rules, an AI may mix canceled free trials with paid accounts or divide by the end-of-month count instead of the starting active cohort.
related: [kpi, product-market-fit, revenue, baseline]
english_example: "Our monthly churn dropped from 7% to 3% after we fixed the onboarding import bug."
sources:
  - title: "Wikipedia: Churn rate"
    url: "https://en.wikipedia.org/wiki/Churn_rate"
    supports: "definition as the proportion of individuals, customers, or items that leave a defined group during a specified period; origin from the analogy of agitation in a butter churn"
status: reviewed
updated: 2026-12-15
---

## Explanation

In customer analytics, churn is the loss of customers over a period. The churn rate expresses that loss as a share of the customer base.
Think of a bucket with a leak while you pour water in from the top: new signups fill the bucket, and churn is the water leaking out the bottom.
A business can gain many new subscribers and still end the month with the same number if just as many leave.

## Why it exists

New signups and lost customers can cancel each other out in the overall account count. Tracking departures separately shows how much of the existing customer base the business loses in each period.

## Where the name comes from

According to Wikipedia, the term comes from the analogy of agitation in a butter churn, picturing customers constantly moving in and out of a service base.

## Example

If a SaaS app starts April with 200 paying teams and 10 cancel during April, the monthly customer churn rate is `10 / 200 = 5%`.

## When prompting AI

Specify the period, who goes in the starting group, and what counts as leaving. For subscriptions, say how to handle pauses, failed payments, reactivations, and free trials. If you want revenue churn, ask for lost recurring revenue and define which changes count.
