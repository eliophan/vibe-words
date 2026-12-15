---
term: Prototype pollution
slug: prototype-pollution
aliases: [__proto__ pollution]
fields: [security, frontend-ui, backend-database]
topics: [javascript, input-handling]
level: advanced
short_definition: A JavaScript flaw where an attacker adds properties to Object.prototype, so every object in the app suddenly has values it should not.
example_prompt: "Our deepMerge(target, source) helper copies user JSON into config objects. Make it safe against prototype pollution: skip the keys __proto__, constructor and prototype, or use Object.create(null) or a Map. Add a test with JSON.parse('{\"__proto__\": {\"isAdmin\": true}}') showing ({}).isAdmin stays undefined."
vague_phrases:
  - merge user json into an object
  - a new property appears on every object
  - deep merge or deep clone of request data
ai_mistake: An AI writes a recursive merge or `set(obj, path, value)` helper that follows `__proto__`, so one request can change defaults for every object in the process.
related: [never-trust-client-input, validate-at-the-boundary, mass-assignment, xss]
confused_with: []
english_example: "A deep merge of the query string caused prototype pollution and made every user look like an admin."
sources:
  - title: "MDN Web Docs: JavaScript prototype pollution"
    url: "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/Prototype_pollution"
    supports: "attacker can add or modify properties on an object's prototype so malicious values unexpectedly appear on objects; can cause logic errors or XSS; explains the prototype chain up to Object.prototype"
status: reviewed
updated: 2026-12-16
---

## Explanation
In a school, every student inherits the rules in the school handbook. If someone secretly adds a line to the handbook, every student now follows it.
In JavaScript, objects look up missing properties on their prototype, and most objects share the same one, `Object.prototype`. Pollution is adding something to that shared place.

## Why it exists
JavaScript lets a property path such as `__proto__` reach the prototype. Code that copies keys from user data into an object, without skipping those names, can write to the shared prototype.
MDN says the result is malicious values appearing on objects across the application, which can lead to logic errors or further attacks like XSS. Merge, clone and "set by path" helpers are where it usually happens.

## Where the name comes from
The "prototype" is the object that other objects inherit from. "Pollution" means contaminating that shared source so everything downstream is affected. The MDN page uses the term but does not say who coined it.

## When prompting AI
Mention it whenever you ask for deep merge, clone or "set by path" code on user data. Ask the AI to block `__proto__`, `constructor` and `prototype`, or to use `Map` or objects with no prototype.
Prefer a well-maintained library with a fix over a hand-written merge.
