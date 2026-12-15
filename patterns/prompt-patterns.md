# Prompt patterns

Short sentences that steer an AI coding agent in a useful direction, plus a section of phrases for talking with teammates. The site lists them under Prompt sentences, linked to the dictionary entries behind them.

## Make AI question you
collection: make-ai-question-you

### Ask me questions first.
- when: The request is unclear and guessing would be costly.
- ai_does: Pauses implementation and asks about missing requirements instead of picking defaults silently.
- words: [clarifying-question, assumption]

### Don't make assumptions. List them instead.
- when: The task has gaps you might answer differently from the AI.
- ai_does: Surfaces what it is uncertain about in an explicit list instead of burying guesses inside code.
- words: [assumption, clarifying-question]

### Interview me one question at a time until you understand what I want, then write the spec.
- when: You have a rough feature idea and do not yet know which details matter.
- ai_does: Gathers requirements step by step without overwhelming you, then turns your answers into a written specification.
- words: [interview-me, clarifying-question, specification]

### Grill me on this plan until every open question has an answer. Ask one question at a time.
- meaning: Question me hard and repeatedly until every weak spot or edge case in my plan is settled.
- when: You want a plan pressure-tested before a single line of code is written.
- ai_does: Probes edge cases, error paths, and trade-offs one question at a time instead of validating a rough draft.
- words: [grill-me, assumption, plan-mode]

### Before you write any code, ask me the three questions whose answers would most change what you build.
- when: You want quick alignment on a small task without a long back-and-forth.
- ai_does: Focuses on the highest-impact design forks instead of asking trivia or diving straight into edits.
- words: [clarifying-question, plan-mode]

## Make AI challenge you
collection: make-ai-challenge-you

### Play devil's advocate: argue against this plan as strongly as you can, then tell me which objections are serious.
- meaning: Take the opposite side on purpose to uncover weaknesses in your plan.
- when: Everyone—or the AI—seems too quick to agree with your proposal.
- ai_does: Looks for counterarguments and ranks the real risks instead of praising your framing.
- words: [devils-advocate, sycophancy]

### Steelman the option I rejected, then compare it fairly with my choice.
- meaning: Build the strongest possible case for an alternative you dismissed before comparing trade-offs.
- when: You are deciding between two libraries, schemas, or architectures and want an honest check on your preference.
- ai_does: Argues the rejected option at its best instead of knocking down a weak version to flatter your choice.
- words: [steelman, trade-off, sycophancy]

### Run a pre-mortem: imagine this launch failed one month from now, and list the most likely reasons.
- meaning: Pretend the project already failed after launch and work backward to find what caused it.
- when: You are about to ship a big feature, migration, or launch and want to catch blind spots early.
- ai_does: Names concrete operational and user-facing failure chains instead of listing vague, generic cautions.
- words: [pre-mortem, blast-radius-ops]

### Red-team this signup flow: how could someone abuse it?
- meaning: Act like an attacker trying to break or exploit your own feature.
- when: You are building login, payments, file uploads, sharing, or any boundary exposed to untrusted users.
- ai_does: Traces concrete abuse and bypass paths instead of testing only the happy path.
- words: [red-team, threat-modeling]

### Poke holes in this design. What am I missing?
- meaning: Look specifically for flaws, missing cases, and weak reasoning in a draft or plan.
- when: You want honest criticism on a proposal before you commit to it.
- ai_does: Hunts for missing edge cases and contradictions instead of wrapping feedback in praise.
- words: [poke-holes-in-this, push-back, edge-case]

### What could go wrong?
- when: You want risks named quickly before making or shipping a small change.
- ai_does: Lists failure modes, rollback triggers, and side effects instead of treating the change as risk-free.
- words: [edge-case, threat-modeling]

## Make AI teach you
collection: make-ai-teach-you

### Walk me through it.
- meaning: Explain something step by step in sequence so I can follow how each step leads to the next.
- when: You want a gradual explanation instead of a summary.
- ai_does: Breaks an execution path or concept into ordered steps rather than jumping straight to the conclusion.
- words: [mental-model]

### Explain it in plain words.
- meaning: Avoid specialist terms and explain the idea in everyday English.
- when: The answer is full of unfamiliar jargon.
- ai_does: Swaps dense terminology for simple words and concrete comparisons.
- words: [eli5, jargon]

### Break it down.
- meaning: Split a large or dense topic into smaller, manageable pieces.
- when: A big idea or multi-part system feels overwhelming all at once.
- ai_does: Separates the problem into smaller parts and explains one piece at a time.
- words: [first-principles]

