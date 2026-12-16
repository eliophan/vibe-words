---
term: "image-based lighting"
slug: image-based-lighting
aliases: ["IBL", "HDRI lighting", "sky light", "environment lighting"]
fields: [game-design, ai-image-video]
topics: [lighting, rendering, 3d-graphics]
level: intermediate
short_definition: "Lighting a 3D scene by treating a surrounding high-dynamic-range environment image as a 360-degree light source for diffuse and specular reflections."
example_prompt: "Replace the flat ambient fill with image-based lighting using an overcast HDRI environment map so metallic surfaces reflect the sky and shadows pick up cool sky tint."
vague_phrases:
  - "light the scene using a 360-degree sky photo"
  - "metals look black or plastic because there is nothing around them to reflect"
  - "use an HDRI dome to light the 3D scene naturally"
ai_mistake: "An AI uses a low-dynamic-range image or skips environment lighting altogether, leaving metallic PBR materials dark and flat."
related: [global-illumination, pbr, light-probe]
sources:
  - title: "LearnOpenGL — Diffuse irradiance (IBL)"
    url: "https://learnopengl.com/PBR/IBL/Diffuse-irradiance"
    supports: "Image-based lighting treats the surrounding environment as one big light source, typically stored in a high-dynamic-range cubemap or equirectangular map."
updated: 2026-12-16
---

## Explanation
Image-based lighting (IBL) wraps a 360-degree high-dynamic-range image (HDRI) around a scene and treats every bright pixel—the sun, sky, clouds, or studio softboxes—as a light source shining inward. Diffuse surfaces sample blurred irradiance from the environment, while glossy and metallic surfaces reflect it sharply. Think of placing a chrome ball inside a painted planetarium dome: every color and bright spot on the dome immediately lights and reflects off the ball.

## Why it exists
Real-world outdoor and studio lighting comes from every direction at once, not just two or three point lamps. Manually recreating a full sky and horizon with discrete lights is tedious and still leaves mirrors and metals with nothing realistic to reflect. An HDR environment map captures both overall illumination and rich reflections in one asset.

## Where the name comes from
Image-based describes using an image (a captured or rendered environment map) as the data source for lighting instead of analytic light shapes alone.

## When prompting AI
Specify that the environment map should be HDR (`.hdr` or `.exr`), state whether it should drive both diffuse irradiance and specular reflections, and give the desired rotation and intensity so shadows match your main directional sun light.
