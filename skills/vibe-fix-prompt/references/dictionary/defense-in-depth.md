---
term: defense in depth
slug: defense-in-depth
aliases: [layered security, defence in depth, layered defense]
fields: [security, deploy-ops, backend-database]
topics: [security-design, redundancy]
level: intermediate
short_definition: Protecting a system with several independent layers of controls, so that one failing layer does not expose everything.
example_prompt: "Apply defense in depth to the upload feature: validate file type and size at the API, store files outside the web root, scan them for malware, give the storage account write-only access, and log every upload."
vague_phrases:
  - one check is enough
  - add more security layers
  - what if the firewall fails
ai_mistake: An AI often adds one strong check, such as input validation, and declares the problem solved, with no second control if that check has a gap.
related: [least-privilege, validate-at-the-boundary, audit-log, csrf]
english_example: "Parameterized queries stop SQL injection, and defense in depth adds a read-only database user in case someone misses one."
sources:
  - title: "Wikipedia: Defense in depth (computing)"
    url: "https://en.wikipedia.org/wiki/Defense_in_depth_(computing)"
    supports: "definition as multiple layers of security controls; defend against an attack using several independent methods; layering tactic conceived by the NSA; the page does not cover military roots"
  - title: "MDN Web Docs: Cross-site request forgery (CSRF)"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF"
    supports: "uses the phrase 'defense in depth' for adding SameSite cookies on top of a primary defence"
status: reviewed
updated: 2026-12-15
---

## Explanation
Use several safeguards that work in different ways. A shop might use a lock, an alarm and a camera. In software, access checks prevent some harm, limited permissions reduce damage and logs help people detect it.

## Why it exists
Every single control has gaps: a bug, a forgotten route, a bad setting, a mistake by a tired developer. Perfect security in one place is not realistic.
If one safeguard fails, others can still block the action, limit damage or help the team notice what happened.
Layers should fail in different ways. Wikipedia describes the aim as defending against a particular attack using several independent methods, so a failure of one control still leaves others.
The cost is more work and some overlap, which is the point: the overlap is the safety margin.

## Where the name comes from
"In depth" describes several layers of protection. Wikipedia attributes the information-security layering tactic to the US National Security Agency. The cited sources do not trace who coined the phrase.

## When prompting AI
Ask for at least two independent controls for each risky feature, and say which attack each one covers.
Ask the AI to list what happens if each control fails alone. This finds single points of failure.
Remember that layers must be independent: two checks that share the same bug count as one.
