---
term: "default value"
slug: default-value
aliases: ["default", "default setting", "fallback value", "default parameter"]
fields: ["vibe-coding", "backend-database", "frontend-ui"]
topics: ["configuration", "data-modeling"]
level: beginner
short_definition: "The value a setting, field or parameter has when no one gives it a different value."
example_prompt: "In createUser() in users.ts, give the role field a default value of 'member' and notifications a default of false. Set the same defaults in the database column definition, and do not overwrite values that are passed in."
vague_phrases:
  - "start with this value if nothing is set"
  - "what happens if the user doesn't pick one"
ai_mistake: "An AI may default every missing field to an empty string or 0, which hides missing data and looks like a real value."
related: ["missing-value", "toggle-switch", "environment-variable", "seed-data"]
sources:
  - title: "Wikipedia: Default (computer science)"
    url: "https://en.wikipedia.org/wiki/Default_(computer_science)"
    supports: "A default is the preexisting value of a user-configurable setting assigned to an application, program or device; also called factory settings."
  - title: "MDN: Default parameters"
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Functions/Default_parameters"
    supports: "Default function parameters initialize named parameters with default values if no value or undefined is passed."
status: reviewed
updated: 2026-12-15
---

## Explanation
When you buy a phone, the ringtone is already set. You did not choose it, but it works. That is a default: what you get when you choose nothing.

## Why it exists
Software has many settings, and most people will not set most of them. Without defaults, every user must decide everything before starting, and every missing value is an error. A default gives a safe starting point. Because most people never change it, the default is a design decision with real effect.

## Where the name comes from
Wikipedia says a default is the preexisting value of a setting and relates it to factory settings. The word "default" in general English means what happens when nothing else is chosen. The listed sources do not trace its history.

## When prompting AI
State each field's default, where it is set (code, schema or both), and the difference between "not provided" and "empty". Ask that defaults never overwrite a value the user passed.
