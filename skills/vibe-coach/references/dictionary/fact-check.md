---
term: fact-check
slug: fact-check
aliases: [fact-checking, fact check]
fields: [ai-writing-marketing, ai-agents]
topics: [research, verification, writing]
level: beginner
short_definition: Verifying whether specific claims, numbers, dates, or quotes are accurate against primary or reliable evidence.
example_prompt: "Fact-check docs/release-blog.md. Use package.json and git tags for versions, the exported code for API names, and saved benchmark reports for performance figures. Mark each claim verified, contradicted, or unsupported and cite the evidence."
vague_phrases:
  - double-check if these statements are actually true
  - verify every number and claim before publishing
  - catch made-up facts in this draft
ai_mistake: Asked only to "proofread this draft", an AI fixes grammar and tone while leaving wrong API flags, outdated version numbers, or invented dates untouched.
related: [hallucination, grounding]
confused_with:
  - slug: cite-sources
    difference: Citing sources attaches a pointer to where a claim came from, while fact-checking independently verifies whether the claim is actually true against reliable evidence.
english_example: "Always fact-check AI-generated pricing tables against each vendor's live pricing page before publishing."
sources:
  - title: "Wikipedia: Fact-checking"
    url: "https://en.wikipedia.org/wiki/Fact-checking"
    supports: "definition of fact-checking as the process of verifying the factual accuracy of questioned reporting and statements, either internally before publication or externally afterward"
status: reviewed
updated: 2026-12-15
---

## Explanation

To fact-check is to compare a claim with reliable evidence, such as an official record or original data. Think of matching the items in your grocery bag against your receipt. A check may confirm or contradict a claim, or show that the evidence is missing.

## Why it exists

Errors enter writing from outdated memory, misread sources, or AI hallucinations, and confident phrasing hides them well.
Publishing wrong numbers, deprecated commands, or misattributed quotes breaks reader trust and wastes hours for people who follow your instructions.
A dedicated verification pass catches factual mistakes that normal copy-editing misses.

## Where the name comes from

The compound literally pairs "fact" with "check"—checking the facts in a piece of writing.
The cited source does not document who first coined the term.

## When prompting AI

Ask the AI to fact-check a draft against specific files, logs, or tool outputs you provide, rather than relying on its own memory alone.
Tell it to split claims into "verified", "contradicted", and "cannot verify from given sources" so gaps stay visible.
