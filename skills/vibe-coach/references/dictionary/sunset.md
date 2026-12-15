---
term: sunset
slug: sunset
aliases: [sunsetting]
fields: [dev-slang, deploy-ops, backend-database]
topics: [releasing, product, api-design]
level: beginner
short_definition: Permanently shut down and retire a product, service, or API on a planned end date.
example_prompt: "Write a 3-step sunset plan for the v1 webhook API in src/webhooks/v1.ts: add an RFC 8594 Sunset header for 2027-06-01, track remaining callers, and list the final removal steps."
vague_phrases:
  - permanently shut down an old service
  - retire an old API on a set date
  - turn off a legacy product
ai_mistake: Asked to "turn off" a legacy endpoint, an AI deletes the route right away without suggesting a sunset timeline, response headers, or monitoring for remaining traffic.
related: [brownfield, ship-it]
confused_with:
  - slug: deprecate
    difference: To sunset means to shut down and end a product or API permanently; to deprecate means to mark it discouraged while it still keeps working.
english_example: "We are sunsetting the v1 mobile API on June 1, after which all requests will return 410 Gone."
sources:
  - title: "IETF RFC 8594: The Sunset HTTP Header Field"
    url: "https://datatracker.ietf.org/doc/html/rfc8594"
    supports: "Sunset HTTP response header indicating a URI is likely to become unresponsive at a future date"
  - title: "IETF RFC 9745: The Deprecation HTTP Response Header Field"
    url: "https://www.rfc-editor.org/rfc/rfc9745.html"
    supports: "Deprecation header value is a date"
  - title: "Wikipedia: Sunset provision"
    url: "https://en.wikipedia.org/wiki/Sunset_provision"
    supports: "legal origin of sunset clauses setting a fixed expiration date for a law or policy"
  - title: "Wiktionary: sunset"
    url: "https://en.wiktionary.org/wiki/sunset"
    supports: "etymology from Middle English sun + set and figurative sense of a final period or set termination date"
status: reviewed
updated: 2026-12-15
---

## Explanation
To sunset a feature, API, or product means to wind it down and permanently turn it off on an announced date.
Think of a store posting "Closing permanently on Friday, October 31": once the sun goes down on that date, the doors lock for good.
Teams usually deprecate a feature first, give users time to move, and then sunset it.

## Why it exists
Every old API version or forgotten product still costs money, engineering time, and security maintenance to keep alive.
Without a firm retirement date, old systems linger forever because nobody wants to be the one to pull the plug.
Announcing a sunset date creates a clear deadline for users to migrate and lets teams finally delete old code and infrastructure.

## Where the name comes from
"Sunset" comes from Middle English *sun* + *set*, literally the end of the day when the sun drops below the horizon.
In law and public policy, a "sunset provision" (or sunset clause) sets a built-in expiration date after which a law stops applying.
Software teams use the same image for retiring products and APIs. IETF RFC 8594 (May 2019, Informational) defines an HTTP `Sunset` response header that announces when a URI is likely to stop responding.

## Example
```http
HTTP/1.1 200 OK
Deprecation: @1796083200
Sunset: Tue, 01 Jun 2027 00:00:00 GMT
Link: <https://api.example.com/docs/v2-migration>; rel="sunset"
```

## When prompting AI
Use "sunset" along with a concrete date when planning a shutdown: "prepare to sunset GET /v1/orders on 2027-06-01 by adding the Sunset header, logging active clients, and drafting a migration checklist."
That reminds the AI to build a safe wind-down instead of abruptly deleting code.
