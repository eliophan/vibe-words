---
term: "preview"
slug: preview
aliases: ["preview deployment"]
fields: ["deploy-ops", "vibe-coding"]
topics: ["deployment", "review"]
level: beginner
short_definition: "A version of a proposed change that people can inspect before release."
example_prompt: "Create a preview for the checkout-copy branch so reviewers can check the receipt screen with a test order."
vague_phrases:
  - "give me a link to look at these changes"
  - "show this before it goes live"
ai_mistake: "An AI may treat sharing a test build as permission to deploy the change to production."
related: ["production", "staging-deploy"]
sources:
  - title: "Vercel, Environments"
    url: "https://vercel.com/docs/deployments/environments"
    supports: "Explains preview deployments used to share and test changes before production."
status: reviewed
updated: 2026-12-15
---

## Explanation
A preview gives reviewers a working version of a change to inspect. It is like viewing a print proof before sending a flyer to the printer. Reviewers can use the preview to try a flow and report what they observe.

## Why it exists
Code diffs do not show everything customers experience. Layout, navigation, and integration behavior can depend on several changes working together in a deployed version.

## Where the name comes from
Pre- means before, and view means look at. A preview is a chance to look before release. The cited source describes deployment previews and does not document the word's history.

## When prompting AI
Name the branch, the audience, and what to inspect. State any restrictions on test accounts, data, and access to the preview link.
