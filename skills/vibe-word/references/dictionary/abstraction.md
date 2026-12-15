---
term: abstraction
slug: abstraction
sense: software design
aliases: []
fields: [vibe-coding, backend-database, frontend-ui]
topics: [software-design, modularity]
level: intermediate
short_definition: A simpler view of something that keeps the details needed for a task and leaves out the rest.
example_prompt: "Create a PaymentGateway abstraction for charging and refunding payments. Give it charge() and refund() methods, and keep every Stripe SDK import inside the Stripe implementation."
vague_phrases:
  - hide the messy parts
  - I just want to call one function
  - don't make me know how it works inside
ai_mistake: An AI often creates abstractions too early (a base class for a single case) or leaves the details leaking through, such as passing Stripe-specific fields through a generic interface.
related: [encapsulation, coupling, yagni, dependency-inversion]
english_example: "The repository is an abstraction over the database, so the service never sees SQL."
sources:
  - title: "Wikipedia: Abstraction (computer science)"
    url: "https://en.wikipedia.org/wiki/Abstraction_(computer_science)"
    supports: "definition; Guttag quote 'preserving information that is relevant in a given context, and forgetting information that is irrelevant'; layers isolate implementation details"
status: reviewed
updated: 2026-12-15
---

## Explanation
An abstraction gives you a simple handle for something complex.
A car's steering wheel is an abstraction: you turn it and the car turns, without knowing about gears and hydraulics.
In code, a function name, a class or an interface does the same.

## Why it exists
Real systems are too big for anyone to understand all at once.
Without a way to ignore details, every programmer would need to know everything, and every small change would risk breaking something far away.
The root problem is limited human attention. Abstraction keeps relevant information and forgets the rest, as the computer scientist John Guttag puts it, so each layer can be understood and changed on its own.

## Where the name comes from
The word means *taking away* detail to leave the essence. The sources I opened do not document a coiner or date for the computing sense, so I only describe it by its plain meaning.
Wikipedia quotes Guttag: "The essence of abstraction is preserving information that is relevant in a given context, and forgetting information that is irrelevant in that context."

## When prompting AI
Say what to hide and from whom ("the rest of the app must not import the Stripe SDK").
Also say how many cases exist today. With only one, ask for a plain function and add the interface later (see YAGNI).
