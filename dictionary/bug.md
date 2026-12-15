---
term: "bug"
slug: bug
aliases: ["software defect", "software bug"]
fields: ["testing-debugging", "vibe-coding"]
topics: ["debugging", "bug-reports"]
level: beginner
short_definition: "A fault in software that can cause it to behave incorrectly."
example_prompt: "Fix the bug in cart totals where changing quantity from one to two leaves the subtotal unchanged. Add a regression test for that case."
vague_phrases:
  - "fix what is broken here"
  - "make this stop giving the wrong result"
ai_mistake: "An AI may alter the displayed number without fixing how the cart computes the subtotal."
related: ["reproduce", "debug"]
sources:
  - title: "Wiktionary, Bug"
    url: "https://en.wiktionary.org/wiki/bug"
    supports: "Records the computing sense of bug as a fault in software or hardware."
status: reviewed
updated: 2026-12-15
---

## Explanation
A bug is a fault in the software that causes unwanted behavior under some conditions. It is like a loose wire in a lamp that flickers only when you move it. The flicker helps you notice and locate the fault.

## Why it exists
Software combines rules about state, input, and timing. A rule can work for the case the author tried and fail for another combination the author never saw.

## Where the name comes from
Bug has a computing sense meaning a fault. The word also means an insect. The cited source records these senses and does not establish when software teams began using the term.

## When prompting AI
Give the steps to reproduce the bug and the intended result. Ask for a test that would have failed before the fix.
