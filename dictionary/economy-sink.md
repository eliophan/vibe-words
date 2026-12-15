---
term: "economy sink"
slug: "economy-sink"
fields: ["game-design"]
topics: ["game-economy", "progression"]
level: "intermediate"
short_definition: "A mechanic that permanently removes currency or items from circulation in a game economy."
example_prompt: "Add an economy sink in RepairVendor.cs that consumes 30 gold per repair. Check that the gold is removed from the ledger."
vague_phrases: ["take currency out of circulation", "add something players can spend excess gold on"]
ai_mistake: "An AI may record a transfer to another player's account, leaving the same amount of currency in circulation."
related: ["pity-timer", "encumbrance", "duping"]
sources:
  - title: "Wikipedia, Gold sink"
    url: "https://en.wikipedia.org/wiki/Money_sink"
    supports: "Explains gold sinks that remove in-game currency, or items valued against it, to curb inflation"
status: reviewed
updated: 2026-12-15
---

## Explanation
Repairing gear can consume gold that disappears when the repair completes. It is like water leaving a tub through the drain.

## Why it exists
Repeatable activities can keep creating currency or items. If players only trade them back and forth, supply keeps rising and prices or progression costs can lose their intended effect.

## Where the name comes from
The sink receives resources and takes them out of circulation. Wikipedia calls the currency version a gold sink. The history of the broader phrase is undocumented in the source.

## When prompting AI
Name the resource to remove, the transaction that consumes it, and the ownership rule. Ask for a ledger check that proves the quantity in circulation went down.
