---
term: "frame budget"
slug: frame-budget
aliases: ["frame pacing", "16.6ms budget", "frame time"]
fields: [game-design, frontend-ui]
topics: [performance, rendering, profiling]
level: beginner
short_definition: "The strict millisecond ceiling available to finish all CPU and GPU work for one frame—16.67 ms at 60 FPS or 8.33 ms at 120 FPS."
example_prompt: "Profile the combat scene against a 16.6ms frame budget (60 FPS), breaking down CPU script, physics, shadows, and post-processing milliseconds, and fix the largest bottleneck first."
vague_phrases:
  - "the game averages 60 FPS on paper yet still feels choppy and stutters"
  - "how many milliseconds do we actually have to render each frame smoothly"
  - "allocate millisecond limits to lighting, physics, UI, and post-processing"
ai_mistake: "An AI optimizes average FPS instead of worst-case frame time (99th percentile) and frame pacing, leaving noticeable hitching whenever a single frame spikes past 16.6 ms."
related: [frame-rate, profiling-performance, draw-call-batching, shader-caching]
sources:
  - title: "MDN Web Docs — Animation performance and frame rate"
    url: "https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Animation_performance_and_frame_rate"
    supports: "Maintaining smooth 60 FPS animation requires completing all per-frame update and rendering work within roughly 16.6 milliseconds per frame."
updated: 2026-12-16
---

## Explanation
A frame budget is the exact slice of wall-clock time your engine has to simulate, draw, and present one frame before the monitor refreshes—16.67 ms for 60 FPS, 33.33 ms for 30 FPS, or 8.33 ms for 120 FPS. Keeping frame times steady (consistent frame pacing) matters even more than peak FPS: a rock-solid 16 ms every frame feels silky smooth, whereas alternating 10 ms and 25 ms frames feels visibly stuttery. Think of a restaurant kitchen that must plate every order in under 15 minutes—if one dish takes 35 minutes, the whole dining room stalls.

## Why it exists
Measuring in milliseconds (linear) rather than FPS (non-linear) shows the true cost of every feature: a 4 ms shadow pass costs 24% of a 60 FPS budget regardless of where the rest of the frame sits.

## Where the name comes from
Frame is one rendered screen image, and budget treats those milliseconds like finite money divided across subsystems.

## When prompting AI
State your target frame budget in milliseconds (such as `<= 16.6 ms` on target hardware), ask for per-pass millisecond timings (not just FPS), and focus on eliminating 99th-percentile frame-time spikes first.
