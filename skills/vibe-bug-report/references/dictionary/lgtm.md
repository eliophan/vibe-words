---
term: LGTM
slug: lgtm
aliases: [looks good to me]
fields: [dev-slang, deploy-ops]
topics: [code-review]
level: beginner
short_definition: Short code-review sign-off meaning "looks good to me" and the change is approved.
example_prompt: "Review the diff in src/auth/session.ts for security issues. Do not give me a quick LGTM; list at least two edge cases you checked."
vague_phrases:
  - looks fine to me
  - approved to merge
  - no issues from my side
ai_mistake: When asked to "review this PR", an AI often gives a polite, rubber-stamp approval on surface style without actually checking logic errors or failure paths.
related: [ptal, nit, ship-it]
english_example: "I tested the migration locally and checked the edge cases—LGTM."
sources:
  - title: "Wiktionary: LGTM"
    url: "https://en.wiktionary.org/wiki/LGTM"
    supports: "expansion 'looks good to me' and reported origin at Google in the early 2000s for code review"
status: reviewed
updated: 2026-12-15
---

## Explanation
LGTM stands for "Looks Good To Me." Reviewers type it on a pull request to say they read the change and approve merging it.
Think of a chef tasting a dish and giving a quick thumbs-up before it goes to the dining room.
It is fast, informal, and common on GitHub and in team chat.

## Why it exists
Code reviews happen dozens of times a day, and teams need an unmistakable signal that a reviewer is done checking and no longer blocking the merge.
Without a clear approval token, authors are left guessing whether a quiet reviewer is still reading or agrees with the change.
At the same time, typing "LGTM" too casually creates a risk of rubber-stamping—approving code without really reading it.

## Where the name comes from
LGTM is an initialism of "looks good to me."
According to Wiktionary, it is said to have originated inside Google in the early 2000s to give positive approval in code reviews, though no single original author is documented.

## Example
On a pull request with two small comments already resolved, the reviewer replies: "Thanks for adding the null check. LGTM!" and clicks Approve.

## When prompting AI
Use "LGTM" when setting a strict review standard: tell the AI not to give an LGTM until specific checks pass (tests, types, error handling).
Ask it to explain what it verified before approving, so you do not get an empty rubber stamp.
