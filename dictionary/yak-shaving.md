---
term: yak shaving
slug: yak-shaving
fields: [dev-slang]
topics: [working-style]
level: beginner
short_definition: Doing a side task that seems unrelated to your goal, after following a chain of things you think you need to do first.
example_prompt: "I am yak shaving: fixing the build to update a dependency to change one button. Stop and tell me the shortest path to the button change, even if it is a temporary workaround."
vague_phrases:
  - I got sidetracked
  - why am I fixing this
  - one thing led to another
ai_mistake: Agents often go yak shaving themselves, upgrading tools or refactoring files they bumped into, unless you tell them to stay on the original task and report side issues instead.
english_example: "Sorry for the delay, I spent the morning yak shaving the CI config."
sources:
  - title: "Jeremy H. Brown, email to the MIT AI Lab list (2000-02-11)"
    url: "http://projects.csail.mit.edu/gsb/old-archive/gsb-archive/gsb2000-02-11.html"
    supports: "definition; credits Carlin Vieri with inventing the term"
  - title: "Wiktionary: yak shaving"
    url: "https://en.wiktionary.org/wiki/yak_shaving"
    supports: "general meaning and the reported Ren & Stimpy reference"
status: reviewed
updated: 2026-12-15
---

## Explanation
You want to hang a picture, but you need a drill. The drill has no battery, and the charger is in a jammed drawer.
Now you are fixing a drawer instead of hanging the picture.
In code: you want to change one button, the button needs a newer library, the library needs a newer build tool, and four hours later you are fixing build config.

## Why it exists
Real projects are full of hidden dependencies, and you only discover them when you pull on one.
Without a name, this feels like failure, and it is easy to keep digging without noticing.
Naming it lets you stop and choose: keep shaving, find a shortcut, or put it on the list for later.

## Where the name comes from
In a February 2000 email to the MIT AI Lab mailing list, Jeremy H. Brown described it as a small, fiddly task with no obvious link to your real work, but connected to it by a long chain of causes.
He credited his colleague Carlin Vieri with inventing the term.
Wiktionary traces the image to "Yak Shaving Day", a segment of The Ren & Stimpy Show.

## When prompting AI
Use it to steer an agent back: "you are yak shaving, return to the original task".
Ask the agent to list side problems it found instead of fixing them all.
