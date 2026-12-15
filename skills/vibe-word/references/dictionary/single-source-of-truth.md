---
term: single source of truth
slug: single-source-of-truth
aliases: [SSOT, source of truth]
fields: [backend-database, frontend-ui, vibe-coding]
topics: [data-modeling, consistency]
level: beginner
short_definition: One authoritative place for each piece of data, where updates originate and from which other copies are derived.
example_prompt: "The user's email is stored in both the users table and the profile JSON. Make users.email the single source of truth: only the account service may update it, and the profile page reads a copy that refreshes within 1 minute."
vague_phrases:
  - the data is different in two places
  - which one is the real value
  - the screen shows old data
ai_mistake: Asked to "add a field", an AI often copies the value into a second table or local state variable that can be edited on its own, so the two values disagree after an update.
related: [coupling]
confused_with:
  - slug: dry
    difference: A single source of truth gives data one authority for updates. DRY gives each piece of knowledge one authoritative representation.
english_example: "The config file is the single source of truth for the port number; the docs just link to it."
sources:
  - title: "Wikipedia: Single source of truth"
    url: "https://en.wikipedia.org/wiki/Single_source_of_truth"
    supports: "definition: every data element is mastered or edited in only one place; read-only copies are allowed"
status: reviewed
updated: 2026-12-15
---

## Explanation
A shared calendar is the authority for a meeting time. A phone can keep a copy, but the calendar decides the time if they disagree.

## Why it exists
When two places can independently edit the same fact, their values can disagree and callers may have no rule for choosing one. Give edits one authoritative home. Other copies can still be useful, as long as they are updated from that authority.
The root problem is competing authority, not the existence of copies. Lag between the authority and a copy is a separate issue, handled by deciding how fresh a copy must be.

## Where the name comes from
The phrase is plain English: one *source* (where a fact is mastered) that is *the truth* (the value everyone trusts).
Wikipedia describes it as structuring information models and data schemas so that every data element is mastered, or edited, in only one place.
The sources I opened do not name who first used the phrase, so its history is not documented here.

## When prompting AI
Name the authority for the field and which paths may update it. If callers read a cache or copy, say how it is refreshed and how stale it may be.
