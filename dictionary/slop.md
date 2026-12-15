---
term: "slop"
slug: slop
aliases: ["AI slop"]
fields: ["dev-slang", "vibe-coding"]
topics: ["ai-output", "code-quality"]
level: beginner
short_definition: "Low-quality AI-generated material that was produced with little care for accuracy or usefulness."
example_prompt: "Remove the slop from the generated FAQ in docs/billing.md. Keep only answers supported by the billing policy and flag any missing facts."
vague_phrases:
  - "get rid of the generic AI filler"
  - "remove the made-up generated content"
ai_mistake: "An AI may change the tone while leaving invented refund rules and repeated answers."
related: ["hallucination", "code-review"]
sources:
  - title: "Wiktionary, Slop"
    url: "https://en.wiktionary.org/wiki/slop"
    supports: "Records the AI sense of slop as low-quality generated content."
status: reviewed
updated: 2026-12-15
---

## Explanation
Slop is a dismissive term for careless output, often generated in bulk. It is like a pile of photocopied flyers with unreadable text and the wrong address. In software projects it can include generic comments, invented documentation, or code that looks plausible but fails basic checks.

## Why it exists
Generating more text or code is much quicker than checking each claim or behavior. Without checks tied to the task, that speed can fill a project with material that someone else has to sort through.

## Where the name comes from
Slop has older senses involving watery or messy material, and the dictionary also records a sense for low-quality AI output. The cited source does not document the history of that newer sense.

## When prompting AI
Point to the files and define what should be removed, verified, or kept. Give examples of the defects you mean so the AI can make targeted edits.
