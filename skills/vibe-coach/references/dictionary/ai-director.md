---
term: "AI director"
slug: "ai-director"
fields: ["game-design"]
topics: ["dynamic-difficulty", "encounter-design"]
level: "intermediate"
short_definition: "A game system that adjusts the timing or intensity of events based on how play is unfolding."
example_prompt: "Build an AI director in EncounterPacer.cs. After 20 seconds above 0.8 stress, pause new enemy waves for at least 12 seconds."
vague_phrases: ["let the game pace its own enemy waves", "give players a break after heavy combat"]
ai_mistake: "An AI may spawn more enemies whenever stress rises, turning a peak into unbroken pressure."
related: ["rubber-banding-racing", "spawn-point"]
sources:
  - title: "Mike Booth, The AI Systems of Left 4 Dead"
    url: "https://cdn.cloudflare.steamstatic.com/apps/valve/2009/ai_systems_of_l4d_mike_booth.pdf"
    supports: "Documents the AI Director, its estimates of survivor intensity, and its pacing controls"
status: reviewed
updated: 2026-12-15
---

## Explanation
The system estimates how much pressure players are under and controls when another threat appears. It works like a stage manager who waits for one action to finish before giving the next cue.

## Why it exists
Fixed schedules assume teams move and fight at the same pace. Real teams arrive at the same room with different health, equipment, and recent pressure, so fixed events can cluster or go quiet at the wrong times.

## Where the name comes from
AI describes the program making pacing decisions. Director describes the job of arranging when events happen. Mike Booth documents Valve's use of the name for Left 4 Dead.

## When prompting AI
Provide the signals the system can observe, the events it may control, and the bounds on each adjustment. Test both a struggling team and a fast team.
