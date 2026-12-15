---
term: at-least-once delivery
slug: at-least-once-delivery
aliases: [at-least-once]
fields: [backend-database, deploy-ops]
topics: [distributed-systems, reliability, queues]
level: intermediate
short_definition: A guarantee that each message reaches a consumer one or more times under the system's stated conditions.
example_prompt: "Our SQS standard queue uses at-least-once delivery. In one PostgreSQL transaction, insert the invoice event ID into a table that enforces unique IDs. Use `ON CONFLICT DO NOTHING` and credit the ledger only if the insert adds a row. Delete the SQS message after the transaction commits. Verify one ledger credit when two consumers receive the same event concurrently and when a consumer crashes after commit but before deletion."
vague_phrases:
  - the queue might send the same job twice
  - guaranteed not to lose messages even if duplicates arrive
  - webhook or queue events can be delivered more than once
ai_mistake: An AI writes queue consumers and webhook handlers assuming each message arrives exactly once, or checks for duplicates in a separate query before applying the side effect, leaving a race window or lost work on crash.
related: [idempotent, dead-letter-queue, exponential-backoff, eventual-consistency]
english_example: "The consumer credited the ledger once because only the first delivery could insert the event ID, and the insert and credit committed together."
sources:
  - title: "AWS Documentation: Amazon SQS standard queues"
    url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues.html"
    supports: "Standard queues provide at-least-once delivery and can return multiple copies of a message."
  - title: "AWS Documentation: Amazon SQS at-least-once delivery"
    url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/standard-queues-at-least-once-delivery.html"
    supports: "why redundant message storage can cause a message to be delivered more than once"
  - title: "AWS Documentation: Using dead-letter queues in Amazon SQS"
    url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html"
    supports: "How a receive limit moves messages from the source queue to a dead-letter queue and how retention determines expiry in the dead-letter queue."
status: reviewed
updated: 2026-12-15
---

## Explanation
The system can deliver a message again when it receives no acknowledgment. Delivery does not guarantee that the worker completed the job.
Think of a courier who may bring a second package after losing the receipt for the first one.

## Why it exists
A queue cannot always tell whether a worker stopped before processing a message or after processing it but before acknowledging it.
Redelivery gives the job another chance, so the worker must be safe to run twice.
Check retention and dead-letter settings to find out when delivery attempts stop.

## Where the name comes from
The phrase states the delivery count literally: "at least once" (one or more times), contrasting with "at most once" (zero or one time) and "exactly once".
Its exact first coiner is not documented in the sources above.

## When prompting AI
Ask for an operation that is safe to repeat and specify when to acknowledge.
For an external effect, state how its provider handles idempotency.
