---
title: "Deciding what to optimize"
slug: deciding-what-to-optimize
summary: "Use growth estimates and runtime measurements to choose and check a performance change."
level: intermediate
terms: ["premature-optimization", "big-o-notation", "benchmark-performance", "profiling-performance", "memory-leak"]
status: reviewed
updated: 2026-12-15
---

Start by deciding what evidence would justify a performance change. Big O describes how work grows and a benchmark measures a concrete case. Use profiling to investigate the measured cost, then apply that approach to a memory leak by checking what stays allocated.
