---
term: audit log
slug: audit-log
aliases: [audit trail]
fields: [security, backend-database, deploy-ops]
topics: [logging, accountability]
level: intermediate
short_definition: A time-ordered record of important actions, kept so people can check later what happened and who or what took part.
example_prompt: "Add an audit log for role changes and refunds: record timestamp in UTC, actor user id, action, target id, source IP and result. Make the table insert-only for the app account, and never write passwords or tokens to it."
vague_phrases:
  - keep a record of what users did
  - who changed this
  - log everything
ai_mistake: An AI often adds ordinary debug logging that can be edited or deleted and may contain secrets, instead of a protected record with who, what and when.
related: [authentication, secrets-out-of-code, defense-in-depth]
english_example: "The audit log showed that the admin account changed the price at 02:14, before the sale."
sources:
  - title: "Wikipedia: Audit trail"
    url: "https://en.wikipedia.org/wiki/Audit_trail"
    supports: "definition as a security-relevant chronological record; uses for investigation; protecting the process from ordinary users; HIPAA and PCI DSS requirements; the page does not give the word's etymology"
  - title: "OWASP Cheat Sheet: Logging"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
    supports: "which security events to log; when, where, who and what; what never to log; protecting log integrity"
status: reviewed
updated: 2026-12-15
confused_with:
  - slug: security-logging
    difference: "An audit log records who did what for accountability; security logging and alerting is the wider habit of recording attack signals and acting on them."
---

## Explanation
An audit log is a diary of important actions in a system. Each line records an action, a time, a target and, when known, the person or system responsible.
It is like the sign-in sheet at a building: it does not stop anyone, but it tells you afterwards who was there.
Typical entries are logins, failed logins, permission changes, data exports and deletions.

## Why it exists
When something goes wrong, such as a data leak, a wrong refund or a deleted account, the first questions are "who did it" and "what else did they touch". Without a record, nobody can answer, and attackers can act without leaving a trace.
Accountability also helps honest users. Knowing that actions are recorded discourages abuse, and the record settles disputes.
Some rules require it: Wikipedia lists the HIPAA Security Rule and PCI DSS as examples.
A log only works if it can be trusted. OWASP advises tamper detection, restricted access, write-only accounts and never logging secrets such as passwords or tokens.

## Where the name comes from
An "audit" is a formal check of records, and a "log" is a running list of events, so an audit log is a list of events kept so that they can be checked.
Wikipedia's page treats "audit trail" and "audit log" as the same thing. The sources I opened do not explain the history of either word, so that is not documented here.

## When prompting AI
List the exact events to record, and the fields: when, where, who and what. Ask for a protected store where the app can add records but not edit or delete them.
Say what must never be logged (passwords, tokens, card numbers).
Ask for tests that confirm an event is written when the action happens.
