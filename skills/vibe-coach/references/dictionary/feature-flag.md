---
term: "feature flag"
slug: feature-flag
aliases: ["feature toggle"]
fields: [deploy-ops, vibe-coding, frontend-ui, backend-database]
topics: [rollouts, configuration]
level: intermediate
short_definition: "A configurable control that turns a software capability on or off, sometimes for selected users."
example_prompt: "Put the new checkout behind a feature flag named checkout_v2 that defaults to off and test both paths."
vague_phrases:
  - "add a switch for the new checkout"
  - "let me enable it only for staff"
ai_mistake: "The AI hardcodes a constant that requires a rebuild each time the team wants to change who sees the feature."
related: [canary-release, rollback-deploy]
sources:
  - title: "Martin Fowler on feature toggles"
    url: "https://martinfowler.com/articles/feature-toggles.html"
    supports: "Runtime behavior changes and different toggle uses"
  - title: "Wikipedia on feature toggles"
    url: "https://en.wikipedia.org/wiki/Feature_toggle"
    supports: "Feature flag synonym and common control mechanisms."
status: reviewed
updated: 2026-12-15
---

## Explanation
A feature flag controls which behavior already deployed code takes. It is like a switch that opens a second checkout lane when needed. A rule can also turn it on for some users and leave everyone else on the existing path.

## Why it exists
Putting code in production and exposing its behavior can be separate decisions. Without a control in the running system, changing exposure requires another software release. A flag makes exposure a setting that the team can change independently.

## Where the name comes from
The feature is the capability being controlled. Flag is the programming sense of a value that signals which path to take. The cited documentation does not give a naming history for this usage.

## When prompting AI
Specify the flag name, default, source of truth, and who should get each behavior. Ask the AI to verify that toggling it changes the intended path.
