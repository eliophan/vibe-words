---
term: state machine
slug: state-machine
aliases: [finite state machine, FSM]
fields: [game-design, frontend-ui, backend-database]
topics: [behavior, movement]
level: intermediate
short_definition: A model that defines which state a system is in and which events can move it to another state.
example_prompt: "Use a state machine in PlayerController.gd with grounded, airborne, and stunned states. A jump from grounded enters airborne. Landing during stun should keep the player stunned. When stun ends, choose grounded or airborne based on floor contact."
vague_phrases: ["make the jump and stun logic work together", "keep the character from doing two actions at once"]
ai_mistake: An AI may add separate flags for jumping and stun, then forget to check the stun flag on one jump path.
related: [game-loop, input-buffering, softlock]
sources:
  - title: "Game Programming Patterns: State"
    url: "https://gameprogrammingpatterns.com/state.html"
    supports: "Shows how conflicting character flags motivate finite state machines and how states and transitions handle game input."
  - title: "Wikipedia: Finite-state machine"
    url: "https://en.wikipedia.org/wiki/Finite-state_machine"
    supports: "Defines states, inputs, transitions, and the finite set of possible states."
status: reviewed
updated: 2026-12-15
---

## Explanation
A character controller can use an explicit state such as grounded or airborne to decide what a jump press does. It is like a turnstile that behaves differently when locked and unlocked. A permitted event can change the state, which changes how the next event is handled.

## Why it exists
The same input can call for a different response depending on what the game is already doing. With independent flags, the number of combinations grows, and some combinations may have no sensible behavior. Explicit transitions give each supported change a defined rule.

## Where the name comes from
State means the current condition, and machine describes the rules that process events and switch between conditions. A finite state machine has a limited set of states. The sources document those meanings. The history of the name is undocumented in them.

## When prompting AI
List the initial state, allowed transitions, and what triggers each one. Include an input to ignore and a case where two events happen in the same update. Say which event should take priority.
