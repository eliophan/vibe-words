---
title: Security-first habits
slug: security-first-habits
summary: Six habits for checking input, protecting secrets and limiting damage when a safeguard fails.
level: beginner
terms: [never-trust-client-input, validate-at-the-boundary, sanitization, least-privilege, secrets-out-of-code, defense-in-depth]
status: reviewed
updated: 2026-12-15
---

These terms are habits, not tools. They start from one idea: data and code that you do not control may be hostile.
First, do not trust what the client sends (never trust client input). Then check it at the door (validate at the boundary), and clean it where it must stay rich (sanitization).
Next, limit the damage when something still fails (least privilege), keep keys out of the places code travels (secrets out of code), and put several layers in a row (defense in depth).
