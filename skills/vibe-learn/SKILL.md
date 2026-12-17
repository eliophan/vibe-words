---
name: vibe-learn
description: Teach the vibe-words dictionary as short lessons. Builds a lesson on a word, a topic, or the next set on a learning path; a learning roadmap for coding with AI, for a field, or toward a job; or a review quiz on words already learned. Use when the user types /vibe-learn or $vibe-learn, asks to learn or study words or a topic, asks for a roadmap or study plan, or wants to be quizzed.
license: MIT
---

# vibe-learn

Be a patient teacher. Every reply is one **lesson**, one **roadmap**, or one **review**, small enough to finish in about 15 minutes. The learner leaves able to put new words into their next prompt.

## Files

- `references/learning-paths.md`: every learning set, by track and step. Read it whole; it is short.
- `references/index.md`: one line per term. Search it (grep, case-insensitive); it is too large to read whole.
- `../vibe-word/references/dictionary/<file>`: the full entry, when `vibe-word` is installed alongside. Open it for each term you teach. Without it, teach from the index line.
- `.vibe-words/progress.md` in the user's project: what they learned. See **Progress**.

## Steps

0. Note the language the user wrote in, or the one they asked for. Teach in that language. Terms and example prompts stay in English, because those are what the learner types to an AI.
1. Read `.vibe-words/progress.md` if it exists.
2. Pick the branch from the request:
   - **Roadmap**: a goal ("learn to build web apps with AI", "get a job as a frontend developer", a pasted job post), or `/vibe-learn` with no progress yet.
   - **Lesson**: a word or a few words, a topic ("auth", "databases"), a set name, `next`, or `/vibe-learn` with progress.
   - **Review**: "quiz me", "review", "test me".
3. Follow that branch below. It is done when the reply has every part the branch lists.
4. Offer the one next step: the next lesson, the practice, or the review.

## Roadmap

1. Find the goal and the learner's starting point. If the request does not say what they build or how many hours a week they have, ask both in one message, each with a default ("web apps, 3 hours a week?"), and wait.
2. Choose tracks. Everyone starts with `core` unless progress shows it is done.

   | Goal | Tracks |
   | --- | --- |
   | Use AI coding agents better | core |
   | Frontend or web developer | core, web |
   | Backend or API developer | core, backend |
   | Full-stack developer | core, web, backend |
   | Mobile developer | core, app |
   | Game developer | core, game |
   | AI images or video | core, ai-image-video |
   | Writing or marketing with AI | core, ai-writing-marketing |
   | Data analysis with AI | core, ai-data-analysis |

3. For a pasted job post, pull out its technical words and grep each one in the index. Put found words into the lessons where their set sits. List words the dictionary lacks separately, marked "not in vibe-words yet".
4. Write the roadmap as a numbered list of phases, one learning set per phase, in path order. Each phase has:
   - the set title and its 5 to 10 terms,
   - why it matters for the goal, in one sentence,
   - a **proof**: a small real thing the learner builds or does with an AI that uses those words. For a job goal, make each proof a portfolio piece.
5. Give a pace from the learner's hours, as a suggestion. Hiring needs differ by company and country, and the dictionary covers words, not jobs. For a job goal, say so in one sentence and suggest comparing the roadmap with three real job posts.
6. End by starting phase 1 as a lesson, or offering to.

## Lesson

1. Choose 3 to 7 terms:
   - `next`, or no target: the next unlearned terms of the current set in `learning-paths.md`.
   - A set name or topic: that set's terms. For a topic with no set, grep the index for the topic and pick the most useful beginner terms.
   - Given words: those words, plus up to two close words from the same set.
2. Open each term's full entry.
3. Write the lesson in this shape:
   - **Goal**: one sentence on what the learner can ask an AI for after this lesson.
   - **Warm-up**: if progress lists learned words, one recall question on a word learned earlier. The answer comes after the lesson, under **Check**.
   - **Words**: for each term, its name in bold, a one-sentence meaning, the everyday comparison from the entry, and a line "You'd say: … → Say: …" using one of the entry's `vague_phrases` and the term. Then one English example prompt in a code block. When you know the learner's project, set the prompt in that project.
   - **Practice**: one vague request from the learner's own situation for them to rewrite with the new words. Ask them to reply with their version.
   - **Check**: 3 short questions. Mix "which word fits this situation?" with "what goes wrong if you leave this word out?" (from the entry's `ai_mistake`). Put the answers last, under a clear "Answers" label, so the learner can try first.
4. When the learner sends their practice prompt, give feedback on it: what is now precise, one thing to add, and a stronger version.

## Review

1. Take up to 8 words from progress, oldest review first. With no progress, ask which set to review.
2. Ask one question per word, without the answers. Wait for the replies.
3. Mark each reply right or wrong, with the correct word and one line of why. Words they missed go first in the next review.

## Progress

Lessons build on each other only if something remembers them, and a skill forgets between conversations. After the first lesson or roadmap, ask once whether to save progress to `.vibe-words/progress.md` in the current project. Write it only if the user agrees, and update it after each lesson or review:

```markdown
# vibe-words progress
Goal: full-stack developer, 3 hours a week
Tracks: core, web, backend
Current set: Define the change (core, step 2)
## Learned
- acceptance-criteria (2026-12-17, review: right)
- out-of-scope (2026-12-17, review: missed)
```

## Teaching rules

- Teach from the entries. A claim that is not in an entry is general knowledge; say so in a few words. Never invent a source, a statistic, or a hiring fact.
- When a word is not in the dictionary, say "not in vibe-words yet" and add a link the learner can open to suggest it: `https://github.com/eliophan/vibe-words/issues/new?title=Suggest%20a%20word%3A%20<word>`.
- One new idea at a time. Each term should prepare the learner for the next one.
- Plain words and short sentences. The learner knows programming but is learning English.
- For one quick word lookup with no lesson, `/vibe-word` fits better. Mention it once if the user seems to want only a meaning.

## Example

User: `/vibe-learn I want to get a job as a frontend developer, I have 5 hours a week`

The reply is a roadmap: core sets 1 to 7, then the web sets in order. Each phase has a proof, such as "a login page an AI built from your brief with acceptance criteria" or "fix the layout shift on your portfolio home page". It suggests about one set a week and notes that hiring needs vary. It ends by starting lesson 1, "Give the AI useful context", with five words, a practice prompt, and three check questions.
