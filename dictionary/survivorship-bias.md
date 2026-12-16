---
term: "survivorship bias"
slug: survivorship-bias
aliases: ["survival bias"]
fields: [ai-data-analysis, ai-writing-marketing]
topics: [statistics, biases, analytics]
level: beginner
short_definition: "Drawing false conclusions by analyzing only the people, companies, or records that passed a filter while ignoring all the ones that dropped out."
example_prompt: "Check our customer satisfaction survey for survivorship bias by comparing response rates and metrics of active subscribers against users who already churned in the past 60 days."
vague_phrases:
  - "our survey says 95% of users love the app, but we only asked people who did not uninstall it"
  - "analyzing only successful customers or remaining records while ignoring everyone who dropped out"
  - "missing the silent failures when looking at historical data"
ai_mistake: "An AI analyzes an `active_users` table to explain why users succeed without joining churned or dropped-out signups, producing misleading recommendations."
related: [selection-bias, simpsons-paradox, churn]
sources:
  - title: "Wikipedia — Survivorship bias"
    url: "https://en.wikipedia.org/wiki/Survivorship_bias"
    supports: "Survivorship bias is the logical error of concentrating on entities that passed a selection process while overlooking those that did not, skewing conclusions."
updated: 2026-12-16
---

## Explanation
Survivorship bias happens when you study only the "survivors"—paying subscribers still on the platform, profitable startups, or users who finished onboarding—while the ones who failed, canceled, or left are invisible in your dataset. In World War II, statistician Abraham Wald famously realized engineers should add armor where returning bombers had **no** bullet holes, because planes hit in those spots never made it back. Think of judging a marathon's difficulty by interviewing only the runners who crossed the finish line.

## Why it exists
Surviving records are easy to query and survey, whereas churned users and failed attempts disappear silently from active tables. Naming the bias forces an analyst to look explicitly for missing denominators.

## Where the name comes from
Refers to studying only the *survivors* of a filtering process while overlooking everything filtered out.

## When prompting AI
Ask the AI to check what records were excluded before drawing conclusions (churned users, failed signups, abandoned carts, closed accounts) and include the full starting cohort as the denominator.
