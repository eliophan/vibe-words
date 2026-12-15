---
term: repository pattern
slug: repository-pattern
aliases: [repository]
fields: [backend-database, vibe-coding]
topics: [architecture-patterns, data-access]
level: intermediate
short_definition: A pattern that gives domain code a collection-like interface for finding and storing objects while hiding how storage works.
example_prompt: "Use the repository pattern: create a UserRepository with findById, findByEmail and save. Move all SQL out of UserService into it, and add an in-memory version for tests."
vague_phrases:
  - keep SQL out of the business logic
  - I want to swap the database
  - one place for data access
ai_mistake: An AI often scatters raw queries or ORM calls across handlers, or builds a "repository" that just mirrors table operations and leaks the ORM through its return types.
related: [dependency-inversion, abstraction, domain-driven-design, separation-of-concerns]
english_example: "The service calls orders.findByCustomer(id) and never sees which database sits behind it."
sources:
  - title: "Martin Fowler, Patterns of Enterprise Application Architecture: Repository"
    url: "https://martinfowler.com/eaaCatalog/repository.html"
    supports: "mediates between the domain and data mapping layers using a collection-like interface for accessing domain objects"
status: reviewed
updated: 2026-12-15
---

## Explanation
A repository acts like an in-memory list of your domain objects: add one, find one, remove one.
Behind it can be Postgres, a file, or a fake list. The caller does not care.
Like a librarian: you ask for a book by title, and you do not walk the shelves.

## Why it exists
If business code writes queries itself, it fills with storage details: table names, joins, driver errors. Tests need a real database, and changing storage means editing business rules.
The root problem is that two concerns, what the business wants and how data is stored, are mixed. The repository puts a boundary between them.

## Where the name comes from
A repository is a place where things are stored and can be fetched, like a warehouse or archive.
Fowler's catalog entry defines the pattern as something that mediates between the domain and data-mapping layers using a collection-like interface.
The page I opened does not say who first applied the word to software, so its history is not documented here.

## When prompting AI
Name the methods you want and say it must return domain objects, not ORM rows.
Ask for an in-memory implementation too, so tests do not touch a database.
