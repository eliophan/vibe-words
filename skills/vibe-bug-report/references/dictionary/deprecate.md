---
term: deprecate
slug: deprecate
aliases: [deprecated, deprecation]
fields: [dev-slang, backend-database, deploy-ops]
topics: [api-design, releasing]
level: beginner
short_definition: Mark a feature, function, or API as discouraged, usually in favor of a better option, while it still works for now.
example_prompt: "Deprecate the legacy GET /v1/users endpoint in src/routes/users.ts: keep it working, add a Deprecation HTTP response header, log a warning with the caller ID, and point callers to GET /v2/users."
vague_phrases:
  - mark an old feature as outdated
  - warn users to stop using this function
  - phase out an old API gently
ai_mistake: Asked to replace an old function or endpoint, an AI often deletes it immediately instead of deprecating it with a warning and a migration path, breaking existing callers.
related: [brownfield, footgun]
confused_with:
  - slug: sunset
    difference: To deprecate means to warn users not to use a feature while it still works; to sunset means to shut it down and remove it permanently.
english_example: "We deprecated `createUserOld()` in v2.4 so teams have six months to migrate before v3.0 removes it."
sources:
  - title: "Wikipedia: Deprecation"
    url: "https://en.wikipedia.org/wiki/Deprecation"
    supports: "definition as discouraging use of a feature or code in favor of a better option without requiring immediate removal"
  - title: "Wiktionary: deprecate"
    url: "https://en.wiktionary.org/wiki/deprecate"
    supports: "etymology from Latin deprecatus ('to pray against', from de- 'off' + precor 'to pray'), meaning to express disapproval of"
status: reviewed
updated: 2026-12-15
---

## Explanation
To deprecate an API, library method, or config option means to officially warn developers: this still works today, but do not use it in new code, and plan to move to the replacement because it may be removed later.
Think of a highway sign saying "Exit 12 closes next month—use Exit 14 instead": cars can still take Exit 12 today, but everyone has time to adjust.
Deprecation is a warning stage, not an immediate shutdown.

## Why it exists
Software needs to evolve, yet deleting an old endpoint or function overnight breaks every customer and script that depends on it.
On the other hand, keeping old mistakes hidden with no warning lets new callers keep adopting them forever.
Deprecation gives teams a safe bridge: stop new usage immediately while giving existing users time to migrate cleanly.

## Where the name comes from
"Deprecate" comes from Latin *deprecatus* (*de-* "off" + *precor* "to pray"), originally meaning "to pray against" an evil and later "to express disapproval of."
Software standards and libraries adopted it to mark features that are formally disapproved of in favor of a safer or cleaner replacement. (It is often mixed up with *depreciate*, which means losing monetary value.)

## Example
```ts
/** @deprecated Use `formatCurrency(amount, 'USD')` instead. Scheduled for removal in v3.0. */
export function formatDollars(amount: number): string {
  return formatCurrency(amount, 'USD');
}
```

## When prompting AI
Say "deprecate X in favor of Y without breaking existing callers" when evolving a shared library or API.
Specify how callers should be warned (such as a JSDoc `@deprecated` tag, a runtime warning, or a response header) and what replacement to name.
