---
term: IDOR
slug: idor
aliases: [insecure direct object reference]
fields: [security, backend-database]
topics: [access-control, api-security]
level: intermediate
short_definition: A flaw where changing an ID in a URL or request reaches another user's data, because the server never checks who owns it.
example_prompt: "Fix the IDOR on this route. In GET /api/invoices/:id, load the invoice and return 404 unless invoice.userId equals the logged-in user's id. Add a test where user A requests user B's invoice id and gets 404."
vague_phrases:
  - users can see other people's data by changing the number in the URL
  - make sure people only open their own stuff
  - check that the id belongs to the user
ai_mistake: An AI writes `findById(req.params.id)` after checking only that the user is logged in, so any logged-in user can read any record by guessing or counting IDs.
related: [authorization, authentication, never-trust-client-input]
confused_with:
  - slug: broken-access-control
    difference: IDOR is one specific way access control fails, through an object ID; broken access control is the whole family of failures.
english_example: "The report page had an IDOR: changing ?orderId=1001 to 1002 showed a stranger's order."
sources:
  - title: "MDN Web Docs: Insecure Direct Object Reference (IDOR)"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/IDOR"
    supports: "definition: insufficient access control plus insecure exposure of object identifiers such as database keys or file paths; the server must check that this user may access the specific resource, not only that the user is authenticated"
  - title: "OWASP Cheat Sheet Series: Insecure Direct Object Reference Prevention"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Insecure_Direct_Object_Reference_Prevention_Cheat_Sheet.html"
    supports: "IDOR arises when attackers access or modify objects by manipulating identifiers in URLs or parameters; it occurs due to missing access control checks; three ingredients start with an object and a reference to it"
status: reviewed
updated: 2026-12-16
---

## Explanation
Your hotel key card opens your room. Now imagine the lock only checks that the card is a real hotel card, not that it is for room 412. Anyone could try room 413.
An IDOR works the same way. A URL such as `/invoices/1001` carries an ID. The server confirms you are logged in, then hands over invoice 1001 without asking whether it is yours.

## Why it exists
The server does two different jobs: knowing who you are, and deciding what you may touch. Many apps do the first job and forget the second one for each object.
MDN says the flaw is insufficient access control combined with exposed identifiers such as database keys or file paths. Hiding or scrambling the ID does not fix it, because the missing piece is the ownership check on the server.
A framework can load a record by ID in one line. That line has no idea who is asking, so the check has to be added on purpose.

## Where the name comes from
The words describe the flaw: a direct reference to an object (an ID that points straight at a record) is insecure because nothing guards it. The MDN and OWASP pages use the full name and the short form. They do not say who first used the name or when, so the history is not documented here.

## Example
```ts
// Wrong: any logged-in user can read any invoice.
const invoice = await db.invoice.findUnique({ where: { id } });

// Right: the owner is part of the query.
const invoice = await db.invoice.findFirst({ where: { id, userId: session.userId } });
if (!invoice) return res.status(404).end();
```

## When prompting AI
Name every route that takes an ID and say who is allowed to see the record. Ask for the ownership check inside the query, not after it.
Ask for a test where user A requests user B's ID and must be refused. Also say what to return: 404 or 403, one choice for the whole API.