### Give me a real-world example.
- when: An explanation feels too abstract to picture in practice.
- ai_does: Grounds the concept in an everyday comparison or a concrete code scenario.
- words: [analogy]

### What are the common mistakes?
- when: You are learning a new tool or pattern and want to know what beginners get wrong.
- ai_does: Highlights typical traps and silent failure modes instead of covering only ideal usage.
- words: [edge-case]

### Why does this work?
- when: You applied a fix that solved a bug and want to understand the mechanism behind it.
- ai_does: Explains the underlying cause and rule rather than leaving you with copy-pasted code.
- words: [mental-model, first-principles]

### Teach me this from the start.
- when: You are completely new to a topic and need a ground-up path.
- ai_does: Builds from foundational concepts in order instead of assuming background terms.
- words: [learning-path, eli5]

### Quiz me.
- when: You want to test what you actually remember without looking at notes.
- ai_does: Asks questions and waits for your answers instead of summarizing the material again.
- words: [flashcards, spaced-repetition]

### Summarize, then quiz me.
- when: You want a quick recap followed by active recall questions.
- ai_does: Gives a short summary first, then tests your understanding with targeted questions.
- words: [flashcards]

### Check my understanding.
- when: You explain an idea in your own words and want the AI to catch what you missed or got wrong.
- ai_does: Compares your explanation against how the system really works and corrects specific gaps.
- words: [mental-model]

### Explain my mistake.
- when: Your answer or code was wrong and you want to understand why it failed before fixing it.
- ai_does: Points to the exact wrong step or premise in your attempt instead of just handing over a corrected version.
- words: [rubber-duck-debugging]

### Give me a hint, not the answer.
- when: You want to solve a problem yourself without getting stuck for hours.
- ai_does: Nudges you toward the next clue while withholding the full solution.
- words: [socratic-method]

### Give me an exercise.
- when: You want hands-on practice rather than more reading.
- ai_does: Designs a small task with clear checks you can implement yourself.
- words: [learning-path]

### What should I learn next?
- when: You finished one topic and want a sensible next step.
- ai_does: Suggests the next concept that builds on what you just learned.
- words: [learning-path]

### Explain it like I'm new to programming, then give me one small exercise and check my answer.
- when: You want a beginner-friendly explanation paired immediately with practice and feedback.
- ai_does: Uses plain everyday language, sets one concrete exercise, and waits for your attempt before grading it.
- words: [eli5, analogy]

### Teach me this with the Socratic method: one question at a time, and summarize what I learned at the end.
- meaning: Guide me to the answer through ordered questions instead of lecturing.
- when: You want to reason through a concept yourself so the insight sticks.
- ai_does: Asks one probing question at a time, waits for each reply, and wraps up with a clean summary.
- words: [socratic-method, mental-model]

### Be my rubber duck: I'll explain my code line by line, and you ask when something doesn't add up.
- meaning: Act as a patient listener ("rubber duck") while I talk through my logic out loud.
- when: You have a bug or tangled function and want to spot the flaw by explaining it yourself.
- ai_does: Stays in listener mode instead of rewriting your code, flagging gaps in your reasoning as you talk.
- words: [rubber-duck-debugging]

## Ask AI to play a role
collection: ask-ai-to-play-a-role
note: Roles set point of view, focus, and tone. A 2025 Wharton study found expert personas do not reliably improve factual accuracy, so always state what to check and what counts as done.

### Act as a senior designer. Review this page for visual hierarchy and spacing only, and list the three changes that matter most.
- when: A screen looks crowded or flat and you want focused layout critique rather than a full rewrite.
- ai_does: Narrows feedback to reading order, emphasis, and whitespace, capped at the top three edits.
- words: [role-prompting, information-hierarchy, spacing]

### Act as a first-time user who has never seen this app. Go through the signup page and tell me where you would get stuck.
- when: You know your app too well and want fresh eyes on confusing labels, missing states, or dead ends.
- ai_does: Walks the flow step by step from an outsider's perspective instead of reading code internals.
- words: [role-prompting, target-audience-persona, test-like-a-user]

### Act as a copy editor. Fix grammar and clarity, but keep my tone and do not add new claims.
- when: You wrote documentation, UI copy, or an announcement and want clean English without AI fluff.
- ai_does: Tightens phrasing and fixes errors while preserving your original voice and facts.
- words: [role-prompting, proofread]

### Translate this error message into plain English for a non-technical user.
- when: You need a friendly, actionable error or message written for someone outside engineering.
- ai_does: Replaces internal jargon with clear wording that explains what happened and what the reader can do next.
- words: [role-prompting, jargon]

