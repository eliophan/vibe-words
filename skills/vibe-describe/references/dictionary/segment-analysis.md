---
term: "segment"
slug: segment-analysis
aliases: []
fields: [ai-data-analysis]
topics: [reporting]
level: beginner
short_definition: "A subset of records or people selected by a shared condition."
example_prompt: "Create a segment for customers whose first purchase was in October. Compare its 30-day repeat purchase rate with September’s first-time buyers."
vague_phrases: ["look only at new customers","compare these kinds of users"]
ai_mistake: "The model mixes existing customers into the group or uses different follow-up windows."
sources:
  - title: "Google Analytics Segment builder"
    url: "https://support.google.com/analytics/answer/9304353?hl=en"
    supports: "Selecting subsets of users, events, or sessions using conditions"
status: reviewed
updated: 2026-12-15
---

## Explanation

A segment is a defined slice of a larger group. It is like comparing library loans from first-time members separately from loans by regular members.

## Why it exists

A total can hide differences between groups. Conditions make the subset explicit so the comparison can be repeated and interpreted.

## Where the name comes from

"Segment" means a portion cut from a larger whole. The source does not document the history of the term.

## When prompting AI

Name the unit, inclusion rule, exclusions, and date window. Use the same metric definition for every group.
