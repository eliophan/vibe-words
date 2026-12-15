---
term: "netcode"
slug: "netcode"
fields: ["game-design", "backend-database"]
topics: ["multiplayer", "networking"]
level: "intermediate"
short_definition: "The code and rules that keep a multiplayer game working across connected machines."
example_prompt: "Review the netcode in MatchSync.cs for 100 ms round-trip latency and 2% packet loss. Report how quickly clients converge after a dropped update."
vague_phrases: ["fix how online matches sync", "make multiplayer work on a slow connection"]
ai_mistake: "An AI may increase bandwidth while leaving the client and server free to disagree about the result of an action."
related: ["tick-rate", "favor-the-shooter", "duping"]
sources:
  - title: "Wikipedia, Netcode"
    url: "https://en.wikipedia.org/wiki/Netcode"
    supports: "Defines the umbrella term and covers synchronization when clients experience network delay"
status: reviewed
updated: 2026-12-15
---

## Explanation
The game has to send actions and share the results while players see slightly different moments. It is like a shared document that keeps everyone's edits in sync across uneven connections.

## Why it exists
Machines receive messages late, receive them out of order, or miss them entirely. Netcode decides who owns each result and how other machines catch up without every action feeling slow.

## Where the name comes from
Netcode combines net, short for network, with code. The history of the shorthand is undocumented in the source.

## When prompting AI
Tell the AI the game type, who owns the state, and the latency, loss, and bandwidth conditions to test. Name the specific symptom you want to improve.
