---
term: "visual regression test"
slug: visual-regression-test
aliases: ["screenshot test", "visual comparison", "visual diff test"]
fields: ["testing-debugging", "frontend-ui"]
topics: ["browser-testing", "ui-testing"]
level: intermediate
short_definition: "A test that takes a screenshot and compares it with a stored reference image, failing when the pixels differ too much."
example_prompt: "Add a visual regression test for the pricing page in tests/pricing.spec.ts using toHaveScreenshot(). Generate the reference images on CI's Linux image, not my Mac, and set a small pixel tolerance."
vague_phrases:
  - "make sure the page still looks the same"
  - "catch layout changes by accident"
  - "compare screenshots before and after"
ai_mistake: "An AI generates reference screenshots on your laptop, so every CI run fails because fonts and rendering differ."
related: ["snapshot-test", "regression-test", "end-to-end-test", "flaky-test", "layout-shift"]
confused_with:
  - slug: snapshot-test
    difference: "A visual regression test compares screenshots of the rendered page; a snapshot test usually compares stored text or data output."
sources:
  - title: "Playwright: Visual comparisons"
    url: "https://playwright.dev/docs/test-snapshots"
    supports: "toHaveScreenshot generates reference screenshots on first run and compares later runs against them; rendering varies by OS, settings and hardware"
status: reviewed
updated: 2026-12-16
---

## Explanation
The first run saves a screenshot as the reference. Later runs take a new screenshot and compare it with the reference. If they differ, the test fails and shows the difference.
It is like the spot-the-difference puzzle, done by a program.

## Why it exists
Layout bugs are not caught by tests that read text or data. A small CSS change can move a button off the screen and every other test still passes.
Comparing the pictures catches that. But rendering varies with the machine, so references must be made in the same environment that runs the tests.

## Where the name comes from
"Regression" means something that used to work has gotten worse. "Visual" says the check is on the appearance.
The cited Playwright page uses "visual comparisons" and does not trace the longer name.

## When prompting AI
Say where the references must be made, which part of the page to capture, and how much difference is allowed.
Ask the AI to mask things that change on every run, such as dates and ads, so the test does not fail for them.
