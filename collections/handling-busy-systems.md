---
title: "Handling busy systems"
slug: handling-busy-systems
summary: "Control how work arrives and decide how to add capacity when demand grows."
level: intermediate
terms: ["debounce", "throttle-events", "rate-limiting", "backpressure", "vertical-scaling", "horizontal-scaling", "load-balancer"]
status: reviewed
updated: 2026-12-15
---

Start with the events that trigger work and decide how often the work should run. At the service boundary, rate limiting sets an allowance and backpressure lets a busy receiver slow its sender. Then compare adding resources to one instance with adding instances and distributing requests across them.
