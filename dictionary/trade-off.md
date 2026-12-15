---
term: "trade-off"
slug: trade-off
aliases: ["tradeoff", "trade-offs", "tradeoffs"]
fields: ["vibe-coding", "dev-slang"]
topics: ["decisions", "design"]
level: beginner
short_definition: "A situation where getting more of one good thing means accepting less of another, so you must choose which to favor."
example_prompt: "Compare Postgres and MongoDB for my order-tracking app with 2 million rows. List the trade-offs in a table: query speed, schema changes, and hosting cost. Then recommend one and say what I give up."
vague_phrases:
  - "what do I lose if I pick this"
  - "which one is better"
ai_mistake: "Asked which option is better, an AI praises one choice and hides its costs, so you do not see what you are giving up."
related: ["cap-theorem", "premature-optimization"]
sources:
  - title: "Wikipedia, Trade-off"
    url: "https://en.wikipedia.org/wiki/Trade-off"
    supports: "A trade-off involves a sacrifice made to get something; in economics it is expressed as opportunity cost, the most preferred alternative given up."
status: draft
updated: 2026-12-15
---

## Explanation
A trade-off means you cannot have everything. If you pick one thing, you give up another. Think of a backpack with limited space: more food means less room for water.

## Why it exists
Resources are limited: time, money, memory, attention. Two good goals often use the same resource, so improving one takes from the other. A choice that looks free usually moves the cost somewhere you have not looked yet.

## Where the name comes from
Wikipedia describes a trade-off as a sacrifice made to obtain something, and in economics as opportunity cost. The name comes from the plain words "trade" and "off": you exchange one thing for another. The page does not document when the word was first written.

## When prompting AI
Ask for the trade-offs of each option, not only a winner. Name the criteria that matter to you, such as speed, cost, or effort to change later. Ask the AI to state what you give up with its recommendation.
