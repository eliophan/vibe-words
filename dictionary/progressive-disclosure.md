---
term: "progressive disclosure"
slug: progressive-disclosure
fields: ["frontend-ui"]
topics: ["interaction-design", "complexity"]
level: intermediate
short_definition: "Showing essential information or choices first, then revealing more when the user needs it."
example_prompt: "Use progressive disclosure on the export dialog: show format and filename first, and put compression, encoding and metadata under an \"Advanced options\" toggle."
vague_phrases:
  - "too many options at once"
  - "the form is overwhelming"
  - "hide the advanced settings"
  - "declutter this screen"
ai_mistake: "An AI puts every setting on one screen to be complete, or hides important options in a menu no one finds. Either way the user loses."
related: ["information-hierarchy", "empty-state"]
sources:
  - title: "Nielsen Norman Group: Progressive disclosure"
    url: "https://www.nngroup.com/articles/progressive-disclosure/"
    supports: "definition; print dialog example; 2006"
  - title: "Wikipedia: Progressive disclosure"
    url: "https://en.wikipedia.org/wiki/Progressive_disclosure"
    supports: "interaction design pattern; Woolsey 1985"
status: reviewed
updated: 2026-12-15
---

## Explanation
Progressive disclosure starts with the common choices. It shows other details when the task calls for them or when the user opens a control such as Advanced.
It is like a restaurant menu: starters first, and the full wine list only if you ask.

## Why it exists
Users want power and simplicity at the same time. Every extra option on screen costs time and attention, even for those who never use it.
Nielsen Norman Group says the pattern satisfies both needs: most people finish without the extra complexity, and the few who need more can get it.

## Where the name comes from
Wikipedia says Kristina Hooper Woolsey, a founding member of the Apple Human Interface Group, wrote in 1985 what could be seen as the seminal idea of selectively disclosing to new users how a system works. Her quoted sentence does not use the exact phrase.
Jakob Nielsen described the pattern in a 2006 Nielsen Norman Group article, using a print dialog as an example. The sources do not document who coined the phrase.

## When prompting AI
Name what is shown first and what is hidden, and what triggers the reveal. Ask that hidden options keep their values and are reachable by keyboard.
