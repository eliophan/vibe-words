---
term: "structured logging"
slug: structured-logging
aliases: ["structured logs"]
fields: [deploy-ops, backend-database, testing-debugging, ai-agents]
topics: [telemetry, logging]
level: intermediate
short_definition: "Recording events in a consistent format with named fields that tools can query."
example_prompt: "Add structured logging to POST /checkout with request_id, duration_ms, and result, and verify each field is present in the JSON output."
vague_phrases:
  - "make the logs searchable by field"
  - "put request IDs and timing in every log"
ai_mistake: "The AI adds readable messages with variable wording that a log query cannot filter reliably."
related: [observability, distributed-tracing, logs]
confused_with:
  - slug: logs
    difference: Logs are any event records a system emits, while structured logging formats those records with consistent named fields so tools can query them.
sources:
  - title: "Google Cloud on structured logging"
    url: "https://cloud.google.com/logging/docs/structured-logging"
    supports: "Named fields in JSON logs and querying fields."
status: reviewed
updated: 2026-12-15
---

## Explanation
A structured log has named fields such as request ID and duration. It is like a form with the same boxes on every page. A tool can filter or group the values without guessing where they sit in a sentence.

## Why it exists
Logs from many processes pile up faster than people can scan them. Free-form messages may express the same fact in different positions or words. A stable structure lets software find and compare the facts across events.

## Where the name comes from
Logging means recording events. Structured refers to the explicit layout, such as the named keys in a JSON object. The cited documentation does not give a naming history for this usage.

## When prompting AI
Give the AI the field names, value types, and one example query the logs must support. Name any sensitive values that should stay out of the logs.
