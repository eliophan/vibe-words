---
term: "proximity"
slug: proximity-design
sense: "design"
aliases: ["law of proximity", "gestalt proximity"]
fields: ["frontend-ui"]
topics: ["visual-design", "gestalt"]
level: beginner
short_definition: "People tend to see nearby items as a group, so designers use spacing to show what belongs together."
example_prompt: "Fix the proximity in the settings form: put each label 4px above its input and leave 24px between field groups, so labels clearly belong to their own inputs."
vague_phrases:
  - "I cannot tell which label goes with which field"
  - "the form looks confusing"
  - "group these items better"
  - "group these together"
ai_mistake: "An AI spaces every element the same distance apart. Then labels float halfway between two fields, and users cannot tell which input each one belongs to."
related: ["negative-space", "information-hierarchy", "alignment-layout"]
sources:
  - title: "Nielsen Norman Group: Proximity principle in visual design"
    url: "https://www.nngroup.com/articles/gestalt-proximity/"
    supports: "definition; use in UI"
  - title: "Wikipedia: Gestalt psychology"
    url: "https://en.wikipedia.org/wiki/Gestalt_psychology"
    supports: "law of proximity; Wertheimer principles"
status: reviewed
updated: 2026-12-15
---

## Explanation
The principle of proximity says that items close together tend to look like a group. A wider gap can help separate one group from another.
It is like people at a party: those standing close are talking to each other.

## Why it exists
People look for structure fast and by instinct. Before they read anything, they group by distance.
If spacing says one thing and meaning says another, users misread the screen: a label looks like it belongs to the wrong field. Equal spacing everywhere hides all structure.
So spacing is a message, not a decoration.

## Where the name comes from
Proximity is one of the Gestalt laws of grouping. Wikipedia says Max Wertheimer defined a few principles on how people perceive objects by similarity, proximity and continuity. The word means nearness.
Nielsen Norman Group applies it to interfaces: items close together are likely seen as part of the same group.

## When prompting AI
Give exact distances inside a group and between groups, and make the gap between groups clearly bigger. Name the pairs that must stay together (label and input, price and button).
