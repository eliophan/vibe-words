---
term: "softlock"
slug: "softlock"
fields: ["game-design", "testing-debugging"]
topics: ["game-state", "progression"]
level: "beginner"
short_definition: "A state where a game still runs and accepts input but the player cannot make required progress."
example_prompt: "Fix the softlock in VaultQuest.cs so the only key can always be recovered. Test dropping it before saving and then reloading."
vague_phrases: ["I can move but cannot continue", "the quest is stuck even after reload"]
ai_mistake: "An AI may look for a crash or frozen input and miss the missing object required for the next quest step."
related: ["clipping-collision", "playtest"]
sources:
  - title: "Wiktionary, softlock"
    url: "https://en.wiktionary.org/wiki/softlock"
    supports: "Defines being able to keep playing while further progress is impossible"
status: reviewed
updated: 2026-12-15
---

## Explanation
A player can still move around a room after losing the only key that opens the exit. It is like being able to walk around a locked building without any way to leave.

## Why it exists
Individual systems can keep working while their combined state has no route forward. Save files may preserve that stuck state, making a reset or earlier save the only way out.

## Where the name comes from
Soft describes the fact that the game keeps responding. Lock describes the blocked progress. The history of the coinage is undocumented in the source.

## When prompting AI
Name the required goal, the state that makes it unreachable, and the allowed recovery. Ask the AI to test that recovery after saving and reloading.
