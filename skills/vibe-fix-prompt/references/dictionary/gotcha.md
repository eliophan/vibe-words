---
term: gotcha
slug: gotcha
aliases: [gotchas]
fields: [dev-slang, testing-debugging, vibe-coding]
topics: [code-quality, debugging]
level: beginner
short_definition: A surprising, counter-intuitive quirk in a language, library, or tool that works as documented yet easily trips developers up.
example_prompt: "Before I migrate src/dates.ts from Moment to native Date, list the top 5 JavaScript Date gotchas (like zero-indexed months and timezone parsing) with a 1-line example for each."
vague_phrases:
  - weird hidden trap
  - surprising quirk that causes bugs
  - thing that looks right but behaves weirdly
ai_mistake: When explaining a library or API, an AI focuses on the clean normal usage and skips subtle gotchas—like JavaScript's `Array.prototype.sort` sorting numbers as strings—until your code breaks in production.
related: [happy-path, code-smell]
confused_with:
  - slug: footgun
    difference: A gotcha is documented behavior that surprises you; a footgun is a feature whose design makes self-inflicted harm easy. One feature can be both.
english_example: "Watch out for the YAML gotcha where the country code `NO` is parsed as boolean `false`."
sources:
  - title: "Wikipedia: Gotcha (programming)"
    url: "https://en.wikipedia.org/wiki/Gotcha_(programming)"
    supports: "definition as a valid, documented construct that is counter-intuitive and invites mistakes; classic C `if (a = b)` example"
  - title: "Wiktionary: gotcha"
    url: "https://en.wiktionary.org/wiki/gotcha"
    supports: "etymology as colloquial contraction of 'got you', used when catching someone by surprise"
status: reviewed
updated: 2026-12-15
---

## Explanation
A gotcha is valid, documented behavior in a language or API that surprises most people and easily leads to mistakes.
Think of a door with a flat pull handle that actually says "Push" in tiny letters: the door works as designed, yet almost everyone bumps into it the first time.
Because the code is technically valid, the compiler or runtime often gives no error at all.

## Why it exists
Languages and libraries evolve over decades while trying to stay backwards-compatible, leaving behind awkward corners and surprising defaults.
Without warning teammates about these quirks, every new developer steps on the exact same rake and wastes hours debugging valid-looking code.
Listing gotchas in docs and reviews turns painful tribal knowledge into quick, avoidable lessons.

## Where the name comes from
"Gotcha" is a spoken contraction of "got you," used as an exclamation when you catch someone by surprise with a trick or prank.
Wikipedia, citing the Jargon File, uses it for valid code that works as documented but almost invites mistakes. The first programming use is not documented.

## Example
```js
// JavaScript gotcha: default sort() converts numbers to strings.
[10, 2, 1].sort(); // [1, 10, 2]
```

## When prompting AI
Ask "what are the common gotchas with X?" before adopting a new library, SQL feature, or browser API.
Specify your exact runtime version (for example, Node 22 or Postgres 16) so the AI lists real, current traps rather than outdated trivia.
