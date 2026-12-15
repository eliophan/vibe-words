---
term: race condition
slug: race-condition
aliases: [race hazard]
fields: [backend-database, testing-debugging]
topics: [concurrency]
level: intermediate
short_definition: A situation where a system can behave unexpectedly because the result depends on the timing or order of events it does not control.
example_prompt: "Two requests can book the last seat. Find the race condition in reserveSeat(). Use a conditional database update and verify that only one request succeeds."
vague_phrases:
  - it sometimes saves the wrong value
  - it only breaks when two users do it at once
  - random bug I can't reproduce
ai_mistake: An AI may "fix" it by adding a sleep or a check-then-write, which only makes the timing window smaller and leaves the bug in place.
related: [idempotent, flaky-test]
confused_with:
  - slug: deadlock
    difference: "A race condition is about timing or event order. A deadlock is a cycle of waiting that prevents the tasks in it from making progress."
english_example: "The double-booking was a race condition between two checkout requests."
sources:
  - title: "Wikipedia: Race condition"
    url: "https://en.wikipedia.org/wiki/Race_condition"
    supports: "definition; term in use by 1954, e.g. David A. Huffman's thesis"
status: reviewed
updated: 2026-12-15
---

## Explanation
Two people each copy the same shared note, add a line, and save.
If they both copied the original, the last save erases the first person's change.
What matters is the order of the reads and writes.

## Why it exists
Modern software does many things at once: many users, many requests, many threads.
Reading a value and writing it back takes two steps, and another task can slip in between them.
Nothing in the code says "wait for the other one", so the outcome depends on timing the programmer does not control.
That is why these bugs appear rarely, vanish under a debugger, and come back in production.

## Where the name comes from
The name evokes signals racing through a circuit. The output can depend on the order in which they arrive.
The term appears in David A. Huffman's 1954 thesis on switching circuits.

## Example
Two requests both read that one seat is left. With separate reads and writes, both can report success.
Use one update that subtracts a seat only if the count is above zero. Accept a reservation only when that update changes one row.

```ts
const res = await db.query('UPDATE events SET seats_left = seats_left - 1 WHERE id = $1 AND seats_left > 0', [id]);
if (res.rowCount !== 1) throw new SoldOutError();
```

## When prompting AI
Say "race condition" and name the shared thing (a row, a file, a variable) and the two actors.
Ask for a fix that makes the check and update happen as one operation, or protects both with a lock.
