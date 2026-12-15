---
title: "Measuring system performance"
slug: measuring-system-performance
summary: "Measure how long work takes, how much finishes, and where the system slows down."
level: intermediate
terms: ["latency", "throughput", "p95-p99-latency", "load-testing", "bottleneck", "profiling-performance"]
status: reviewed
updated: 2026-12-15
---

Start with the time for one request and the rate of finished work. Percentiles show where slow requests fall, and load testing makes those measurements under planned traffic. Use the results to locate a bottleneck, then profile the code in the affected part of the system.
