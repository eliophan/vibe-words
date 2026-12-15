---
term: idempotent
slug: idempotent
aliases: [idempotency, idempotence]
fields: [backend-database, vibe-coding]
topics: [retries]
level: intermediate
short_definition: Describes an operation that has the same intended effect whether you perform it once or repeat it with the same input.
example_prompt: "Make POST /payments idempotent. Scope each Idempotency-Key to the customer. Reject a reused key if the payment details differ. Verify that concurrent requests and a retry after a crash create one charge and return the same completed result."
vague_phrases:
  - make sure the payment doesn't happen twice
  - don't double charge if they click again
  - handle duplicate requests
ai_mistake: Asked only to "handle retries", an AI often adds a retry loop that sends the charge again, which creates duplicate payments.
related: [exponential-backoff, race-condition]
english_example: "The webhook handler must be idempotent because the provider may deliver the same event twice."
ipa: { value: "/ˌaɪdəmˈpoʊtənt/", verified: false }
sources:
  - title: "Wikipedia: Idempotence"
    url: "https://en.wikipedia.org/wiki/Idempotence"
    supports: "definition; coined by Benjamin Peirce in 1870 from idem + potence"
  - title: "MDN Web Docs: Idempotent"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/Idempotent"
    supports: "meaning for HTTP methods"
  - title: "Stripe API reference: Idempotent requests"
    url: "https://docs.stripe.com/api/idempotent_requests"
    supports: "the Idempotency-Key pattern for payments"
status: reviewed
updated: 2026-12-15
---

## Explanation
Doing it twice has the same effect as doing it once.
Pressing an elevator button five times still calls one elevator.
Setting a light switch to "off" is idempotent. Flipping the switch is not.

## Why it exists
A request can succeed even when its reply gets lost.
The client then has to decide whether to retry without knowing what happened.
A repeated request can create a second charge or order.
An idempotent operation lets the client repeat the same request without repeating the intended effect.

## Where the name comes from
In 1870, mathematician Benjamin Peirce introduced the term for algebraic elements that stay the same when raised to a positive integer power.
The word combines Latin *idem* ("the same") and *potence* ("power").
In HTTP, the same idea applies to the intended effect of repeated identical requests.

## Example
Two copies of the same payment request reach the server. Both use the same provider idempotency key for that payment.
If one is still running, the second waits or gets a retryable response.
If the server loses the provider's reply, it retries with the same provider key while that key is valid.
Once the result is known, the server saves it and replays it for matching requests.

## When prompting AI
Say "idempotent" and name what identifies a repeat (a key, an event id, an order id).
Without the word, an AI tends to write code that works on the first call and breaks when a client or queue retries.
