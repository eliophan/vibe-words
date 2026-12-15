---
term: Threat modeling
slug: threat-modeling
aliases: [threat model]
fields: [security, vibe-coding]
topics: [secure-design, planning]
level: intermediate
short_definition: Thinking through what you are protecting, who might attack it and how, before or while you build, then deciding what to do about each risk.
example_prompt: "Before we build the file-sharing feature, make a lightweight threat model. List its assets (files, share links, accounts), the data flows, the trust boundaries, and for each flow what could go wrong. Then give the top 5 risks and one mitigation each."
vague_phrases:
  - what could go wrong with this feature
  - think like an attacker
  - security review before we build
ai_mistake: An AI writes the feature, then adds generic security tips at the end, without asking what is worth protecting or where untrusted data enters the system.
related: [defense-in-depth, least-privilege, never-trust-client-input, owasp-top-10]
confused_with:
  - slug: red-team
    difference: Threat modeling maps assets, data flows, and trust boundaries to catalog risks; red teaming actively simulates an adversary probing your system or plan to exploit weaknesses.
english_example: "The threat model showed that the share link was the weakest point, so we made it expire."
sources:
  - title: "MDN Web Docs: Threat modeling"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Threat_modeling"
    supports: "a process to identify and understand potential security risks; a model of the system covers components, assets, data flows, trust boundaries, dependencies and stakeholders; attack surfaces appear between unequally privileged components"
  - title: "OWASP Top 10:2025, A06 Insecure Design"
    url: "https://top10.owasp.org/2025/A06_2025-Insecure_Design/"
    supports: "calls for more use of threat modeling, secure design patterns and reference architectures; covers design and architectural flaws"
updated: 2026-12-16
---

## Explanation
Before leaving home for a trip, you walk through the house: which doors, who has keys, what is valuable. You decide what to lock and what to ignore.
Threat modeling is that walk-through for software, done as a few clear questions rather than a long report.

## Why it exists
Many security bugs are design choices, not typing mistakes. A scanner cannot tell you that a share link should expire, or that two parts of the system trust each other too much.
MDN describes a model of components, data flows and trust boundaries, because attacks usually happen where parts with different privilege meet. OWASP's 2025 list ranks insecure design and calls for more threat modeling.

## Where the name comes from
A "threat" is something that could cause harm and a "model" is a simplified picture of a system. A threat model is the picture plus the harms.

## When prompting AI
Ask for a short threat model before the code for anything with logins, uploads, payments, sharing or AI tools. Ask it to list assets, entry points, and trust boundaries, then the top risks and one fix for each.
Ask for the fixes to become tests or checks.
