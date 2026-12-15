---
term: Allowlist
slug: allowlist
aliases: [allow list, safelist]
avoid: [whitelist]
fields: [security, backend-database, frontend-ui]
topics: [input-handling, validation]
level: beginner
short_definition: A list of the only values that are allowed, with everything else rejected, instead of trying to list everything that is bad.
example_prompt: "For the sort query parameter, accept only the values name, createdAt and price using an allowlist, and return 400 for anything else. Use the same allowlist approach for the redirect hosts and the fields that PATCH /api/profile may update."
vague_phrases:
  - only allow certain values
  - block the bad characters
  - make a list of what is permitted
ai_mistake: An AI writes a blocklist of 'dangerous' characters or fields, then misses a new one, instead of defining what is permitted and rejecting the rest.
related: [validate-at-the-boundary, never-trust-client-input, sanitization, mass-assignment, ssrf]
confused_with:
  - slug: sanitization
    difference: An allowlist rejects anything not on the list; sanitization changes a value to make it safe, which can miss cases.
english_example: "We switched from a blocklist to an allowlist of sort fields."
sources:
  - title: "OWASP Cheat Sheet Series: Input Validation"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html"
    supports: "section 'Allowlist vs Denylist': define what the application accepts and reject values outside those rules; do not try to recognize every malicious string; blocking apostrophes rejects legitimate names without making a query safe"
  - title: "OWASP Cheat Sheet Series: Mass Assignment"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html"
    supports: "explicitly allow-list fields when binding to an object; a block-list fails when a new or overlooked sensitive field remains bindable"
status: reviewed
updated: 2026-12-16
---

## Explanation
A club has a guest list. Only names on the list get in. The other approach is a list of banned people, which fails the first time a banned person uses a new name.
An allowlist is the guest list for values, fields, hosts, file types or commands.

## Why it exists
The set of bad inputs is open-ended and attackers invent new ones. The set of good inputs is usually small and known.
OWASP's input validation sheet says to define what the application accepts and reject the rest, rather than trying to recognize every malicious string. The mass assignment sheet shows the same thing for fields: a blocklist breaks when someone adds a sensitive field and forgets it.

## Where the name comes from
The name is the plain meaning: a list of what is allowed. The older word "whitelist" means the same thing; many teams now write "allowlist" and "denylist" or "blocklist" instead. The OWASP pages use "allowlist" and "denylist", and the history of the older word is not documented in them.

## When prompting AI
Say "allowlist" and name the exact values. Use it for sort fields, redirect targets, file types, outbound hosts and writable fields.
Ask the AI to reject anything else with a clear 400 error instead of trying to clean it.