## Keep the change small and safe

### Don't touch other files.
- when: The fix belongs in one file and you want to prevent drive-by edits elsewhere.
- ai_does: Restricts edits to the named target instead of refactoring neighboring modules.
- words: [minimal-change, out-of-scope, scope-creep]

### Make the smallest change that fixes this.
- when: The AI tends to rewrite whole functions or components for a narrow bug.
- ai_does: Keeps the diff small and localized so it is easy to review and safe to revert.
- words: [minimal-change, git-diff]

### Don't change the design.
- when: You want a logic or data fix while keeping layout, typography, and styles untouched.
- ai_does: Leaves CSS and visual structure alone instead of restyling components.
- words: [out-of-scope, minimal-change]

### Use the existing component.
- when: A UI component or helper already exists in the repo and the AI might reinvent it.
- ai_does: Searches for and reuses existing building blocks instead of adding duplicate code.
- words: [component-library, refactoring]

### List the files you'll change before you edit.
- when: You want to verify scope before any file is modified.
- ai_does: Declares its edit surface up front so you can catch unintended files early.
- words: [plan-mode, scope-creep]

### Explain before you change anything.
- when: You want to hear the AI's reasoning so you can stop a wrong approach early.
- ai_does: States the diagnosis and planned change first rather than editing blindly.
- words: [plan-mode, human-in-the-loop]

### Propose a plan and wait for my approval before editing any file.
- when: You want to review the steps, files, and checks before the agent writes code.
- ai_does: Stops in planning mode and waits for your explicit yes before touching the repo.
- words: [plan-mode, tool-approval, human-in-the-loop]

### Do only the first step, then stop and show me.
- when: A multi-step change is risky and you want to inspect the foundation before step two runs.
- ai_does: Delivers one verifiable increment and pauses instead of rushing through all steps at once.
- words: [checkpoint, human-in-the-loop]

### If you think something outside this task should change, tell me instead of changing it.
- when: You want cleanup ideas or side-fixes reported as notes without polluting your diff.
- ai_does: Keeps the patch focused on the request while flagging unrelated bugs or refactors separately.
- words: [scope-creep, out-of-scope, minimal-change]

### Check the docs before you answer.
- when: A library or API changes fast and the AI might rely on outdated memory.
- ai_does: Reads current documentation instead of guessing deprecated options or flags.
- words: [reference-docs, hallucination]

## Check the work

### Run the tests and paste the output. If you did not run them, say so.
- when: You want real command output proving tests passed rather than a polite claim.
- ai_does: Executes the test suite and reports actual output, or states explicitly that tests were not run.
- words: [self-testing-code, verify-empirically]

### Don't stop until all of them pass.
- when: The AI fixes one failing test and stops while other checks still fail.
- ai_does: Iterates across the full test and typecheck suite until every check is green.
- words: [self-testing-code]

### Show me the diff.
- meaning: Show the line-by-line record of every file added, removed, or modified ("diff").
- when: You want to inspect exactly what changed before accepting or committing the edit.
- ai_does: Surfaces the exact patch rather than summarizing changes from memory.
- words: [git-diff, code-review]

### Summarize what you did.
- when: A long session changed several files and you need a short recap to review or log.
- ai_does: Lists changed files, key decisions, and commands run in one compact summary.
- words: [git-diff]

### Verify it empirically.
- meaning: Prove the fix works by running the real app, command, or test and observing the output.
- when: The AI claims "it should work" or relies only on reading code or compiling.
- ai_does: Executes the actual path and reports observed results instead of guessing from inspection.
- words: [verify-empirically]

### Prove it or give me a counterexample.
- meaning: Back up a claim with proof or tests, or show a concrete input that breaks it ("counterexample").
- when: The AI asserts a subtle rule or invariant holds for all inputs.
- ai_does: Tests boundary cases actively instead of waving hands about correctness.
- words: [counterexample, verify-empirically]

### Turn every bug into a permanent test.
- when: A bug is fixed and you want to guarantee future edits cannot silently bring it back.
- ai_does: Writes a regression test that fails before the fix and passes afterward.
- words: [regression-test]

### Save every crash as a replay seed.
- meaning: Record the exact random seed or input sequence ("replay seed") so any crash can be reproduced deterministically.
- when: Randomized tests, property checks, or game runs hit a rare failure.
- ai_does: Captures the reproducing seed alongside the test case instead of losing one-off failures.
- words: [replay-seed]

