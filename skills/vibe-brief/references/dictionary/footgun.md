---
term: footgun
slug: footgun
aliases: [foot-gun, foot gun]
fields: [dev-slang, vibe-coding, security, backend-database]
topics: [code-quality, api-design]
level: beginner
short_definition: A feature, setting, or API design that makes it easy for users to hurt themselves or their project by mistake.
example_prompt: "Review our new config options in src/config.ts for footguns: flag any default or flag combination that could silently disable authentication or wipe data."
vague_phrases:
  - dangerous feature easy to misuse
  - API that lets you break things by accident
  - easy way to shoot yourself in the foot
ai_mistake: Asked to make an API "flexible", an AI adds unsafe shortcuts—like raw SQL string flags or silent fallbacks—that act as footguns for future callers.
related: [code-smell, happy-path]
confused_with:
  - slug: gotcha
    difference: A footgun is a feature whose design makes self-inflicted harm easy; a gotcha is documented behavior that surprises you. One feature can be both.
english_example: "Allowing `DELETE /users` without a required filter parameter is a massive footgun."
sources:
  - title: "Wiktionary: footgun"
    url: "https://en.wiktionary.org/wiki/footgun"
    supports: "definition as programming slang for a feature likely to make the user shoot themselves in the foot; etymology from foot + gun"
status: reviewed
updated: 2026-12-15
---

## Explanation
A footgun is a tool, API option, or language feature that makes it way too easy to accidentally cause a disaster—like deleting a whole table or disabling security checks.
Think of a stove whose "turn off" button sits right next to a "self-destruct" button of the same color and size.
It is not necessarily a bug; the danger is built right into the design.

## Why it exists
When APIs expose low-level power without safe defaults or clear guardrails, one tired developer making a typo can take down production.
Blaming "human error" does not prevent the next outage because humans will always make typos.
Calling a design a footgun shifts the focus to fixing the interface so that safe actions are easy and dangerous actions require deliberate effort.

## Where the name comes from
"Footgun" joins "foot" and "gun," playing on the English idiom "shoot yourself in the foot" (accidentally hurting your own cause).
It imagines a gun designed specifically to aim at your own foot. Wiktionary records it as humorous programming slang, with book quotations from 2015 onward. No coiner is documented.

## Example
A database helper `deleteRows(table, where?)` that deletes every row in the table when `where` is omitted or `undefined` is a classic footgun.

## When prompting AI
Tell the AI to "design this API with no footguns" and specify safe defaults, such as requiring explicit confirmation flags for destructive operations or refusing empty filters.
When reviewing existing code, ask it to list the biggest footguns a new teammate could trigger.
