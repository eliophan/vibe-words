---
term: row-level security
slug: row-level-security
aliases: [RLS, row security policy, row security policies]
fields: [security, backend-database]
topics: [access-control, databases]
level: intermediate
short_definition: A database feature where policies decide, per user, which rows of a table each query may read, insert, update, or delete.
example_prompt: "Enable row-level security on the logs table and add policies so a signed-in user can select and insert only rows where user_id = (select auth.uid()). Write the migration so it can run twice, and add a test that user A cannot read user B's logs."
vague_phrases:
  - users should only see their own data
  - make sure nobody can read other people's rows
  - the policy already exists error when I run the SQL again
ai_mistake: When queries return no rows after RLS is turned on, an AI often disables RLS or moves the secret service key into the browser to make the data appear, which lets anyone read every row.
related: [authorization, least-privilege, broken-access-control, authentication, migration]
english_example: "Row-level security means the browser can query the orders table directly but only ever gets its own orders back."
sources:
  - title: "PostgreSQL Documentation: Row Security Policies"
    url: "https://www.postgresql.org/docs/current/ddl-rowsecurity.html"
    supports: "definition, also known as Row-Level Security, default deny when no policy exists, owner and superuser bypass, separate control of visible and modified rows, and policy names unique per table"
  - title: "Supabase Docs: Row Level Security"
    url: "https://supabase.com/docs/guides/database/postgres/row-level-security"
    supports: "enable RLS on every table in an exposed schema, no data through the API with a publishable key until policies exist, auth.uid() in policies, and secret keys that bypass RLS must stay out of the browser"
  - title: "PostgreSQL Documentation: DROP POLICY"
    url: "https://www.postgresql.org/docs/current/sql-droppolicy.html"
    supports: "DROP POLICY IF EXISTS does not throw an error when the policy is missing"
updated: 2026-12-17
---

## Explanation
Normal database permissions decide whether a user may use a table at all. Row-level security goes further: a policy decides which rows inside the table that user may see or change.
It is like a shared filing cabinet where every folder has an owner's name, and the lock only opens the folders with your name on them.
A policy works like an extra condition the database adds to every query. A separate condition can check rows that are being inserted or updated, so a user cannot write a row that belongs to someone else.

## Why it exists
Many apps keep every user's data in one table. If access is checked only in the app code, one forgotten check in one endpoint exposes everyone's rows.
The problem grows when the browser talks to the database directly, as with Supabase. A table in an exposed schema without RLS can be read and written by any role that has a grant on it, so the browser could read any row.
Row-level security moves the rule into the database itself, so every query path obeys it, including ones the app developer forgot about.

## Where the name comes from
The name describes where the check happens. Ordinary permissions work at the level of a whole table; these policies work at the level of each row. PostgreSQL calls them row security policies and notes the feature is also known as Row-Level Security.

## Example
With RLS turned on and no policy yet, PostgreSQL denies everything: no rows are visible and none can be changed. This is why an app often shows empty lists right after RLS is enabled.
Each policy name must be unique per table, so running the same `create policy "Users can view their own logs" on logs ...` a second time fails because the policy already exists. A migration that can run twice drops it first with `drop policy if exists`.

## When prompting AI
Name the table, the operations (select, insert, update, delete), and the exact ownership rule, such as `user_id = (select auth.uid())`. Ask for a test that signs in as two different users and proves one cannot read or change the other's rows. Say that the secret service key stays on the server, because it bypasses row-level security.
