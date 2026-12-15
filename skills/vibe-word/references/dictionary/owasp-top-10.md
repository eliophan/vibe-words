---
term: OWASP Top 10
slug: owasp-top-10
aliases: [OWASP Top Ten]
fields: [security, backend-database, frontend-ui]
topics: [risk-lists, awareness]
level: beginner
short_definition: A regularly updated list of the most critical security risks to web applications, written by the OWASP community as a guide for developers.
example_prompt: "Review this Express app against the OWASP Top 10:2025. For each category, list the relevant files, explain whether it applies here, and propose a small fix where needed. Start with broken access control, software supply chain failures and injection."
vague_phrases:
  - check if my app is secure
  - the common web security problems
  - security checklist
ai_mistake: Asked for a "security review", an AI often gives a generic list of tips, instead of checking each risk category against your actual code and routes.
related: [sql-injection, xss, dependency-vulnerability, defense-in-depth]
english_example: "Broken access control is the first item on the OWASP Top 10 for a reason, so test every route."
sources:
  - title: "OWASP Top 10 project page"
    url: "https://owasp.org/www-project-top-ten/"
    supports: "an awareness document for developers and web application security; broad consensus on the most critical risks; latest edition at time of reading is 2025"
  - title: "Wikipedia: OWASP"
    url: "https://en.wikipedia.org/wiki/OWASP"
    supports: "name expansion; founded by Mark Curphey in 2001; Top Ten first published in 2003; editions list; Web renamed Worldwide in 2023"
status: reviewed
updated: 2026-12-15
---

## Explanation
OWASP is a nonprofit community that publishes free security guidance. Its 2025 Top 10 covers categories such as broken access control, injection and software supply chain failures.
It is not a complete checklist or a standard you pass or fail. It is a shared starting point.
Think of it as the "most common causes of accidents" poster on a workshop wall.

## Why it exists
Security is a huge field, and a team without a security expert does not know where to begin. Developers keep repeating the same few mistakes across projects.
The list uses data and community judgment to identify critical risks across web applications. Use it as a starting point, then assess how each risk applies to your project.
The project page calls it a broad consensus about the most critical risks, and suggests that adopting it is perhaps the most effective first step toward a more secure-coding culture.
Because the list is updated, it also shows how the risks change over time.

## Where the name comes from
OWASP stands for the Open Worldwide Application Security Project. Wikipedia says it was formerly "Open Web Application Security Project", and that the board voted in February 2023 to replace "Web" with "Worldwide".
Wikipedia says Mark Curphey started OWASP on 9 September 2001 and that the Top Ten was first published in 2003, with later editions in 2004, 2007, 2010, 2013, 2017, 2021 and 2025.
"Top 10" is simply the number of items on the list.

## When prompting AI
Ask the AI to go through the categories one by one and tie each to specific files, routes and dependencies in your project.
Ask it to say "not applicable" with a reason when a category does not fit, instead of listing generic advice.
Name the edition you want (for example the latest one), since the categories change between editions.
