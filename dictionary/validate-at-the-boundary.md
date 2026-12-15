---
term: validate at the boundary
slug: validate-at-the-boundary
aliases: [input validation, validation, validate at the trust boundary]
fields: [security, backend-database, vibe-coding]
topics: [input-handling, trust-boundary]
level: beginner
short_definition: Check data against clear rules when it crosses into a part of the system that will use it, and reject data that fails.
example_prompt: "Validate at the boundary in POST /users: allow only an email string up to 254 characters and an age integer from 13 to 120. Reject anything else with HTTP 400 before it reaches the database layer."
vague_phrases:
  - check the form input
  - make sure users can't send bad data
  - add some validation
ai_mistake: Asked to "add validation", an AI often checks only in the browser form, or sprinkles checks deep inside business code, so a direct API call still sends bad data in.
related: [prompt-injection]
confused_with:
  - slug: sanitization
    difference: Validation decides whether to accept or reject the input as it enters; sanitization changes or cleans data so it is safe to use in one particular place.
english_example: "We validate at the boundary, so the service code can assume the order id is already a positive integer."
sources:
  - title: "OWASP Cheat Sheet: Input Validation"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html"
    supports: "server-side checks at the trust boundary; allowlist rules; syntax and meaning checks; reject invalid requests; validation is separate from output encoding and parameterized queries"
status: reviewed
updated: 2026-12-15
---

## Explanation
Data from outside your system is unknown until you check it. A form field, a URL parameter, a file upload and a message from another service are all "outside".
Validating at the boundary means you check the data against clear rules where it enters: the right type, the right format, a sane length and a value that makes sense.
Check the data at the door for the right type, format, size and value. Refuse it if it fails. Think of a security desk that checks visitors before they enter a restricted area.

## Why it exists
Code deep inside a system assumes its inputs are already good. A function that expects a number will misbehave when it gets text, a huge value or nothing at all.
Bad input then travels far from where it entered, and the failure shows up later in a place that is hard to trace.
Worse, an attacker can use input that nobody checked as the starting point of an attack.
Checking at the boundary gives one clear place to enforce the rules, so the inside of the system can trust its types.
OWASP stresses that the check must happen on the server, because browser checks can be bypassed, and that data from internal sources must be checked too when it crosses a trust boundary.

## Where the name comes from
A trust boundary is a line where the receiving part of a system needs to check the data it gets.
"Validate" means to check that something is valid, that is, that it meets the rules.
No source I opened records who first said "validate at the boundary". The phrase is the plain combination of these parts, and its history is not documented.

## When prompting AI
Say "validate at the boundary" and name where the boundary is (the route handler, the queue consumer, the CLI argument parser).
Give the exact rules: types, lengths, ranges, and what error to return.
Ask for an allowlist of accepted values, not a list of bad ones, and ask that the server does the check even if the form also checks.
