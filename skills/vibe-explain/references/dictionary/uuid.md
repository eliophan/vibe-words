---
term: "UUID"
slug: uuid
aliases: ["universally unique identifier", "GUID"]
fields: [backend-database, vibe-coding]
topics: [identifiers, databases, distributed-systems]
level: beginner
short_definition: "A 128-bit label formatted as five hyphenated hex groups that systems generate independently without colliding."
example_prompt: "Change the orders table primary key in prisma/schema.prisma to a UUID generated via crypto.randomUUID(), and validate the 36-character format on incoming route params."
vague_phrases:
  - "random 36-character ID with dashes like 123e4567-e89b-12d3"
  - "globally unique ID you can generate without asking a central database"
  - "non-sequential primary key instead of auto-increment 1, 2, 3"
ai_mistake: "An AI writes Math.random() string concatenation to fake a unique identifier instead of cryptographically random UUID generation."
related: [schema, rest-api, path-parameter]
sources:
  - title: "MDN Web Docs: UUID"
    url: "https://developer.mozilla.org/en-US/docs/Glossary/UUID"
    supports: "128-bit values canonically formatted as a 36-character string of five hyphen-separated hex groups; generated locally with vanishingly small collision probability (RFC 4122)."
  - title: "Wikipedia: Universally unique identifier"
    url: "https://en.wikipedia.org/wiki/Universally_unique_identifier"
    supports: "Uniqueness does not require a central registration authority; also called GUID in Microsoft software; originated in Apollo Computer NCS (1987) and OSF DCE (1996)."
updated: 2026-12-16
---

## Explanation
A UUID is a 128-bit identifier written in its canonical text form as 36 characters—32 hexadecimal digits split into five hyphenated groups, like `123e4567-e89b-12d3-a456-426614174000`. Think of printing unique serial numbers on blank shipping labels using a huge random number space rather than calling headquarters to ask for the next sequential ticket: two laptops or microservices can mint IDs independently with a negligible chance of ever picking the same one. Microsoft ecosystems commonly use the sibling name GUID (Globally Unique Identifier).

## Why it exists
Auto-incrementing integers (`1`, `2`, `3`) leak how many users or orders your app has in public URLs like `/invoices/104` and collide when multiple servers, offline clients, or merged databases generate IDs without talking to one central counter. A large distributed identifier lets every service assign safe keys locally right away.

## Where the name comes from
UUID is the acronym for Universally Unique Identifier. Apollo Computer first used UUIDs in its 1987 Network Computing System, the Open Software Foundation later specified them in DCE (1996), and Microsoft popularized the name GUID.

## When prompting AI
Ask for `crypto.randomUUID()` (standard UUID v4) or time-ordered UUID v7 when database index locality matters, never `Math.random()`. Always validate incoming UUID path parameters before querying so malformed IDs return `400` cleanly instead of database cast errors.
