---
term: "normal map"
slug: normal-map
aliases: ["normal maps", "normal mapping", "detail normal map", "bump mapping"]
fields: [game-design, ai-image-video]
topics: [materials, textures, 3d-graphics]
level: beginner
short_definition: "A texture storing per-pixel surface tilt directions in tangent space so flat, low-polygon geometry reacts to light as if it had fine bumps and grooves."
example_prompt: "Apply a tangent-space normal map and a tiled detail normal map to the brick wall mesh so mortar grooves catch raking sunlight without increasing the triangle count."
vague_phrases:
  - "the purple-blue texture that adds fake 3D bumps and scratches to a flat surface"
  - "make a low-poly wall look detailed and bumpy under moving lights"
  - "lighting looks inverted on the bumps because the green channel is flipped"
ai_mistake: "An AI loads a normal map in sRGB instead of linear space or mixes OpenGL (+Y) and DirectX (-Y) green-channel conventions, making dents look like bumps."
related: [pbr, roughness-map, displacement-mapping, parallax-occlusion-mapping]
sources:
  - title: "LearnOpenGL — Normal Mapping"
    url: "https://learnopengl.com/Advanced-Lighting/Normal-Mapping"
    supports: "Normal maps store per-fragment surface normal vectors in tangent space (appearing mostly bluish-purple) to perturb lighting calculations and simulate fine surface detail on low-polygon meshes."
  - title: "Khronos glTF 2.0 Specification — Materials"
    url: "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html"
    supports: "glTF materials use a tangent-space normalTexture encoded in linear RGB to perturb surface normals during shading."
updated: 2026-12-16
---

## Explanation
A normal map is a bluish-purple texture whose RGB channels encode tiny per-pixel surface tilt directions (normals) relative to the flat polygon beneath them. When light hits the mesh, the shader uses those tilted directions instead of the flat triangle normal, making scratches, fabric weave, and brick mortar catch highlights and shadows realistically. Think of embossing a pattern into thin foil: even from a single sheet, the angled facets catch the light differently.

## Why it exists
Modeling every pore, stitch, or brick crack with actual 3D triangles would require millions of polygons per asset and choke real-time frame rates. Perturbing the shading normals in a 2D texture delivers rich surface micro-detail at almost zero geometry cost.

## Where the name comes from
In geometry, a normal is a vector perpendicular to a surface; a normal map maps those perpendicular vectors across a 2D texture.

## When prompting AI
Specify linear color space (never sRGB), state whether your engine expects OpenGL (+Y up) or DirectX (-Y up) green channel orientation, and mention if you need a tiled detail normal map for close-up micro-grain.
