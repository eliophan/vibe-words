---
term: "red team"
slug: red-team
aliases: ["red teaming", "red-team this"]
fields: [security, ai-agents, vibe-coding]
topics: [secure-design, critical-thinking]
level: intermediate
short_definition: "A group or exercise that simulates an adversary attacking your own system or plan so you can find weaknesses and improve defenses."
example_prompt: "Red-team this signup and password-reset flow in src/auth/: act as an attacker trying to take over accounts or bypass rate limits, and list concrete attack paths."
vague_phrases:
  - "try to break my app like a hacker"
  - "attack my own design to find weak spots"
  - "test how someone could abuse this feature"
ai_mistake: "An AI reviews code only along the happy path and misses how a hostile user would chain small gaps into an exploit."
related: [devils-advocate, pre-mortem, sycophancy]
confused_with:
  - slug: threat-modeling
    difference: "Red teaming actively simulates an attacker probing your system or plan to exploit weaknesses; threat modeling maps assets, data flows, and trust boundaries to catalog risks."
sources:
  - title: "Wikipedia: Red team"
    url: "https://en.wikipedia.org/wiki/Red_team"
    supports: "Defines a red team as a group simulating an adversary to test defenses and fight groupthink, paired with a defending blue team; traces 1960s U.S. Cold War military simulation origin (including RAND Corporation, red for the Soviet Union and blue for the United States)."
updated: 2026-12-16
---

## Explanation
Red teaming means putting on an attacker's hat and actively trying to break, bypass, or abuse your own app, prompt, or plan. It is like hiring a lockpicker to break into your own house before you move in so you learn which window latches fail in practice. The exercise tests how your defenses hold up against someone who does not follow your intended path.

## Why it exists
Builders test systems the way honest users behave, which leaves assumptions about trusted inputs, sequencing, and error paths untested. Groupthink also hides risks that look obvious to an outsider. Simulating a deliberate adversary uncovers how small flaws combine into real abuse.

## Where the name comes from
In the 1960s, U.S. military and think-tank Cold War simulations (including exercises at the RAND Corporation) used a "red team" to represent the Soviet Union and a "blue team" to represent the United States. Cybersecurity and engineering teams later adopted the name for groups that test defenses by simulating an adversary.

## When prompting AI
Name the boundary or flow you want tested (such as auth, payments, file uploads, or tool permissions) and ask the AI to red-team it for specific abuse paths rather than generic security advice. Ask for step-by-step exploit scenarios and concrete defenses or tests to close each one.
