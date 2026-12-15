---
title: Evolving and managing data
slug: evolving-and-managing-data
summary: How to evolve database structure, load starting records, hide deleted rows, and group related writes.
level: beginner
terms: [schema, migration, seed-data, soft-delete, transaction]
status: reviewed
updated: 2026-12-15
---

Once a database exists, real apps have to change it and care for the records inside without breaking production.
Start from the table blueprint (schema), then learn how to evolve that structure across environments with versioned scripts (migration).
Fill a fresh database with predictable starting records (seed data), and choose when to hide removed rows instead of erasing them permanently (soft delete).
Finish with transactions, which let related database writes commit together or roll back together.
