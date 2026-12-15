---
term: dead letter queue
slug: dead-letter-queue
aliases: [DLQ, dead-letter queue]
fields: [backend-database, deploy-ops, vibe-coding]
topics: [queues, reliability, distributed-systems]
level: intermediate
short_definition: A separate queue for messages that could not be delivered or processed, where they can be inspected and sometimes replayed.
example_prompt: "Configure a dead letter queue for the order-fulfillment worker: after 5 failed attempts with exponential backoff, move the job to the DLQ and alert Slack with the job ID and last error."
vague_phrases:
  - a holding queue for background jobs that keep failing
  - move broken messages aside so they don't block the queue
  - save failed webhook jobs to inspect and replay later
ai_mistake: Without being asked for a dead letter queue, an AI either retries a broken job forever (blocking workers) or drops it after the last retry, permanently losing the customer event.
related: [at-least-once-delivery, exponential-backoff, idempotent, error-handling]
english_example: "A malformed webhook payload failed five times and landed in the dead letter queue, where we fixed the parser and replayed it."
sources:
  - title: "Wikipedia: Dead letter queue"
    url: "https://en.wikipedia.org/wiki/Dead_letter_queue"
    supports: "definition of dead letter queue as a separate store for undeliverable or repeatedly failing messages so they can be analyzed"
  - title: "AWS Documentation: Using dead-letter queues in Amazon SQS"
    url: "https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-dead-letter-queues.html"
    supports: "isolating unconsumed messages in a DLQ to debug failures and prevent blocking the source queue"
  - title: "Wiktionary: dead letter"
    url: "https://en.wiktionary.org/wiki/dead_letter"
    supports: "Postal meaning of dead letter."
status: reviewed
updated: 2026-12-15
---

## Explanation
A dead letter queue holds messages that could not reach or be processed by the normal consumer. A system might move a message there after repeated failures or when it rejects a message. Engineers can inspect it and decide whether to replay it.
Think of a post office's "undeliverable mail" bin: letters with unreadable addresses are set aside so the postal workers can keep delivering everyone else's mail.

## Why it exists
A single "poison pill" message—such as malformed JSON that crashes your worker every time—can trap a queue in an endless retry loop, wasting CPU and delaying thousands of healthy jobs behind it.
Simply deleting the message after three retries avoids blocking, yet silently loses real orders or webhooks.
A dead letter queue sets aside the failed message for inspection and possible replay. Record the error separately if the broker does not keep it with the message.

## Where the name comes from
Undeliverable postal mail is called a dead letter. In messaging, a dead letter queue holds messages that could not complete their normal route. The sources do not document who first used the phrase in software messaging.

## When prompting AI
Ask for a "dead letter queue" whenever setting up background jobs (BullMQ, SQS, RabbitMQ, Kafka) and specify three things: maximum retry count before moving to the DLQ, how you want to be alerted when a message lands there, and a way to replay DLQ messages safely after fixing the bug.
