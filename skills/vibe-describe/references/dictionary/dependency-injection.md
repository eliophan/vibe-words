---
term: dependency injection
slug: dependency-injection
aliases: [DI]
fields: [vibe-coding, backend-database, testing-debugging]
topics: [software-design, testability]
level: intermediate
short_definition: Passing the things an object needs into it from outside, instead of letting it create or look them up itself.
example_prompt: "Use dependency injection: change OrderService so it receives a PaymentGateway through its constructor instead of calling new StripeGateway(), then write a unit test with a fake gateway."
vague_phrases:
  - pass the database in instead of creating it inside
  - I can't test it because it connects to the real API
  - don't hardcode the client
ai_mistake: Asked to make code testable, an AI often adds a global mock patch instead of changing the constructor, so the class still creates its own dependency.
related: [inversion-of-control, dependency-inversion, coupling]
confused_with:
  - slug: inversion-of-control
    difference: Inversion of control is the broader idea of handing a decision to outside code. Dependency injection hands over the choice of what a component uses.
  - slug: dependency-inversion
    difference: Dependency injection is a technique for supplying objects; the dependency inversion principle is a design rule about depending on abstractions.
english_example: "We use constructor injection so the tests can pass in a fake mailer."
sources:
  - title: "Martin Fowler: Inversion of Control Containers and the Dependency Injection pattern (2004)"
    url: "https://martinfowler.com/articles/injection.html"
    supports: "introduces the name Dependency Injection as a more specific name for the pattern, 23 January 2004"
  - title: "Wikipedia: Dependency injection"
    url: "https://en.wikipedia.org/wiki/Dependency_injection"
    supports: "definition; separates how objects are built from how they are used"
status: reviewed
updated: 2026-12-15
---

## Explanation
A class that needs a database does not build the database connection itself. Someone else builds it and hands it in, usually through the constructor.
Think of a coffee machine: you plug it into a wall socket instead of building a power station inside it. A test generator can power the machine if it provides a compatible socket and voltage.

## Why it exists
A class that constructs a specific client internally makes it hard for a test to substitute a fake. The test may end up calling a real service.
The root problem is that *creating* a thing and *using* a thing are mixed in one place, so the user cannot be separated from the specific thing it uses.
Injection moves the creation outside. The class only says what it needs, and the caller chooses the real or the fake one.

## Where the name comes from
Martin Fowler wrote on 23 January 2004 that Java "lightweight containers" shared a pattern for wiring components, usually called "Inversion of Control".
He proposed the more specific name "Dependency Injection" for it, in his article "Inversion of Control Containers and the Dependency Injection pattern".
Here, "injection" means supplying the dependency from outside. The cited sources do not trace that wording further.

## Example
```ts
class OrderService {
  constructor(private gateway: PaymentGateway) {}
}
new OrderService(new FakeGateway()); // in a test
```

## When prompting AI
Say "inject X through the constructor" and name the interface, not the concrete class.
Ask for a fake in the test so no real network call happens.
