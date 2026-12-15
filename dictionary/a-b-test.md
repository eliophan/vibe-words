---
term: A/B test
slug: a-b-test
aliases: [A/B testing, split test, split testing, bucket testing]
fields: [ai-writing-marketing, ai-data-analysis, frontend-ui]
topics: [experimentation, conversion, analytics]
level: intermediate
short_definition: A randomized experiment that shows two versions of a page, headline, or email to different visitors to measure which performs better.
example_prompt: "Set up an A/B test for the hero headline in src/pages/index.astro using a 50/50 random split stored in a cookie so each visitor sees a consistent variant. Log exposure and 'signup_completed' events for variant A (current) and variant B (new), and only declare a winner after 1,000 visitors per variant."
vague_phrases:
  - test two headlines to see which gets more clicks
  - show half of users the old page and half the new one
  - compare two versions of the email with real people
ai_mistake: Asked to "test two versions", an AI often swaps the page week-by-week (mixing in weekday or seasonal noise) or flips the variant on every reload instead of keeping each visitor randomly assigned to one consistent bucket.
related: [conversion-rate, landing-page, call-to-action, feature-flag]
english_example: "We ran a two-week A/B test on the pricing CTA and kept variant B after it beat the control by 14%."
sources:
  - title: "Wikipedia: A/B testing"
    url: "https://en.wikipedia.org/wiki/A/B_testing"
    supports: "definition as a randomized controlled experiment comparing two variants (A and B) of a single variable using statistical hypothesis testing; aliases bucket testing and split testing"
  - title: "Nielsen Norman Group: A/B Testing, Usability Engineering, Radical Innovation"
    url: "https://www.nngroup.com/articles/ab-testing-usability-engineering/"
    supports: "splitting live traffic between standard design A and alternative B and choosing a winner based on statistically significant KPI results such as conversion rate"
status: reviewed
updated: 2026-12-15
---

## Explanation
An A/B test randomly splits live visitors or email recipients into two groups: group A sees the current version (the control) and group B sees one changed version (the variant), such as a different headline or button label.
You measure a clear metric—like conversion rate—for both groups over the same time window to see which version wins in real behavior rather than opinion.
Think of a coffee shop handing half its morning customers a new menu layout and the other half the old menu on the same day, then counting which group orders more pastries.

## Why it exists
Teams and writers are often wrong when guessing which headline, offer, or layout will persuade real visitors.
If you simply launch a change and compare this week to last week, outside factors like a holiday, ad spend, or press mention can fool you.
Splitting traffic randomly at the same time isolates the effect of your change and lets statistical testing separate real gains from random luck.

## Where the name comes from
"A" and "B" are simply the labels for the two versions being compared (control A and challenger B).
The method is also called "split testing" or "bucket testing"; the exact origin of the name "A/B testing" is not documented in the sources cited here.

## Example
An email list of 2,000 subscribers is split randomly into two groups of 1,000.
Group A gets the button "Offer ends Saturday" and converts at 5% (50 orders); Group B gets "Offer ends soon" and converts at 3% (30 orders). Because everything else in the email is identical, you know the specific deadline drove the lift.

## When prompting AI
When prompting an AI to implement an A/B test, specify four things: the single variable being tested, sticky random assignment per user (so reloads do not switch variants), the primary conversion metric, and a minimum sample size before calling a winner.
Without those constraints, AI code often leaks users across buckets or stops on tiny, noisy samples.
