---
term: exponential backoff
slug: exponential-backoff
aliases: []
fields: [backend-database]
topics: [retries]
level: intermediate
short_definition: A retry rule that multiplies the delay or its upper limit by a fixed factor after each failure, until any set cap is reached.
example_prompt: "Wrap the call to the inventory API in retries with exponential backoff: start at 200 ms, double each time, add random jitter, stop after 5 attempts."
vague_phrases:
  - try again if it fails
  - keep retrying until it works
  - add some retries
ai_mistake: An AI asked to "retry on failure" often retries immediately in a tight loop, which hammers a service that is already overloaded.
related: [idempotent]
english_example: "Our client uses exponential backoff with jitter, so a short outage does not turn into a flood of retries."
sources:
  - title: "Wikipedia: Exponential backoff"
    url: "https://en.wikipedia.org/wiki/Exponential_backoff"
    supports: "definition, multiplicative delay and randomized Ethernet backoff"
  - title: "Amazon Builders' Library: Timeouts, retries, and backoff with jitter"
    url: "https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/"
    supports: "why retries need backoff and jitter in production systems"
status: reviewed
updated: 2026-12-15
---

## Explanation
When something fails, wait a little and try again. If it fails again, wait longer.
The waits grow fast: 1 second, 2, 4, 8.
It is like calling a busy friend: you do not redial every second, you give them more time after each missed call.
"Jitter" picks a random delay around or within the backoff interval so clients spread out their retries.

## Why it exists
Failures often come from overload.
If every client retries right away, the overloaded service gets even more traffic and cannot recover.
Clients that failed together also retry together, so they collide again.
Growing, randomized waits spread the retries out and give the service room to come back.

## Where the name comes from
"Back off" is everyday English for stepping back or easing pressure.
"Exponential" describes the waits, which multiply by a fixed factor each time.
Ethernet uses binary exponential backoff after collisions, doubling the range from which it picks a random wait until it reaches a limit.

## When prompting AI
Say "exponential backoff with jitter" and give numbers: first delay, factor, cap, and maximum attempts.
Name the errors worth retrying. Skip an unchanged request that the server rejected because the input is invalid.
Pair it with "idempotent" when the call changes data, or retries can repeat the change.
