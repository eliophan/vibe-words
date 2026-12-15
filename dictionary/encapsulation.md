---
term: encapsulation
slug: encapsulation
aliases: []
fields: [vibe-coding, backend-database]
topics: [object-oriented, software-design]
level: intermediate
short_definition: Grouping data with the operations that use it, often behind an interface that limits direct access.
example_prompt: "Apply encapsulation to BankAccount. Make balance private, accept only positive amounts in deposit() and withdraw(), and reject withdrawals above the available balance. Test that a rejected withdrawal leaves the balance unchanged."
vague_phrases:
  - other code changes my internal fields
  - make it private
  - only expose what's needed
ai_mistake: An AI often makes everything public or adds getters and setters for every field, so the internals still leak and no rule is enforced.
related: [abstraction, coupling, immutability, cohesion]
english_example: "Thanks to encapsulation, we changed the internal storage without touching any caller."
sources:
  - title: "Wikipedia: Encapsulation (computer programming)"
    url: "https://en.wikipedia.org/wiki/Encapsulation_(computer_programming)"
    supports: "definition: bundling data with the methods that operate on it; may also limit direct access to some of the data"
status: reviewed
updated: 2026-12-15
---

## Explanation
A bank account can group its balance with its deposit and withdrawal operations. An ATM lets you withdraw through a controlled operation while keeping the cash inside.

## Why it exists
If any code can change any field, any code can break the rules, and you cannot tell which one did.
The root problem is that the data and its rules are separate. Encapsulation puts the data and the only allowed ways to change it in one place, so the rules cannot be bypassed and the inside can change without breaking callers.

## Where the name comes from
The word comes from *capsule*: to enclose something in a capsule, a small closed container. The sources I opened describe the idea as bundling data with methods and limiting access, but they do not document who first applied the word to programming.

## When prompting AI
Say what must be private and what the public methods are, and add the rule they enforce ("balance cannot go below 0").
Ask the AI not to add setters for fields that have rules.
