---
title: "Organizing a NestJS feature"
slug: "organizing-a-nestjs-feature"
summary: "How NestJS registers feature code, supplies dependencies, and defines request data."
level: "beginner"
terms: ["decorator-nestjs", "module-nestjs", "provider-nestjs", "controller-nestjs", "dto"]
status: reviewed
updated: 2026-12-15
---

Decorators tell Nest how to use your code. Start there, then see how a module groups that code and provides the dependencies a controller will call. End with the DTOs that define the data crossing the controller's boundary.
