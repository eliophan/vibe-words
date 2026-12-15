---
term: never trust client input
slug: never-trust-client-input
aliases: []
fields: [security, backend-database, frontend-ui]
topics: [input-handling, trust-boundary]
level: beginner
short_definition: Treat data from the user's browser or app as potentially forged, and enforce the rules on the server.
example_prompt: "Never trust client input in the checkout API: ignore the price field sent by the browser, load the price from the products table by product id, and require quantity to be an integer from 1 to 10."
vague_phrases:
  - the form already checks that
  - hide the button so users can't do it
  - the frontend sends the right value
ai_mistake: An AI often trusts values the browser sends, such as a price, a user id or an "isAdmin" flag, because the example frontend always sends the right value.
related: [validate-at-the-boundary, least-privilege]
english_example: "The discount code was only checked in the JavaScript, so we had to apply the rule: never trust client input."
sources:
  - title: "OWASP Cheat Sheet: Input Validation"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html"
    supports: "client-side validation is bypassable and useful for immediate feedback, and the server must validate independently"
status: reviewed
updated: 2026-12-15
---

## Explanation
The "client" is the browser or mobile app that talks to your server. You wrote the client code, but you do not control the machine it runs on.
Anyone can change the code, send their own requests, or edit values before they leave the device.
So whatever arrives at the server may be different from what your app would have sent. Treat it like a letter from a stranger: read it, but check the facts yourself.

## Why it exists
It is natural to think "my form only allows numbers, so I will always receive numbers". That is true only for people who use the form.
The server cannot see which program sent a request. A script can send a request without using your form. Hidden buttons and browser checks can help people use the app. Enforce the rules on the server for every request.

## Where the name comes from
This is a rule of thumb, not a term with a known inventor. It joins three plain words: "trust" (rely on), "client" (the side that makes requests) and "input" (data that comes in).
No source I opened documents who first stated it, so its history is not documented.

## When prompting AI
Say which values the server must not accept from the client (prices, roles, user ids, file paths) and where the true value should come from (the database, the session).
Ask for server-side checks for every rule the form shows. Do not accept "the frontend already validates it" as a reason to skip them.
