---
term: "SLO"
slug: slo
aliases: ["service level objective"]
fields: [deploy-ops, backend-database, testing-debugging]
topics: [reliability, service-levels]
level: intermediate
short_definition: "A measurable target for how well a service should perform over a defined period."
example_prompt: "Define a checkout SLO of 99.9% successful eligible requests over 30 days and write the query that measures it."
vague_phrases:
  - "choose a target for reliability"
  - "define how often checkout should work"
ai_mistake: "The AI reports 99.9% as a target but leaves out which requests count and which time window to measure."
related: [metrics-ops, incident-ops]
sources:
  - title: "Google SRE on service level objectives"
    url: "https://sre.google/sre-book/service-level-objectives/"
    supports: "A target value for a measured service level and examples of service indicators."
status: reviewed
updated: 2026-12-15
---

## Explanation
An SLO states an acceptable level of service in measurable terms. It is like aiming to deliver 99 out of every 100 parcels on time each month. The measurement shows whether the service met the objective over the stated window.

## Why it exists
Users experience failures and delays, while teams face tradeoffs between reliability work and other changes. Words like reliable give the team no shared threshold for those decisions. A measured objective sets a target grounded in behavior users can experience.

## Where the name comes from
SLO stands for service level objective. The service level is what the team measures, and the objective is the value the team aims to meet.

## When prompting AI
Give the AI the user action, the success condition, the target, and the measurement window. Ask it to define which events enter the total and how unknown outcomes are counted.
