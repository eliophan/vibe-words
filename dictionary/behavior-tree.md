---
term: "behavior tree"
slug: behavior-tree
aliases: ["behavior trees", "BT", "blackboard AI"]
fields: [game-design]
topics: [game-ai, architecture]
level: intermediate
short_definition: "A modular tree of selector, sequence, decorator, and action nodes that controls NPC decision-making—replacing tangled state-machine spaghetti with composable behaviors."
example_prompt: "Refactor the enemy guard's nested if/else logic into a behavior tree with a shared blackboard: prioritize taking cover when low on health, else flanking if the player is spotted, else patrolling waypoints."
vague_phrases:
  - "enemy AI if/else code and state transitions turned into unmaintainable spaghetti"
  - "build modular NPC decision logic with priorities, fallbacks, and reusable subtrees"
  - "structured AI tree with selectors, sequences, and a shared blackboard of perceived facts"
ai_mistake: "An AI wires a flat 15-state finite state machine with transitions between every pair of states instead of a hierarchical behavior tree with clean fallback priorities."
related: [utility-ai, state-machine, navmesh]
sources:
  - title: "Wikipedia — Behavior tree"
    url: "https://en.wikipedia.org/wiki/Behavior_tree_(artificial_intelligence,_robotics_and_control)"
    supports: "Behavior trees organize NPC decision-making into hierarchical control-flow nodes (selectors, sequences) and modular leaf action nodes."
updated: 2026-12-16
---

## Explanation
A behavior tree structures NPC decision-making as a tree evaluated from top to bottom: **Selector** nodes try children left-to-right until one succeeds (priority fallbacks like "Flee if injured, else Attack, else Patrol"), **Sequence** nodes run steps in order until one fails ("Move to cover → Reload → Peek"), and leaf nodes execute actual actions returning `Success`, `Failure`, or `Running`. A shared **Blackboard** stores facts like `lastSeenPlayerPos` or `ammoCount`. Think of a pilot's emergency checklist binder: you read top-priority branches first and drop cleanly to routine tasks when no alarms are active.

## Why it exists
Finite state machines grow quadratically as you add states because every new behavior (stunned, investigating noise, reloading, flanking) needs explicit transitions to and from every other state. Behavior trees stay modular, readable, and easy to reuse across enemy types.

## Where the name comes from
Literally a tree data structure whose branches compose character behaviors.

## When prompting AI
Ask for a clean blackboard separating perception data from tree logic, list top-priority fallback branches first inside a root Selector, and support aborting lower-priority `Running` branches when a higher-priority condition (like taking damage) flips true.
