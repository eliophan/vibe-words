# Prompt patterns

Short sentences that steer an AI, or a teammate, in a useful direction. They are not dictionary terms, so they have no entry, no sources and no "where the name comes from". `/fix-prompt` and `/coach` may suggest them.

Source: the two seed word lists (the 673-term vibe-words list and the 301-term programmer notebook), rewritten in English.

## Keep the change small and safe

| Say | Use it when |
| --- | --- |
| Don't touch other files. | The fix belongs in one place and you don't want edits elsewhere. |
| Make the smallest change that fixes this. | The AI tends to rewrite more than the bug needs. |
| Don't change the design. | You want a logic fix and the layout and styles must stay as they are. |
| Use the existing component. | A component for this already exists and the AI might build a new one. |
| List the files you'll change before you edit. | You want to see the scope before anything is written. |
| Explain before you change anything. | You want the reasoning first, so you can stop a wrong plan early. |
| Wait for my approval before you edit. | You want a plan, not edits yet. |
| Ask me questions first. | The request is unclear and guesses would be costly. |
| Don't make assumptions. List them instead. | The AI would otherwise fill gaps silently. |
| Check the docs before you answer. | The library or API changes often and the AI may remember an old version. |

## Check the work

| Say | Use it when |
| --- | --- |
| Run the tests. | The AI says it is done but has not shown that anything passes. |
| Don't stop until all of them pass. | The AI keeps stopping after fixing only some failures. |
| Show me the diff. | You want to review exactly what changed. |
| Summarize what you did. | A long session needs a short record of the changes. |
| Verify it empirically. | The AI claims something works without running it. |
| Prove it or give me a counterexample. | You want a claim backed by a test or a failing case. |
| Turn every bug into a permanent test. | You want each fixed bug to stay fixed. |
| Save every crash as a replay seed. | Fuzzing or random tests find crashes you need to reproduce later. |
| Find every implicit invariant. | Code relies on rules that are never written down. |
| Profile it, then optimize. | The AI wants to speed up code without measuring where the time goes. |
| What is the blast radius? | You want to know what else a change could break. |
| What could go wrong? | You want risks named before you ship. |
| Add logs so we can see what happens. | A bug is hard to see and you need evidence, not guesses. |

## Change direction

| Say | Use it when |
| --- | --- |
| Revert that. | The last change made things worse. |
| Let's roll back and investigate. | Production is broken and you want it working again before you look for the cause. |
| Start over with a fresh approach. | The AI is stuck patching the same broken idea. |
| Give me options. | You want two or three approaches to choose from, not one answer. |
| Keep the best and delete the others. | You asked for several versions and have picked one. |
| Step by step. | The task has several parts and you want them done in order. |

## Working with people

| Say | Use it when |
| --- | --- |
| I'm blocked on this. | You cannot continue without help or a decision. |
| Could you clarify the requirements? | The task is unclear and you need the goal stated. |
| That is out of scope for this PR. | A good idea does not belong in the current change. |
| Let's time-box this to one hour. | A task could grow without limit. |
| I'll circle back to this. | You will return to a topic later. |
| Could you take a look at my pull request? | You want a review. |
| It works as intended. | A reported "bug" is the designed behavior. |

## Learning with AI

| Say | Use it when |
| --- | --- |
| Walk me through it. | You want an explanation one step at a time. |
| Explain it in plain words. | The answer is full of jargon. |
| Break it down. | A big idea needs to be split into smaller parts. |
| Give me a real-world example. | The explanation is too abstract. |
| What are the common mistakes? | You want to know what beginners get wrong. |
| Why does this work? | You copied a fix and want to understand it. |
| Teach me this from the start. | You are new to the topic. |
| Quiz me. | You want to test what you remember. |
| Summarize, then quiz me. | You want a short review followed by questions. |
| Check my understanding. | You explain it back and want corrections. |
| Explain my mistake. | Your answer or code was wrong and you want to know why. |
| Give me a hint, not the answer. | You want to solve it yourself. |
| Give me an exercise. | You want practice, not more reading. |
| What should I learn next? | You finished a topic and need the next step. |
