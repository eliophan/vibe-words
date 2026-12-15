---
term: "push back"
slug: push-back
aliases: ["push back if I'm wrong", "push back on this"]
fields: [vibe-coding, ai-agents]
topics: [prompt-phrases, prompting, critical-thinking]
level: beginner
short_definition: "A prompt phrase giving an AI permission to disagree, argue against a bad idea, or question your assumptions instead of complying."
example_prompt: "Review my proposed database schema and push back if any table or index choice looks wrong, even if I sound confident about it."
vague_phrases:
  - "disagree with me if I am wrong"
  - "don't just agree with my idea"
  - "tell me when my approach is a bad idea"
ai_mistake: "An AI follows a flawed instruction obediently because it treats user confidence as an order not to object."
related: [sycophancy, devils-advocate, poke-holes-in-this, code-review]
sources:
  - title: "Wiktionary: push back"
    url: "https://en.wiktionary.org/wiki/push_back"
    supports: "Phrasal verb definition: to refute or argue against a position or an accusation; to express one's own view on a situation."
updated: 2026-12-16
---

## Explanation
Telling an AI to "push back" explicitly allows it to say "no, that approach has a flaw" instead of agreeing with whatever direction you suggested. It is like telling a co-pilot "grab the controls or speak up if I'm heading for a cloud" instead of expecting them to stay silent while you steer. You turn a compliant assistant into an honest sounding board.

## Why it exists
Models trained to be agreeable often treat a user's proposed fix, library choice, or hunch as fixed instructions, even when they spot a bug or simpler path. Giving explicit permission to disagree removes that hesitation and surfaces better alternatives early.

## Where the name comes from
The phrasal verb joins "push" and "back" from the physical image of pushing against pressure coming toward you, used figuratively to mean arguing back against a claim or decision.

## When prompting AI
State what you already think or prefer, then add "push back if my premise or design is flawed, and explain why." Ask the model to cite the file, behavior, or constraint that contradicts your assumption so disagreement stays concrete.
