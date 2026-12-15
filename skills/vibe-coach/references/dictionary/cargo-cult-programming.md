---
term: cargo cult programming
slug: cargo-cult-programming
aliases: [cargo cult, cargo culting]
fields: [dev-slang, vibe-coding, testing-debugging]
topics: [code-quality, working-style]
level: intermediate
short_definition: Copying code, patterns, or rituals without understanding why they work or whether they are actually needed.
example_prompt: "Audit src/api/client.ts for cargo cult programming: identify any retry headers, timeouts, or try/catch wrappers that do nothing useful, and explain why each one is needed or should be removed."
vague_phrases:
  - copying code without understanding it
  - keeping random lines just in case
  - following patterns blindly
ai_mistake: An AI frequently reproduces cargo cult patterns from training data—like adding unused `async` keywords, redundant null checks, or boilerplate design patterns—unless you ask it to justify every piece.
related: [boilerplate, code-smell, vibe-coding]
english_example: "Adding `setTimeout(..., 0)` around every state update without knowing why the bug disappeared is cargo cult programming."
sources:
  - title: "Wikipedia: Cargo cult programming"
    url: "https://en.wikipedia.org/wiki/Cargo_cult_programming"
    supports: "definition as ritual inclusion of unnecessary code without understanding; etymology via Melanesian cargo cults and Richard Feynman's 'cargo cult science'"
status: reviewed
updated: 2026-12-15
---

## Explanation
Cargo cult programming is copying snippets, design patterns, or magic fixes without understanding what they actually do.
Think of someone tapping the roof of a car three times before turning the key because the engine happened to start once when they did that.
The ritual looks busy and official, yet it does not address the real cause and leaves mysterious code behind for the next person.

## Why it exists
When deadlines are tight and a system is complex, pasting a fix that "worked for someone else" feels faster than diagnosing the root cause.
Over time, files fill up with superstitious workarounds nobody dares delete, and fragile bugs return the moment conditions change slightly.
Naming cargo cult programming pushes developers to ask "what exact mechanism makes this line necessary?" before keeping it.

## Where the name comes from
'Cargo cults' were movements in Melanesia under colonial rule. Physicist Richard Feynman described followers who, after World War II, built runways and wooden control towers, hoping that cargo planes would return. He used the image in the phrase 'cargo cult science', meaning work that copies the form of science but does not work. The term 'cargo-cult programming' appeared in version 2.5.1 of the Jargon File, a glossary of hacker slang, in January 1991. Anthropologists now avoid the term 'cargo cult' because it oversimplifies Melanesian beliefs.

## Example
A developer copies `JSON.parse(JSON.stringify(obj))` into a hot loop to "avoid bugs" even though `obj` is never mutated, slowing the service down and silently stripping `Date` objects.

## When prompting AI
Ask the AI to "avoid cargo cult patterns and explain the exact reason for every workaround or wrapper you add."
When debugging, require it to state the root cause before proposing a fix, rather than trying random snippets until the error goes away.
