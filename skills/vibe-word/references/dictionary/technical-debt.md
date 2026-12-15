---
term: technical debt
slug: technical-debt
aliases: [tech debt]
fields: [vibe-coding, dev-slang, backend-database]
topics: [code-quality, maintainability]
level: beginner
short_definition: Shortcomings in software that make future changes take more work.
example_prompt: "List the technical debt in payments/. For each item, describe the design problem, a recent change it made harder, and the estimated effort to improve it. Leave the code as it is."
vague_phrases:
  - we'll fix it later
  - the code is a mess and slows us down
  - quick hack for the deadline
ai_mistake: Asked to ship fast, an AI often takes the quickest path (copy-paste, hardcoded values, skipped tests) without saying what extra work it leaves for later changes.
related: [refactoring, yagni, dry]
english_example: "We took on technical debt to hit the launch, and now each feature takes twice as long."
sources:
  - title: "Ward Cunningham: The WyCash Portfolio Management System (OOPSLA '92 experience report)"
    url: "https://c2.com/doc/oopsla92.html"
    supports: "original text: 'Shipping first time code is like going into debt'; interest on not-quite-right code"
  - title: "Martin Fowler: Technical Debt"
    url: "https://martinfowler.com/bliki/TechnicalDebt.html"
    supports: "metaphor coined by Ward Cunningham"
  - title: "Wikipedia: Technical debt"
    url: "https://en.wikipedia.org/wiki/Technical_debt"
    supports: "Cunningham coined the term in 1992 to explain refactoring to his boss"
status: reviewed
updated: 2026-12-15
---

## Explanation
A loan can get you something today and charge interest later. In software, a design problem is like the debt. The extra work you do when changing the part it affects is like the interest. Improving the design can reduce that extra work.

## Why it exists
Teams make decisions before they know everything about the problem. A design may stop fitting as requirements and understanding change. The debt metaphor helps teams weigh the recurring cost of keeping a design against the cost of improving it.

## Where the name comes from
Ward Cunningham used the metaphor in his 1992 OOPSLA report on the WyCash system: "Shipping first time code is like going into debt. A little debt speeds development so long as it is paid back promptly with a rewrite." He added that every minute spent on not-quite-right code counts as interest on that debt.
Wikipedia says he devised it to explain to his boss the need to refactor, and Fowler calls it a metaphor coined by Cunningham.

## When prompting AI
Ask what each design problem costs now and what an improvement would cost. Use those estimates to decide which items to fix.
