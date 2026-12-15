---
term: code smell
slug: code-smell
aliases: [smell, smelly code]
fields: [dev-slang, vibe-coding, backend-database, frontend-ui]
topics: [code-quality, maintainability, code-review]
level: beginner
short_definition: A surface pattern in source code that is not a bug itself but hints at a deeper design problem.
example_prompt: "Scan src/payments/ for code smells such as duplicated logic, 100+ line functions, or deep nesting. List the top 3 smells and the underlying design problem each one points to."
vague_phrases:
  - code that feels wrong
  - warning sign of bad design
  - works now but looks messy
ai_mistake: Asked to find "problems" in working code, an AI either reports zero issues because tests pass, or rewrites everything blindly without explaining which design weakness it is fixing.
related: [spaghetti-code, boilerplate, cargo-cult-programming]
english_example: "Passing seven boolean flags into one function is a code smell—it probably wants to be split into separate functions."
sources:
  - title: "Martin Fowler: CodeSmell"
    url: "https://martinfowler.com/bliki/CodeSmell.html"
    supports: "definition as a quick-to-spot surface indication of a deeper problem; coined by Kent Beck while helping with Fowler's Refactoring book"
  - title: "Wikipedia: Code smell"
    url: "https://en.wikipedia.org/wiki/Code_smell"
    supports: "popularized by Kent Beck on WardsWiki in the late 1990s and in Martin Fowler's 1999 book Refactoring"
status: reviewed
updated: 2026-12-15
---

## Explanation
A code smell is an easy-to-spot sign in code—like a 200-line function, copy-pasted blocks, or a function taking eight arguments—that suggests something deeper in the design might be wrong.
Think of smelling smoke in a kitchen: the smell itself is not the fire, and maybe it is just burnt toast, but it tells you to look closer right away.
A smell does not prove a bug exists; it is a clue to investigate.

## Why it exists
Structural decay happens slowly while all tests still pass, so teams often miss design problems until adding a simple feature takes weeks.
Without quick warning signs, developers only notice bad architecture when it is already expensive to fix.
Naming code smells gives teams a shared checklist for spotting weak spots early, during normal coding and code review.

## Where the name comes from
Martin Fowler writes that Kent Beck coined the term 'code smell' while helping him with his book *Refactoring* (1999). Wikipedia adds that Beck popularized it on Ward Cunningham's WikiWikiWeb in the late 1990s. A smell is something you notice quickly, before you know its cause, and it is not always a real problem.

## Example
A `UserService` class that imports database drivers, sends emails, formats HTML, and signs JWTs has a "too many responsibilities" code smell, even if every method currently passes its tests.

## When prompting AI
Ask the AI to "list the code smells in src/checkout.ts before editing anything" so you can choose which deeper design problems are worth fixing now.
Tell it to distinguish genuine structural smells from harmless style nits.
