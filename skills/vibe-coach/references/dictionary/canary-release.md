---
term: "canary release"
slug: canary-release
aliases: ["canary rollout"]
fields: [deploy-ops, backend-database, frontend-ui, testing-debugging]
topics: [rollouts, deployments]
level: intermediate
short_definition: "A release that exposes a new version to a small part of production before expanding it."
example_prompt: "Canary release API 2.4.1 to 5% of traffic for 15 minutes and stop if its checkout error rate exceeds 1%."
vague_phrases:
  - "try the new version on a small group first"
  - "ship to a few users and watch for errors"
ai_mistake: "The AI switches all users at once and checks only the service-wide average error rate after the rollout."
related: [feature-flag, blast-radius-ops, metrics-ops]
sources:
  - title: "Martin Fowler on canary releases"
    url: "https://martinfowler.com/bliki/CanaryRelease.html"
    supports: "Small initial production rollout and the coal mine warning metaphor."
status: reviewed
updated: 2026-12-15
---

## Explanation
A canary release sends some production traffic to a new version and measures what happens before expanding. It is like serving a new dish at one table before adding it to every menu. The team can stop or revert the small rollout if it detects a problem.

## Why it exists
Some failures need real requests or production data to appear. A full switch exposes every user before the team can learn how the release behaves there. A small first group provides a signal while the number of affected users is still limited.

## Where the name comes from
The name refers to canaries once carried into coal mines as early warnings of dangerous gas. The first group exposed to a new release provides an early warning in the same sense.

## When prompting AI
Name the initial share, observation window, and version-specific signals to measure. Give the AI explicit conditions to expand, hold, or stop the rollout.
