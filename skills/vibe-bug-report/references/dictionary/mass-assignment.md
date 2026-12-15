---
term: Mass assignment
slug: mass-assignment
aliases: [autobinding, object injection]
fields: [security, backend-database]
topics: [api-security, input-handling]
level: intermediate
short_definition: A flaw where a framework copies every request field into an object, so users can set fields like role or isAdmin that they should not.
example_prompt: "Prevent mass assignment. In PATCH /api/profile, accept only name and avatarUrl using a DTO or a zod schema with those two fields. Reject or ignore anything else, so a request that includes role or isAdmin cannot change them. Add a test that sends role: 'admin' and checks it is not saved."
vague_phrases:
  - users can change fields I did not put in the form
  - someone can make themselves admin by editing the request
  - only let the form update certain fields
ai_mistake: "An AI writes `User.update(req.body)` or `Object.assign(user, req.body)`, so a user can add `isAdmin: true` to the request and save it."
related: [validate-at-the-boundary, never-trust-client-input, dto, allowlist]
confused_with: []
english_example: "The profile endpoint had a mass assignment bug: sending role=admin in the JSON body promoted the user."
sources:
  - title: "OWASP Cheat Sheet Series: Mass Assignment"
    url: "https://cheatsheetseries.owasp.org/cheatsheets/Mass_Assignment_Cheat_Sheet.html"
    supports: "definition: frameworks automatically bind request parameters into objects, so attackers can create or overwrite fields the developer never intended; alternative names Mass Assignment, Autobinding, Object injection; prefer DTOs and explicit allowlists over blocklists; DTOs and allowlists do not replace authorization"
status: reviewed
updated: 2026-12-16
---

## Explanation
A paper form has three boxes for you to fill in. Mass assignment is when the office clerk copies everything you wrote on the page, including a fourth line you added yourself that says "Status: manager".
The framework takes the whole request body and stores it into the object. It does not ask which fields you meant to allow.

## Why it exists
Frameworks bind request data to objects to save typing. That is useful for the fields you planned, and equally useful for the fields you did not plan.
The OWASP cheat sheet explains the result: attackers can create or overwrite fields the developer never intended. A blocklist of "dangerous" fields fails the day someone adds a new sensitive field and forgets to list it.

## Where the name comes from
"Mass" refers to assigning many fields at once from one request. The cheat sheet says different frameworks use other names: Mass Assignment in Ruby on Rails and NodeJS, Autobinding in Spring MVC and ASP.NET MVC, and Object injection in PHP.

## Example
```ts
// Wrong: the user controls every field.
await db.user.update({ where: { id }, data: req.body });

// Right: pick the allowed fields.
const { name, avatarUrl } = ProfileInput.parse(req.body);
await db.user.update({ where: { id }, data: { name, avatarUrl } });
```

## When prompting AI
List the exact fields each endpoint may write. Ask for a schema or DTO that contains only those fields, and a test that sends an extra field like `role` and shows it is ignored or rejected.
Remember it does not replace the ownership and role check; ask for both.
