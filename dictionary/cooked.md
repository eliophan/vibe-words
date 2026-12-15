---
term: cooked
slug: cooked
aliases: [we're cooked, am I cooked]
fields: [dev-slang, vibe-coding]
topics: [communication, culture]
level: beginner
short_definition: Slang meaning doomed, ruined, exhausted, or in serious trouble with little chance of an easy recovery.
example_prompt: "I accidentally ran a migration that dropped the staging users table—tell me if we're cooked or if we can restore from the last Postgres backup."
vague_phrases:
  - we are in huge trouble
  - this project is doomed
  - completely burned out or finished
ai_mistake: Taken literally by an overly formal AI, slang like "am I cooked?" can produce a confused reply instead of a calm triage plan for the broken build or incident.
related: [incident-ops, rollback-deploy, footgun]
english_example: "If we ship without rate limiting on the AI endpoint, our API bill is cooked."
sources:
  - title: "Wiktionary: cooked"
    url: "https://en.wiktionary.org/wiki/cooked"
    supports: "documents slang senses of 'cooked' as done in, ruined, doomed, or exhausted"
status: draft
updated: 2026-12-15
---

## Explanation
In modern internet and developer slang, saying someone or something is "cooked" means it is doomed, ruined, or completely exhausted. Think of a dish left in the oven too long: once it is burned, you cannot easily undo it. Developers say "my repo is cooked" after a botched rebase or "we're cooked" when a deadline is impossible.

## Why it exists
Developer chats, Discord servers, and social feeds favor short, expressive slang to signal panic, humor, or burnout in two words. Knowing the term helps non-native English readers tell the difference between "cooked" (doomed or finished) and "let him cook" (doing great work, do not interrupt).

## Where the name comes from
The slang extends older English expressions like "your goose is cooked" (you are finished). Wiktionary records "cooked" as slang for done in, ruined, or exhausted; the cited source does not pin down a single modern coiner.

## When prompting AI
You can open with casual slang like "am I cooked?" to describe a messy situation, then immediately paste the exact error message, git status, or logs so the AI skips sympathy and gives you concrete recovery steps.
