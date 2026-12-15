---
term: make illegal states unrepresentable
slug: make-illegal-states-unrepresentable
aliases: [illegal states unrepresentable, make invalid states unrepresentable]
fields: [vibe-coding, backend-database, frontend-ui]
topics: [type-design, correctness]
level: advanced
short_definition: Design types so that they can express only combinations of values that the application considers valid.
example_prompt: "Model ConnectionInfo as a discriminated union to make illegal states unrepresentable. Require sessionId and lastPing in the connected branch and reject defined values for either field in the disconnected branch. Show that assigning a variable containing a disconnected state and a sessionId fails type checking. Validate incoming JSON before constructing the typed value."
vague_phrases:
  - this field should only exist when status is X
  - too many if checks for impossible cases
  - how can I stop invalid data by design
ai_mistake: An AI typically models data as one object with many optional fields and adds if-checks, so impossible combinations still compile and may only fail at run time.
related: [immutability, domain-driven-design, abstraction]
english_example: "A discriminated union makes illegal states unrepresentable: a 'paid' order must have a payment id."
sources:
  - title: "Yaron Minsky: Effective ML Revisited (Jane Street blog)"
    url: "https://blog.janestreet.com/effective-ml-revisited/"
    supports: "uses the phrase 'Make illegal states unrepresentable' with a before-and-after connection_state example"
status: reviewed
updated: 2026-12-15
---

## Explanation
A type can give connected and disconnected values different sets of fields. It is like a plug shaped to fit only the correct socket. Validate data from outside the program before turning it into one of those typed values.

## Why it exists
When a type allows invalid combinations, code that relies on those fields has to check them before use. A missed check can become a bug.
In Minsky's example, a connection has optional fields (a session id, a ping time) that make sense only in some states, but the type allows them in all states.
The root problem is that the type says more is possible than the business allows. Tighter types let the compiler catch invalid combinations in typed code. External input still needs validation.

## Where the name comes from
The phrase is a direct instruction: *make* wrong *states* (combinations of values) *unrepresentable* (impossible to express in the type).
Yaron Minsky uses this exact heading in his Jane Street blog post "Effective ML Revisited", based on a talk about OCaml. The page does not say whether he coined it or took it from elsewhere, so its first use is not documented here.

## Example
```ts
type Connection =
  | { state: "disconnected"; sessionId?: never; lastPing?: never }
  | { state: "connected"; sessionId: string; lastPing: Date };
```
Checked with `tsc --strict`: `{ state: "disconnected", sessionId: "x" }` is rejected, both as a literal and through a variable.

## When prompting AI
Describe which fields belong to which state and ask for a union type, not optional fields plus checks.
Ask the AI to show an example the compiler should now reject, and to validate outside data before building the typed value.