### Find every implicit invariant.
- meaning: Uncover unspoken rules ("implicit invariants") that the code assumes must always stay true.
- when: Code is fragile across refactors because critical assumptions are never written down or checked.
- ai_does: Audits callers and state transitions for hidden rules so you can enforce them with types or tests.
- words: [invariant]

### Profile it, then optimize.
- meaning: Measure where time or memory actually goes ("profile") before trying to speed up code.
- when: The AI wants to rewrite algorithms for speed without measuring the bottleneck first.
- ai_does: Benchmarks and measures hot paths before touching code instead of optimizing guesses.
- words: [profiling-performance]

### What is the blast radius?
- meaning: How much of the system ("blast radius") could break if this change goes wrong.
- when: You are touching shared code, schemas, auth, or config and want to know what depends on it.
- ai_does: Traces downstream callers, jobs, and data consumers instead of inspecting only the edited file.
- words: [blast-radius-ops]

### Add logs so we can see what happens.
- when: A bug only reproduces under real requests or timing and you need runtime evidence, not guesses.
- ai_does: Instruments the failing path with clear log fields so you can observe real state transitions.
- words: [logs, structured-logging]

### For each claim, cite the file and line that supports it.
- when: The AI answers a codebase or docs question and you want to verify it read the real source.
- ai_does: Anchors every statement to an opened file path and line range instead of filling gaps from memory.
- words: [cite-sources, grounding, hallucination]

### List what you are unsure about, and say how confident you are in each part.
- when: A task spans unfamiliar code or missing context and you do not want false certainty.
- ai_does: Separates verified facts from guesses instead of presenting uncertain claims with smooth confidence.
- words: [overconfident, grounding]

## Change direction

### Revert that.
- meaning: Undo the last committed or applied change cleanly ("revert").
- when: The most recent edit broke behavior or headed down the wrong path.
- ai_does: Restores the working state cleanly rather than stacking patches onto a broken edit.
- words: [git-revert, checkpoint]

### Let's roll back and investigate.
- meaning: Restore the previous working release ("roll back") before debugging what went wrong.
- when: Production or a main branch is broken and users need service back right away.
- ai_does: Prioritizes restoring stability first and diagnosing the root cause offline afterward.
- words: [rollback-deploy]

### Start over with a fresh approach.
- when: The AI is stuck patching symptoms on top of a flawed design.
- ai_does: Discards the tangled attempt and rethinks the structure cleanly from requirements.
- words: [refactoring]

### Give me options.
- when: There are several reasonable ways to build something and you want to choose the trade-offs.
- ai_does: Compares two or three concrete approaches with upsides and downsides instead of picking one silently.
- words: [trade-off]

### Keep the best and delete the others.
- when: You explored competing prototypes or branches and have selected the winner.
- ai_does: Lands the chosen version and cleans away throwaway experiments so dead code does not linger.
- words: [minimal-change]

### Step by step.
- when: A task has multiple connected pieces and doing everything at once makes errors hard to isolate.
- ai_does: Sequences the work into small ordered changes you can verify one by one.
- words: [checkpoint]

## Talking with teammates

### I'm blocked on this.
- meaning: I cannot make progress until someone else answers a question, approves access, or finishes a dependency.
- when: You are stuck waiting on a teammate, spec decision, or missing secret and need help fast.

### Could you clarify the requirements?
- meaning: Please spell out the exact rules and expected behavior because the current description can be read two ways.
- when: A ticket or message leaves key behaviors or edge cases vague before work starts.
- words: [clarifying-question, specification]

### That is out of scope for this PR.
- meaning: That idea is valid, but it does not belong in this pull request ("PR") and should go into a separate change.
- when: A review comment or side idea threatens to bloat the current diff beyond its goal.
- words: [out-of-scope, pull-request, scope-creep]

### Let's time-box this to one hour.
- meaning: Set a strict time limit ("time-box") on an investigation or task, then stop and decide the next step when time is up.
- when: Debugging or exploring an open problem could easily eat the whole day without a check-in.

### I'll circle back to this.
- meaning: I am putting this aside for now and will return to it later once current work finishes.
- when: You acknowledge a follow-up item or question without acting on it right away.

### Could you take a look at my pull request?
- meaning: Please review my proposed code changes ("pull request") before we merge them.
- when: Your branch is tested, described clearly, and ready for a teammate's review.
- words: [pull-request, code-review]

### It works as intended.
- meaning: The behavior someone flagged as a bug is actually what the design specifies.
- when: A tester or teammate reports an expected rule or safeguard as broken.
- words: [specification]
