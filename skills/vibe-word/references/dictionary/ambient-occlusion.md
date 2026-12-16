---
term: "ambient occlusion"
slug: ambient-occlusion
aliases: ["AO", "baked AO", "specular occlusion", "micro-shadowing"]
fields: [game-design, ai-image-video]
topics: [lighting, shadows, materials]
level: beginner
short_definition: "A shading technique that darkens crevices, corners, and tight contact areas where surrounding geometry blocks ambient indirect light."
example_prompt: "Bake an ambient occlusion map for the brick wall and character armor, and multiply it against indirect lighting only so direct sunlight is not artificially darkened."
vague_phrases:
  - "corners where walls meet the floor look too bright and flat"
  - "add subtle contact darkening in cracks, folds, and crevices"
  - "objects look like they are floating instead of sitting firmly on the floor"
ai_mistake: "An AI multiplies ambient occlusion over direct sunlight as well as ambient light, leaving dark dirty smudges inside brightly lit areas."
related: [ssao, global-illumination, shadow-map, pbr]
sources:
  - title: "LearnOpenGL — SSAO (Ambient occlusion)"
    url: "https://learnopengl.com/Advanced-Lighting/SSAO"
    supports: "Ambient occlusion approximates indirect lighting by darkening creases, holes, and closely adjacent surfaces where surrounding geometry blocks incoming ambient rays."
  - title: "Khronos glTF 2.0 Specification — Materials"
    url: "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html"
    supports: "Materials support an occlusionTexture channel encoding baked ambient occlusion to attenuate indirect ambient lighting."
updated: 2026-12-16
---

## Explanation
Ambient occlusion (AO) estimates how exposed each point on a surface is to surrounding indirect light, gently darkening tight corners, creases, holes, and contact points where nearby geometry blocks incoming light. Think of cupping your hands slightly around a coin on a table: even under diffuse room light with no harsh shadow, the narrow crease under your fingers turns noticeably darker.

## Why it exists
Fast real-time ambient light treats every surface as equally open to the sky, which makes creases and where objects touch the floor look unnaturally bright and disconnected. Adding AO restores the subtle grounding cues human eyes rely on to read 3D depth and contact.

## Where the name comes from
Ambient refers to diffuse surrounding light from all directions, and occlusion means blocking or obstructing that light.

## When prompting AI
Clarify whether you want baked AO textures (for static surface crevices like cloth folds or bolts), real-time screen-space AO (SSAO/GTAO for dynamic contact), or both—and remind the AI to apply AO to ambient/indirect light rather than direct sun or lamp light.
