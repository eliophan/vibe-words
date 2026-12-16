---
term: "importance sampling"
slug: importance-sampling
aliases: ["blue noise sampling", "Monte Carlo sampling"]
fields: [game-design]
topics: [rendering, lighting, shaders]
level: advanced
short_definition: "Concentrating random ray samples toward directions or light sources that contribute the most brightness so ray-traced lighting converges faster with less noise."
example_prompt: "Use cosine-weighted importance sampling for diffuse bounces and blue noise dithering per pixel so 2-sample indirect lighting converges cleanly for the denoiser."
vague_phrases:
  - "ray tracing wastes most of its rays hitting dark walls instead of bright lights"
  - "reduce grainy variance in Monte Carlo lighting without firing more rays"
  - "spread low-sample noise evenly instead of clumping into blotchy patterns"
ai_mistake: "An AI samples hemisphere directions uniformly at random in a custom path tracer, wasting most rays on low-contribution directions and requiring 10x more samples to look clean."
related: [path-tracing, denoising, ray-tracing, global-illumination]
sources:
  - title: "Wikipedia — Importance sampling"
    url: "https://en.wikipedia.org/wiki/Importance_sampling"
    supports: "Importance sampling reduces Monte Carlo variance by drawing samples preferentially from regions that contribute most to the integral, weighted to stay unbiased."
updated: 2026-12-16
---

## Explanation
Importance sampling biases random ray directions toward the brightest light sources or strongest glossy reflection lobes—then divides out that bias mathematically—so almost every ray carries useful illumination data instead of hitting empty darkness. Pairing it with blue noise sampling distributes the remaining error evenly across neighboring pixels where a denoiser can erase it easily. Think of surveying city traffic by putting more counters on busy highways and adjusting the average, rather than placing most counters on empty dead-end alleys.

## Why it exists
Uniform random sampling wastes the vast majority of rays in a complex scene, leaving bright "fireflies" and heavy noise that take hundreds of samples to average away. Directing samples where light energy actually lives drastically cuts noise at the same GPU cost.

## Where the name comes from
Named from statistics: sampling more densely in regions of higher "importance" (larger contribution to the final result).

## When prompting AI
Name the distribution you want sampled (cosine-weighted hemisphere for diffuse, GGX for glossy PBR, or direct light/environment-map importance sampling) and ask for blue noise per-pixel offsets so low-sample noise stays high-frequency and denoiser-friendly.
