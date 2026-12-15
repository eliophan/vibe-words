---
term: "duping"
slug: "duping"
fields: ["game-design", "testing-debugging"]
topics: ["inventory", "game-economy"]
level: "intermediate"
short_definition: "Using a game bug to make unauthorized copies of an item or currency."
example_prompt: "Add duping prevention in InventoryTransfer.cs. Assert that each unique item has at most one owner after any successful transfer or retry."
vague_phrases: ["stop items getting copied by bugs", "prevent inventory duplication"]
ai_mistake: "An AI may hide the second copy in the inventory screen while leaving two owners recorded on the server."
related: ["economy-sink", "netcode"]
sources:
  - title: "Wikipedia, Duping in video games"
    url: "https://en.wikipedia.org/wiki/Duping_(video_games)"
    supports: "Defines unauthorized duplication of items or currency and describes its effect on persistent economies"
status: reviewed
updated: 2026-12-15
---

## Explanation
A game bug can leave two copies of an item where only one should exist. It is like a warehouse register that counts the same box as stock in two stores.

## Why it exists
The game may keep item records in more than one place. If ownership changes lack a single consistent update, the parts can disagree after a failure, and unauthorized copies can inflate the supply.

## Where the name comes from
Duping shortens duplicating. In games the word refers to creating unauthorized duplicates. The history of the shorthand is undocumented in the source.

## When prompting AI
Ask for an ownership invariant and a test that verifies it after retries and interrupted transfers. Have the AI check authoritative inventory records as well as the interface.
