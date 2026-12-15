---
term: churn
slug: churn
aliases: [churn rate, customer churn, customer attrition]
fields: [ai-data-analysis, ai-writing-marketing]
topics: [metrics, retention, startups]
level: beginner
short_definition: The proportion of customers, subscribers, or users who stop using or paying for a service during a given period.
example_prompt: "Write a SQL query in sql/monthly_churn.sql that calculates monthly logo churn and revenue churn from subscriptions for each month of 2026, excluding free trial accounts."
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
status: draft
updated: 2026-12-15
---

## Explanation

Churn (or churn rate) is the share of customers or subscribers who cancel or stop using a product over a set time window, such as a month or a year.
Think of a bucket with a leak while you pour water in from the top: new signups fill the bucket, and churn is the water leaking out the bottom.
Even high new sales cannot grow a subscription business if churn drains customers out just as fast.

## Why it exists

In subscription and recurring-revenue products, keeping an existing customer is usually far cheaper than winning a new one.
Tracking only total signups hides a leaky product where users try the app and quietly cancel weeks later.
Measuring churn separately exposes whether growth is durable and points to when and why people leave.

## Where the name comes from

According to Wikipedia, the term comes from the analogy of agitation in a butter churn, picturing customers constantly moving in and out of a service base.

## Example

If a SaaS app starts April with 200 paying teams and 10 cancel during April, the monthly customer churn rate is `10 / 200 = 5%`.

## When prompting AI

Specify whether you mean customer (logo) churn or revenue churn, the exact time period (monthly or annual), and which accounts count as active at the start of the period.
Tell the AI how to treat pauses, downgrades, and expired free trials so the formula is unambiguous.
