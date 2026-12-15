---
term: cooked
slug: cooked
aliases: [we're cooked, am I cooked]
fields: [dev-slang, vibe-coding]
topics: [communication, culture]
level: beginner
short_definition: Slang for being in serious trouble or a hopeless situation, or for being exhausted.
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
    supports: "records slang senses of cooked: 'in trouble; in a hopeless situation' and 'done in, exhausted'"
status: reviewed
updated: 2026-12-15
---

## Explanation
In slang, saying someone or something is "cooked" means it is in deep trouble, or that a person is exhausted. Think of a dish left in the oven too long: once it is burned, you cannot easily undo it. You may see "my repo is cooked" after a bad rebase, or "we're cooked" when a deadline looks impossible.

## Why it exists
Chat and social feeds reward short words that carry a lot of feeling, so people describe a bad situation in one word instead of explaining it. For a reader whose first language is not English, the literal food meaning hides the slang one, so the message is easy to misread.

## Where the name comes from
"Cooked" is the past participle of the verb "cook". Wiktionary records the slang senses "in trouble; in a hopeless situation" and "exhausted", and lists the older idiom "someone's goose is cooked" as a related phrase. When and where the slang sense started is not documented in the cited source.

## When prompting AI
You can open with casual slang like "am I cooked?" to describe a messy situation, then immediately paste the exact error message, git status, or logs so the AI skips sympathy and gives you concrete recovery steps.
