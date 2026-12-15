---
term: ship it
slug: ship-it
aliases: [ship, shipping]
fields: [dev-slang, deploy-ops, vibe-coding]
topics: [code-review, releasing]
level: beginner
short_definition: Approve finished work and release it to users instead of polishing it further.
example_prompt: "Check src/checkout.ts for blocking bugs only. If tests pass and there are no data-loss risks, tell me we can ship it today."
vague_phrases:
  - is this ready to launch
  - can we release this now
  - stop tweaking and publish it
ai_mistake: Without a clear signal to ship, an AI keeps suggesting extra refactors, edge-case abstractions, and cleanup passes instead of confirming whether the change is safe to release.
related: [lgtm, mvp, scope-creep]
english_example: "The fix passes all tests and handles the rollback case—ship it!"
sources:
  - title: "Wiktionary: ship"
    url: "https://en.wiktionary.org/wiki/ship"
    supports: "definition of 'ship' as releasing a product to customers and the phrase 'Ship it!'; origin in water-borne and freight transport"
status: reviewed
updated: 2026-12-15
---

## Explanation
To "ship" software means to release it to real users, and saying "ship it" means a change is good enough to go live now.
Think of a factory loading finished boxes onto a delivery truck: once the truck leaves the dock, the work is out in the world instead of sitting in the warehouse.
In code reviews and team chat, "ship it" is a strong, informal sign-off.

## Why it exists
Software is never truly finished. You can always rename one more variable, tune one more query, or wait for one more opinion.
Without a clear moment where a team agrees to stop polishing and release, useful fixes sit in branches and users never see them.
Saying "ship it" draws that line: the remaining flaws are small enough to fix later, and delivering value now matters more.

## Where the name comes from
The verb "ship" originally meant sending cargo by water-borne vessel, and later sending parcels or freight by any transport.
Software teams borrowed the word for releasing a product to customers—even when nothing physical moves—and turned "ship it" into a short approval phrase.
The exact person who first used "ship it" in software is not documented.

## Example
A teammate reviews your pull request for a login bug fix, sees that the regression test passes, and comments: "Clean fix, no blockers. Ship it!"

## When prompting AI
Use "ship it" or "ready to ship" when you want a go/no-go decision instead of a long wishlist of improvements.
Pair it with your release bar, such as "flag only security bugs, crashes, or broken tests; ignore style tweaks."
