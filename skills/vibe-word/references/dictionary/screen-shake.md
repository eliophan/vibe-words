---
term: "screen shake"
slug: screen-shake
aliases: ["camera shake", "camera trauma", "impact shake"]
fields: [game-design]
topics: [game-feel, camera, vfx]
level: beginner
short_definition: "Brief, decaying procedural camera jolt using smooth Perlin noise and trauma falloff to communicate explosions, heavy footsteps, and recoil without causing motion sickness."
example_prompt: "Implement trauma-based screen shake using Perlin noise on rotational pitch/yaw/roll (trauma squared, decaying in 0.35s) with distance attenuation from explosions and an accessibility slider from 0% to 100%."
vague_phrases:
  - "jolt the camera slightly when explosions go off or big bosses stomp"
  - "random camera jitter feels choppy and gives players motion sickness"
  - "smooth trauma-based camera shake that fades out cleanly"
ai_mistake: "An AI adds raw `Math.random()` position offsets every frame without trauma decay or rotational noise, producing harsh, nauseating jitter that ignores frame-rate independence."
related: [hitstop, camera-look-ahead, squash-and-stretch]
sources:
  - title: "Wikipedia — Game feel"
    url: "https://en.wikipedia.org/wiki/Game_feel"
    supports: "Camera feedback such as screen shake reinforces physical weight and kinetic impact as a core element of game feel."
updated: 2026-12-16
---

## Explanation
Screen shake briefly jolts the camera's rotation and position when an explosion blasts nearby, a heavy weapon fires, or a giant lands—then decays smoothly back to rest. Good implementations accumulate a `trauma` value (0 to 1), square or cube it for punchy falloff, and drive the offset with smooth Perlin noise rather than jagged random jumps. Think of feeling a heavy truck rumble past a house: the window vibrates smoothly for a heartbeat and settles back down.

## Why it exists
Purely visual explosions without camera reaction feel oddly detached, like watching fireworks on mute. Controlled, decaying camera shake connects world energy directly to the player's viewpoint.

## Where the name comes from
Literally shaking the camera/screen in response to in-game impact.

## When prompting AI
Ask for trauma-squared Perlin-noise shake (preferring small rotational pitch/yaw/roll over harsh linear translation), attenuate intensity by distance from the blast, keep it frame-rate independent, and always include a settings toggle or intensity slider for accessibility.
