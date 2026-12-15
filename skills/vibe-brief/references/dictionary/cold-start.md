---
term: "cold start"
slug: cold-start
aliases: ["serverless cold start"]
fields: [deploy-ops, backend-database, testing-debugging, vibe-coding]
topics: [cloud, latency, performance]
level: intermediate
short_definition: "The extra delay on a serverless request when the provider must boot a fresh runtime and run initialization code from scratch."
example_prompt: "Measure p99 cold start latency on our AWS Lambda checkout handler and strip unused SDK imports outside the handler to stay under 300ms."
vague_phrases:
  - "why the first request after idle time takes 2 seconds instead of 50ms"
  - "slow startup delay on serverless functions when no warm instance is ready"
  - "first-hit lag on Lambda or Vercel functions"
ai_mistake: "An AI imports heavy unused libraries or builds slow database fixtures inside module top-level code, inflating every new instance boot time."
related: [serverless, latency, p95-p99-latency]
sources:
  - title: "AWS Lambda Developer Guide: Understanding the Lambda execution environment lifecycle"
    url: "https://docs.aws.amazon.com/lambda/latest/dg/lambda-runtime-environment.html"
    supports: "Latency added when downloading code, bootstrapping the runtime, and running static initialization for a fresh execution environment ('cold start', vs reused 'warm start'); ranges from <100 ms to >1 s, occurs typically <1% of invocations, and can be reduced via Provisioned Concurrency or slim static initialization."
updated: 2026-12-16
---

## Explanation
A cold start is the extra startup delay when a request hits a serverless function and no warm execution environment is waiting, forcing the provider to download your bundle, start the runtime, and run static initialization code before invoking your handler. Think of starting a car parked outdoors on a freezing morning versus tapping the pedal on an engine already idling in the driveway ("warm start"): the trip afterward runs at normal speed, while that first ignition takes noticeably longer. On AWS Lambda, cold starts commonly range from under 100 milliseconds to over a second depending on runtime and bundle size.

## Why it exists
Keeping idle containers warm for every dormant function across millions of low-traffic endpoints would waste cloud memory and defeat scale-to-zero economics. Platforms therefore freeze or tear down idle environments after inactivity, so the next spike or infrequent call pays a fresh boot penalty.

## Where the name comes from
Borrows the everyday mechanical phrase for starting an unheated engine from rest, contrasted directly with a "warm start" when a retained runtime handles the next invocation.

## When prompting AI
Ask the AI to trim heavy module-scope imports and bundle size, reuse clients initialized once outside the handler (`S3Client`, poolers) without blocking on unused work, and mention whether latency-critical routes justify provisioned concurrency or moving off scale-to-zero functions.
