---
title: "Modeling values in TypeScript"
slug: "modeling-typescript-values"
summary: "How to represent alternatives, check incoming data, and reuse type information."
level: "intermediate"
terms: ["union-type", "discriminated-union", "type-narrowing", "type-guard", "unknown-typescript", "any-typescript", "generics", "utility-types"]
status: reviewed
updated: 2026-12-15
---

Start by describing the possible values and giving each state a label. Narrowing and guards show how a check lets TypeScript identify the current case. Compare the types for inputs with missing type information, then use generics and utility types to keep what you know as types are reused.
