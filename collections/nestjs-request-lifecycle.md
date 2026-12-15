---
title: "The NestJS request lifecycle"
slug: "nestjs-request-lifecycle"
summary: "Where NestJS runs shared request steps, permission checks, validation, and error handling."
level: "intermediate"
terms: ["middleware", "guard-nestjs", "interceptor-nestjs", "pipe-nestjs", "exception-filter-nestjs"]
status: reviewed
updated: 2026-12-15
---

Follow a request from shared setup through the decision to allow the handler to run. An interceptor wraps the work that follows, and pipes prepare arguments for the handler. An exception filter can turn a failure into a response.
