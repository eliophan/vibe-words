---
term: YAGNI
slug: yagni
aliases: [You Aren't Gonna Need It, You Ain't Gonna Need It]
fields: [vibe-coding, dev-slang]
topics: [simplicity, working-style]
level: beginner
short_definition: Do not build a feature or a flexible hook until you actually need it, because you probably will not.
example_prompt: "Add CSV export to the report page. YAGNI: no plugin system, no other formats, no config options. Just one button that downloads report.csv."
vague_phrases:
  - don't overbuild it
  - just do what I asked
  - we might need it later
ai_mistake: Asked for one small feature, an AI often adds interfaces, config flags and extra options "for the future", which add code and bugs nobody asked for.
related: [kiss, technical-debt, abstraction]
confused_with:
  - slug: kiss
    difference: YAGNI says do not build things you do not need yet; KISS says make the things you do build as simple as possible.
english_example: "That abstraction is YAGNI; we have exactly one payment provider."
sources:
  - title: "Martin Fowler: Yagni"
    url: "https://martinfowler.com/bliki/Yagni.html"
    supports: "acronym for 'You Aren't Gonna Need It', a mantra from Extreme Programming; presumptive features"
  - title: "Wikipedia: You aren't gonna need it"
    url: "https://en.wikipedia.org/wiki/You_aren%27t_gonna_need_it"
    supports: "arose from extreme programming; Ron Jeffries quote 'Always implement things when you actually need them'"
status: reviewed
updated: 2026-12-15
---

## Explanation
Build what you need today, not what you imagine you will need next year.
It is like packing for a trip: carrying a snowsuit "just in case" on a beach holiday only makes the bag heavy.

## Why it exists
Predicting the future is hard, and most guesses are wrong. Fowler calls code for a not-yet-needed feature a "presumptive feature".
It costs time to build, time to test, and time to read and keep working around while it sits unused. Often the real need arrives in a different shape, and the guess must be rewritten anyway.
The root problem is that unused code still has a cost, while its benefit is only a guess.

## Where the name comes from
YAGNI is an acronym for "You Aren't Gonna Need It".
Fowler describes it as a mantra from Extreme Programming (XP), and Wikipedia credits Ron Jeffries, an XP co-founder, with the explanation: "Always implement things when you actually need them, never when you just foresee that you [will] need them."
The sources I opened do not say who first said the phrase, only where it became known.

## When prompting AI
Write "YAGNI" plus an explicit boundary: "only CSV, no other formats, no options".
List what is out of scope, because an AI adds extras by default.
