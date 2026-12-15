---
term: domain-driven design
slug: domain-driven-design
aliases: [DDD]
fields: [backend-database, vibe-coding]
topics: [architecture-patterns, domain-modeling]
level: advanced
short_definition: An approach to software that models the code on the real business domain, using the same words as the domain experts.
example_prompt: "Model the shipping domain with DDD: define a bounded context for Shipping, use the terms the logistics team uses (consignment, carrier, manifest) for classes, and keep pricing out of it."
vague_phrases:
  - make the code match how the business talks
  - the code names don't match what support says
  - split by business area
ai_mistake: An AI often names things generically (Manager, Data, Item) and uses one shared model for the whole system, hiding the business language and mixing areas.
related: [repository-pattern, cqrs, microservices, make-illegal-states-unrepresentable]
english_example: "In DDD, 'order' in sales and 'order' in shipping can be different models in different bounded contexts."
sources:
  - title: "Martin Fowler: Domain Driven Design"
    url: "https://martinfowler.com/bliki/DomainDrivenDesign.html"
    supports: "definition; name comes from a 2003 book by Eric Evans; ubiquitous language"
  - title: "Wikipedia: Domain-driven design"
    url: "https://en.wikipedia.org/wiki/Domain-driven_design"
    supports: "software design approach that models software to match a domain; term coined by Eric Evans in 2003; divides a system into bounded contexts"
status: reviewed
updated: 2026-12-15
---

## Explanation
Start from the work people do and the rules they follow. A library system can use familiar ideas such as loans, reservations, and overdue books, so librarians and developers can discuss the same model.

## Why it exists
In complex businesses, developers and domain experts use different words, and rules get lost in translation. The code then drifts away from how the business works, and every new rule is hard to place.
The root problem is a gap between the business model and the code model. DDD closes it with a shared "ubiquitous language" and with boundaries (bounded contexts) where each word has one meaning.

## Where the name comes from
Fowler says the name comes from a 2003 book by Eric Evans, and Wikipedia says Evans coined the term in that book (*Domain-Driven Design*).
"Domain" means the area the software serves, such as shipping, banking, or running a library. "Driven" means that work and its rules guide the design.

## When prompting AI
Give the AI the business vocabulary and the context boundary, and tell it to use those exact words in names.
Ask it to flag any term that means different things in different areas.
