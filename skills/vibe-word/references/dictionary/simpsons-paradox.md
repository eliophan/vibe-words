---
term: "Simpson's paradox"
slug: simpsons-paradox
aliases: ["aggregation paradox", "Yule-Simpson effect"]
fields: [ai-data-analysis]
topics: [statistics, biases, analytics]
level: intermediate
short_definition: "A statistical phenomenon where a trend appears in every individual subgroup yet disappears or completely reverses when the groups are combined."
example_prompt: "Check our overall conversion drop for Simpson's paradox by disaggregating conversion rates by device type (mobile vs desktop) and traffic mix before concluding the checkout page broke."
vague_phrases:
  - "conversion went UP on both mobile and desktop, yet overall site conversion somehow went DOWN"
  - "combining two groups reverses the trend seen inside each individual segment"
  - "a shift in traffic mix makes overall averages lie about performance"
ai_mistake: "An AI reports a blended overall average without checking segment mix shifts, blaming a checkout bug when a surge of lower-converting mobile ad traffic caused the aggregate dip."
related: [selection-bias, survivorship-bias, cohort-analysis]
sources:
  - title: "Wikipedia — Simpson's paradox"
    url: "https://en.wikipedia.org/wiki/Simpson%27s_paradox"
    supports: "Simpson's paradox occurs when a trend present across separate groups disappears or reverses once those groups are aggregated together."
updated: 2026-12-16
---

## Explanation
Simpson's paradox happens when a hidden confounding variable—like a sudden shift in mobile vs desktop traffic share—causes an aggregate metric to point in the exact opposite direction of every subgroup. For example, checkout conversion can improve on both iOS and Desktop individually, yet blended total conversion drops because a new ad campaign flooded the site with lower-converting mobile traffic. Think of two basketball players: Player A has a better shooting percentage than Player B in both the first half and the second half, yet a lower overall percentage because they took most of their shots in the harder half.

## Why it exists
Weighted averages respond to both subgroup performance and subgroup weights (mix). Looking only at blended top-line KPIs invites completely backwards diagnoses whenever traffic or customer mix shifts.

## Where the name comes from
Named after statistician Edward H. Simpson, who described the phenomenon in a 1951 paper.

## When prompting AI
Ask the AI to break any surprising aggregate KPI shift down by key segments (platform, country, channel, plan tier) and report both segment rates and segment share changes side by side.
