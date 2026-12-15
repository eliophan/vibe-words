---
term: "DTO"
slug: "dto"
aliases: ["data transfer object"]
fields: ["backend-database", "frontend-ui", "vibe-coding"]
topics: ["api-design", "data-transfer", "validation"]
level: "intermediate"
short_definition: "An object that groups the fields carried across a boundary, such as an API request or response."
example_prompt: "Add a CreateOrder DTO to orders.controller.ts. Require a product ID and positive quantity, and reject requests that fail validation."
vague_phrases: ["define exactly what JSON the endpoint takes", "make a separate shape for the response"]
ai_mistake: "It exposes the database entity as the API response, so clients receive internal fields and depend on table changes."
related: ["controller-nestjs", "pipe-nestjs", "rest-api"]
sources:
  - title: "Martin Fowler, Data Transfer Object"
    url: "https://martinfowler.com/eaaCatalog/dataTransferObject.html"
    supports: "The expanded name and the pattern for carrying data across a remote interface."
  - title: "NestJS, Controllers"
    url: "https://docs.nestjs.com/controllers"
    supports: "DTO classes describe the data received by a controller and can support runtime validation."
status: reviewed
updated: 2026-12-15
---

## Explanation
A DTO holds the data that one part of a system hands to another. It is like a form that lists the fields a clerk needs for one transaction. In NestJS, a DTO class can describe that shape, and a configured validation pipe can check incoming values.

## Why it exists
The data needed on one side of a boundary often differs from the data stored on the other side. Sharing an internal model ties callers to storage changes and can expose fields that never needed to cross the boundary. A DTO makes the transferred shape explicit.

## Where the name comes from
*DTO* stands for *data transfer object*. Fowler's pattern describes an object that carries several values across a remote interface. The words name the job of that object.

## When prompting AI
Name the request or response, the exact fields that cross the boundary, and which input checks must happen at runtime.
