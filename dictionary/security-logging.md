---
term: Security logging and alerting
slug: security-logging
aliases: [security monitoring, logging and alerting failures]
fields: [security, deploy-ops, backend-database]
topics: [logging, incident-response]
level: intermediate
short_definition: Recording security-relevant events, such as failed logins and permission denials, and alerting someone when the pattern looks like an attack.
example_prompt: "Add security logging and alerting. Add security logging to the auth routes: log every login success and failure, password reset request, role change and permission denial with timestamp, user id, IP and route. Never log passwords, tokens or full card numbers. Alert when one IP has 20 failed logins in 5 minutes."
vague_phrases:
  - how would I know if someone was attacking
  - log the logins
  - get a message when something suspicious happens
ai_mistake: An AI logs only successful requests, or logs entire request bodies, so failed attacks leave no trace and passwords and tokens end up in the log files.
related: [audit-log, logs, structured-logging, observability, rate-limiting, credential-stuffing]
confused_with:
  - slug: audit-log
    difference: An audit log is a record of who did what for accountability; security logging and alerting is the wider habit of logging attack signals and acting on them.
english_example: "We had logs, but no alerting, so the credential stuffing ran for a week unnoticed."
sources:
  - title: "OWASP Top 10:2025, A09 Security Logging and Alerting Failures"
    url: "https://top10.owasp.org/2025/A09_2025-Security_Logging_and_Alerting_Failures/"
    supports: "without logging and monitoring attacks cannot be detected, and without alerting a quick response is hard; failures include not logging logins, failed logins and high-value transactions, or logging only successes; renamed to stress alerting; includes sensitive data in logs (CWE-532)"
  - title: "OWASP Cheat Sheet Series: Logging"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html"
    supports: "includes sections on attacks on logs and on confidentiality, integrity, availability and accountability of logs"
status: draft
updated: 2026-12-16
---

## Explanation
A shop with cameras that nobody watches records the robbery and stops no one. A shop with cameras and an alarm can react.
Logging is the camera. Alerting is the alarm. Security needs both.

## Why it exists
Attacks start small: a few failed logins, a strange role change. If these events are not recorded, no one sees the pattern. If they are recorded and nobody is told, the log is read after the damage.
OWASP's A09 page lists the failures: not logging failed logins, logging only successes, and unclear messages. It also warns against putting sensitive data in logs. The category name was changed to stress alerting.

## Where the name comes from
The name lists the two parts: logging (recording events) and alerting (telling a person). OWASP's Top 10 uses it as a category title; the 2025 page says the name changed slightly to emphasize alerting.

## When prompting AI
List the events to record and the fields, plus what must never be logged. Ask for a specific alert rule with a number and time window.
Ask who gets the alert and what they should do first.
