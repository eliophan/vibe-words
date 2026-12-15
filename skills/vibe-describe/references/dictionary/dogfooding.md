---
term: dogfooding
slug: dogfooding
aliases: [dogfood, eat your own dog food, eating your own dog food]
fields: [dev-slang, deploy-ops, testing-debugging]
topics: [testing, product]
level: beginner
short_definition: Using your own team's product or tool in daily work to catch rough edges before customers do.
example_prompt: "Plan a 1-week internal dogfooding checklist for our CLI in tools/cli.ts: list 5 real daily workflows teammates should run and what friction metrics to log."
vague_phrases:
  - use our own product internally
  - test our own app on ourselves
  - make the team use what we build
ai_mistake: Asked how to test a new release, an AI suggests only automated unit tests and staging scripts, missing the real-world UX friction that only internal dogfooding reveals.
related: [mvp, ship-it, happy-path]
english_example: "Dogfooding our mobile app for a week exposed three login bugs that passed every automated test."
sources:
  - title: "Wikipedia: Eating your own dog food"
    url: "https://en.wikipedia.org/wiki/Eating_your_own_dog_food"
    supports: "definition; 1988 email by Microsoft manager Paul Maritz titled 'Eating our own Dogfood'; earlier anecdotes about 1970s Alpo ads and Kal Kan Pet Food"
  - title: "Wiktionary: dogfood"
    url: "https://en.wiktionary.org/wiki/dogfood"
    supports: "verb 'dogfood' meaning to use one's own company's products as an end user"
status: reviewed
updated: 2026-12-15
---

## Explanation
Dogfooding—short for "eating your own dog food"—means using the software you build in your own daily work instead of only testing it in artificial demos.
Think of a chef who actually eats lunch from their own kitchen every day: if the soup is too salty, they notice on bite one.
In conversation, "eat your own dog food" is the full idiom, "dogfood" works as a verb ("let's dogfood this build") or noun ("the internal dogfood release"), and "dogfooding" is the ongoing practice.

## Why it exists
Automated tests verify what developers *thought* to check, and quick demos stay on the happy path.
Real annoyance—slow load times, confusing error messages, awkward keyboard flows—only shows up when you depend on a tool hour after hour.
Dogfooding puts builders in the customer's shoes so painful flaws get fixed before the public ever feels them.

## Where the name comes from
In 1988, Microsoft manager Paul Maritz sent test manager Brian Valentine an email titled 'Eating our own Dogfood', challenging him to use more of the company's own product, Microsoft LAN Manager, inside Microsoft. The term then spread through the company. In 2006, IEEE Software editor Warren Harrison recalled two possible earlier sources: 1970s Alpo dog food ads in which actor Lorne Greene said he fed Alpo to his own dogs, and a story that the president of Kal Kan Pet Food ate a can of its dog food at shareholder meetings.

## When prompting AI
Ask the AI to design a "dogfooding plan" or "internal dogfood rollout" when you want realistic end-to-end tasks for teammates to try before launch.
Specify what feedback you want captured (such as crash logs, task completion time, and top 3 annoyances).
