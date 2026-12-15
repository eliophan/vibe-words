---
term: "logs"
slug: logs
aliases: ["log entries", "log records"]
fields: ["testing-debugging", "deploy-ops"]
topics: ["debugging", "observability"]
level: beginner
short_definition: "Records a system writes about events that happened while it ran."
example_prompt: "Review the checkout logs from 10:00 to 10:10 UTC and group payment failures by request ID. Keep payment details out of the report."
vague_phrases:
  - "show me what the app recorded"
  - "read the lines from when it failed"
ai_mistake: "An AI may inspect the current UI state and miss evidence that an earlier request timed out."
related: ["structured-logging", "console"]
confused_with:
  - slug: structured-logging
    difference: Logs are any event records a system emits, while structured logging is the practice of formatting them as named fields so tools can query them.
sources:
  - title: "OpenTelemetry, Logs"
    url: "https://opentelemetry.io/docs/concepts/signals/logs/"
    supports: "Defines an individual log as a record of an event and describes common fields."
status: reviewed
updated: 2026-12-15
---

## Explanation
Logs preserve records of events while a program runs. Think of a building desk's visitor book, where each entry records who arrived and when. A software record might carry a timestamp, error code, or request ID.

## Why it exists
A running system can handle many requests at once, and its current state rarely shows what each one did. Without event records, an intermittent failure can leave little evidence after it passes.

## Where the name comes from
A log is a running record, and logs are the records a program keeps or emits. The cited source covers software logs and does not document the history of the term.

## When prompting AI
Give the service, time window and timezone, and identifiers you want to trace. Specify which sensitive fields to omit from any output.
