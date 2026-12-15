---
term: bus factor
slug: bus-factor
aliases: [truck factor, lottery factor]
fields: [dev-slang, deploy-ops]
topics: [working-style, maintainability]
level: beginner
short_definition: The smallest number of teammates who would have to leave suddenly before a project stalls from lost knowledge.
example_prompt: "Our deployment pipeline has a bus factor of 1. Read .github/workflows/deploy.yml and scripts/release.sh and write a step-by-step runbook so any teammate can run a release safely."
vague_phrases:
  - only one person knows how this works
  - single point of failure in the team
  - what if our main developer leaves
ai_mistake: When asked to "document this system", an AI often restates obvious code lines instead of capturing the tribal knowledge—deploy steps, secret rotation, and recovery commands—that actually raises the bus factor.
related: [brownfield, spaghetti-code, works-on-my-machine]
english_example: "Right now our billing service has a bus factor of 1 because only Maya knows how to run the manual reconciliation script."
sources:
  - title: "Wikipedia: Bus factor"
    url: "https://en.wikipedia.org/wiki/Bus_factor"
    supports: "definition as the minimum number of team members who must suddenly disappear before a project stalls; origin from 'in case they get hit by a bus'; synonyms 'lottery factor' and 'truck factor'"
status: reviewed
updated: 2026-12-15
---

## Explanation
A project's bus factor is the minimum number of people who could suddenly disappear, for example by quitting or falling ill, before nobody left knows how to keep the system running.
Think of a restaurant where only one cook knows the secret sauce recipe and never wrote it down: if that cook calls in sick, the restaurant closes.
A bus factor of 1 is dangerous; higher numbers mean knowledge is safely shared across the team.

## Why it exists
Under time pressure, it is faster to let the one person who built a service handle every deploy, bug fix, and incident on it.
Over months, that person accumulates undocumented mental knowledge that lives nowhere in the repo.
Measuring the bus factor turns a vague worry into a concrete goal: pair, review code, automate scripts, and write runbooks until no single person is a bottleneck.

## Where the name comes from
The phrase comes from the darkly humorous question 'what if they get hit by a bus?'. Wikipedia lists 'lottery factor' and 'truck factor' as other names. An early example is a 1994 Python mailing-list post asking what would happen to the language if Guido van Rossum were hit by a bus. 'Truck number' appears in pattern-language writing from 1994 onward. No single coiner is documented.

## When prompting AI
Say "raise the bus factor of this repo" when asking an AI to turn cryptic scripts or configs into clear onboarding docs and runbooks.
Tell it to highlight undocumented assumptions—required environment variables, manual steps, and rollback commands—rather than summarizing syntax.
