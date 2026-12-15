---
title: "Moving data in Node.js"
slug: "moving-data-in-node"
summary: "How Node.js keeps serving work while it processes or transfers data."
level: "intermediate"
terms: ["non-blocking-io", "worker-thread", "buffer-io", "stream-io", "websocket"]
status: reviewed
updated: 2026-12-15
---

Start with work that waits for I/O, then see what changes when a calculation needs another thread. Buffers and streams show where the bytes go while work is in flight. WebSocket gives an example of a connection where data can keep arriving from either end.
