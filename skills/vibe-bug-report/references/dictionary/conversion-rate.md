---
term: conversion rate
slug: conversion-rate
aliases: [CVR, goal conversion rate]
fields: [ai-writing-marketing, ai-data-analysis]
topics: [conversion, analytics, marketing]
level: beginner
short_definition: The percentage of visitors or recipients who complete a desired goal, such as signing up, downloading, or buying.
example_prompt: "Add an analytics query in scripts/funnel-report.ts that calculates the landing page conversion rate for /pricing over the last 30 days: unique users who completed 'trial_started' divided by unique visitors to /pricing, shown as a percentage by traffic source."
vague_phrases:
  - what percent of visitors actually signed up
  - measure how many people bought after visiting
  - track whether the page is working
ai_mistake: Asked to "track page performance", an AI often tracks only page views or raw clicks instead of defining one clear conversion event and dividing it by unique visitors.
related: [landing-page, call-to-action, a-b-test]
english_example: "Our traffic stayed flat, but rewriting the hero headline lifted the signup conversion rate from 2.1% to 3.4%."
sources:
  - title: "Wikipedia: Conversion marketing"
    url: "https://en.wikipedia.org/wiki/Conversion_marketing"
    supports: "definition and formula of conversion rate (Number of Goal Achievements divided by Visitors) across purchases, signups, and form submissions"
  - title: "Wikipedia: Conversion rate optimization"
    url: "https://en.wikipedia.org/wiki/Conversion_rate_optimization"
    supports: "conversion rate optimization (CRO) as systematically raising that percentage without buying more traffic"
status: reviewed
updated: 2026-12-15
---

## Explanation
Conversion rate is the share of people who see your page, email, or ad and actually complete the action you want—like creating an account, joining a newsletter, or completing checkout.
You calculate it by dividing the number of completed goals by the total number of visitors, then multiplying by 100 to get a percentage.
Think of a bakery counting how many people walk through the door and buy bread out of every 100 passersby who step inside.

## Why it exists
Raw traffic numbers can look impressive even when nobody buys or signs up.
If you only measure visits, you cannot tell whether a new headline, shorter form, or clearer call to action actually helped your business.
Measuring the conversion rate lets you improve results from the visitors you already have instead of endlessly paying for more traffic.

## Where the name comes from
"Conversion" refers to turning ("converting") a casual visitor into a lead, subscriber, or paying customer, and "rate" is the proportion who do so.
The exact first use of the phrase "conversion rate" in marketing is not documented in the sources cited here.

## Example
If 2,000 unique visitors open your landing page this week and 60 of them start a free trial, your conversion rate is `60 / 2,000 = 3%`.

## When prompting AI
Always state the exact numerator (the goal event, such as `signup_completed`) and denominator (such as unique landing page visitors or delivered emails) when asking an AI to compute or optimize a conversion rate.
That prevents the AI from mixing page views, raw button clicks, and completed signups into a misleading number.
