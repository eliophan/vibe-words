---
term: test double
slug: test-double
aliases: []
fields: [testing-debugging, vibe-coding, backend-database, frontend-ui]
topics: [test-isolation, automated-testing]
level: intermediate
short_definition: A stand-in object that replaces a real dependency during a test, such as a stub, spy, fake, or mock.
example_prompt: "Test sendWelcomeEmail in src/auth.ts using a test double (a spy) for the email client: assert it is called once with the user's address, and do not replace the template renderer."
vague_phrases:
  - fake the payment API in the test
  - replace the database so the test does not call it
  - check whether this function was called
ai_mistake: Asked to "mock everything", an AI often replaces internal helpers along with external APIs, so the test only proves the mocks return what the test told them to return.
related: [unit-test, integration-test, fixture, assertion]
confused_with:
  - slug: mock-test
    difference: Test double is the umbrella term for any test stand-in, while a mock is specifically a double pre-programmed with call expectations.
  - slug: stub-test
    difference: Test double is the umbrella term for any test stand-in, while a stub is specifically a double that returns canned answers.
  - slug: spy-test
    difference: Test double is the umbrella term for any test stand-in, while a spy is specifically a double that records how it was called.
english_example: "Use a stub to return a fixed exchange rate, and a spy to check that the audit logger was called."
sources:
  - title: "Martin Fowler: Test Double"
    url: "https://martinfowler.com/bliki/TestDouble.html"
    supports: "Meszaros's term 'test double' (think stunt double) and definitions of dummy, fake, stub, spy, and mock"
  - title: "Wikipedia: Test double"
    url: "https://en.wikipedia.org/wiki/Test_double"
    supports: "definition of test doubles for isolating software under test from production dependencies"
status: reviewed
updated: 2026-12-15
---

## Explanation
A test double is any stand-in you put in place of a real dependency, like a payment gateway or clock, while running a test.
People use specific names for each kind: a **stub** returns fixed canned answers, a **spy** records how it was called, a **mock** enforces expected calls and fails if they do not match, and a **fake** is a working shortcut like an in-memory database.
It is like a stunt double in a movie who steps in for the lead actor during a risky scene.

## Why it exists
Real dependencies are slow, cost money, depend on the network, or change state you cannot easily reset.
If a unit test calls a real credit-card API, the test is slow, flaky, and might charge real money.
Replacing only the outer boundary with a test double lets you control inputs and errors on demand while still testing your real code.

## Where the name comes from
Gerard Meszaros came up with "test double" as a general term while writing a book on xUnit test patterns. Martin Fowler wrote about it in January 2006 to spread the vocabulary.
The phrase borrows directly from a film "stunt double": a stand-in that looks the same to the camera (your code) so the scene (your test) can run safely.

## Example
```ts
// Stub: returns a fixed rate. Spy: records calls to verify later.
const rateStub = { getRate: () => 1.25 };
const auditSpy = vi.fn();
convertCurrency(100, rateStub, auditSpy);
expect(auditSpy).toHaveBeenCalledWith(125);
```

## When prompting AI
Name the exact kind of double you want: a "stub" for fixed return values, a "spy" to inspect calls, or a "fake" for an in-memory store.
Tell the AI to replace only external boundaries (network, clock, disk) and never mock the module you are actually testing.
