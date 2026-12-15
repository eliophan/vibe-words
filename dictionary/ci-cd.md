---
term: "CI/CD"
slug: ci-cd
aliases: ["continuous integration and continuous delivery","continuous integration and continuous deployment"]
fields: [deploy-ops, testing-debugging, vibe-coding, backend-database]
topics: [automation, deployments]
level: intermediate
short_definition: "Practices that integrate and verify changes frequently and keep passing changes ready for release or deploy them automatically."
example_prompt: "Set up CI/CD for the API so pull requests run npm test and passing main builds produce an artifact that needs approval before production."
vague_phrases:
  - "make builds and releases automatic"
  - "test every change and get it ready to ship"
ai_mistake: "The AI sends every passing build to production even though the team expects to approve the release."
related: [staging-deploy, deploy-software, code-review]
sources:
  - title: "Red Hat on CI/CD"
    url: "https://www.redhat.com/en/topics/devops/what-is-ci-cd"
    supports: "Expansion of CI and CD and the approval distinction between delivery and deployment."
status: reviewed
updated: 2026-12-15
---

## Explanation
Continuous integration brings small changes together frequently and checks them. Continuous delivery keeps passing changes ready to release, while continuous deployment sends passing changes through to production automatically. Think of a bakery that inspects each batch and either stages it for pickup or dispatches it immediately.

## Why it exists
When people combine many changes at once, failures are harder to attribute to one change. Manual release steps also let the same source produce different results on different runs. A repeatable pipeline makes small changes easier to verify and ship.

## Where the name comes from
CI stands for continuous integration. CD can stand for continuous delivery or continuous deployment. The two expansions describe related practices with different release decisions.

## When prompting AI
Say which events should run checks, what artifact should come out, and what gates each target requires. Spell out which meaning of CD you intend.
