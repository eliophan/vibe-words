---
term: single responsibility principle
slug: single-responsibility-principle
aliases: [SRP]
fields: [vibe-coding, backend-database]
topics: [software-design, object-oriented]
level: intermediate
short_definition: A module or class should have only one reason to change, so each one serves one clear purpose.
example_prompt: "Review UserService against the single responsibility principle. Product owns signup rules and operations owns welcome email delivery. Separate those reasons to change, keep the public signup method, and keep the existing signup tests passing."
vague_phrases:
  - this class does too much
  - why is this file 800 lines
  - one change breaks something unrelated
ai_mistake: An AI often adds each new feature to the nearest existing class, so one class slowly collects unrelated jobs and becomes a God class.
related: [solid, cohesion, separation-of-concerns]
confused_with:
  - slug: separation-of-concerns
    difference: The single responsibility principle is a narrow rule for one class or module (one reason to change); separation of concerns is a broad idea for splitting any system by topic.
english_example: "We separated payroll rules from the export format because finance and reporting request changes independently."
sources:
  - title: "Wikipedia: Single-responsibility principle"
    url: "https://en.wikipedia.org/wiki/Single-responsibility_principle"
    supports: "Robert C. Martin as originator; 'A class should have only one reason to change'; based on cohesion (DeMarco, Page-Jones)"
  - title: "Robert C. Martin: The Single Responsibility Principle (2014)"
    url: "https://blog.cleancoder.com/uncle-bob/2014/05/08/SingleReponsibilityPrinciple.html"
    supports: "each module should have one and only one reason to change; clarification of what a reason is"
status: reviewed
updated: 2026-12-15
---

## Explanation
A module should group work that changes for the same reason. A school keeps the lunch menu and bus timetable apart because the kitchen and transport office update them independently.

## Why it exists
Different jobs change for different reasons and at different times: tax law changes the pricing code, a redesign changes the display code.
If both live in one class, every change risks the other job, and several people edit the same file at once.
The root problem is that unrelated reasons for change share one place, so a change for one reason breaks code that serves another.

## Where the name comes from
Wikipedia names Robert C. Martin as the originator of the term, and says he based it on cohesion as described by Tom DeMarco and Meilir Page-Jones.
His wording is "A class should have only one reason to change". In a 2014 post he clarified that "reason" means a group of people (stakeholders) who would ask for the change.
"Responsibility" is the everyday word for a duty a thing is expected to do.

## When prompting AI
Name who asks for changes to each part and what they change. Ask the AI to group code that changes together and keep the public behavior.
