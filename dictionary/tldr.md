---
term: TL;DR
slug: tldr
aliases: [tldr, too long didn't read]
fields: [dev-slang, ai-writing-marketing]
topics: [communication, code-review]
level: beginner
short_definition: A very short summary placed at the top or bottom of a long message, document, or pull request.
example_prompt: "Summarize this 400-line error log in a 2-sentence TL;DR at the top: state the root error and which file threw it, then put details below."
vague_phrases:
  - give me the short version
  - summarize this long text
  - just the key takeaway
  - "summarize it"
  - "make it more concise"
ai_mistake: Without being asked for a TL;DR, an AI often writes several paragraphs of background before getting to the actual answer or root cause.
related: [eli5, ptal]
confused_with:
  - slug: executive-summary
    difference: A TL;DR is a one- or two-sentence summary line on any long message, while an executive summary is a short section that condenses a report for decision-makers.
english_example: "TL;DR: the outage was caused by an expired TLS certificate, and we rotated it at 14:20."
sources:
  - title: "Wiktionary: tl;dr"
    url: "https://en.wiktionary.org/wiki/tl;dr"
    supports: "initialism of 'too long; didn't read'; earliest OED-noted Usenet appearance on December 21, 2002; dual use as dismissal and summary label"
status: reviewed
updated: 2026-12-15
---

## Explanation
TL;DR stands for "Too Long; Didn't Read." Today it usually introduces a one- or two-sentence summary of a long post, design doc, or pull request.
Think of the headline above a long newspaper article: busy readers get the main point in five seconds and can decide whether to read the rest.
Originally it was a blunt reply saying a post was too long, but now writers add a TL;DR themselves to be helpful.

## Why it exists
Engineering threads, incident reports, and design docs often need deep detail for the record, but most readers only need the decision or outcome right away.
Without a short summary up front, busy teammates either miss the key point or ignore the whole message.
Adding a TL;DR respects the reader's time while keeping the full evidence available below.

## Where the name comes from
TL;DR is an initialism of "too long; didn't read" (sometimes "too long; don't read").
Wiktionary quotes a 21 December 2002 Usenet post in `rec.games.video.nintendo`, in a thread titled 'My Thoughts on Metroid Prime (Long)'. It says that this is the earliest use noted by the Oxford English Dictionary. Wiktionary records two uses: saying you did not read a long text, and introducing a short summary of one.

## Example
```text
TL;DR: Switched session storage from memory to Redis so logins survive deploys.
Details: ...
```

## When prompting AI
Put "Start with a 2-sentence TL;DR" in your prompt when asking an AI to analyze logs, diffs, or long docs.
Name what must be in the TL;DR (such as the root cause and recommended fix) so the summary is concrete rather than vague.
