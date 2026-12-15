---
term: "monkeypatch"
slug: monkeypatch
aliases: ["monkey patch", "monkeypatching"]
fields: ["testing-debugging", "backend-database"]
topics: ["test-isolation", "python"]
level: intermediate
short_definition: "Temporarily replacing an attribute, dictionary item or environment variable during a test, and restoring it when the test ends."
example_prompt: "In tests/test_config.py, use pytest's monkeypatch fixture to set the env var API_URL to http://localhost:9999 and replace requests.get with a function that returns a 200 fake response. Nothing should leak into other tests."
vague_phrases:
  - "change this setting just for the test"
  - "replace this function in the test only"
  - "fake the environment variable in a test"
ai_mistake: "An AI changes a global value directly in a test and does not restore it, so later tests see the changed value."
related: ["test-double", "mock-test", "stub-test", "environment-variable", "test-isolation", "fixture"]
sources:
  - title: "pytest: How to monkeypatch/mock modules and environments"
    url: "https://docs.pytest.org/en/stable/how-to/monkeypatch.html"
    supports: "monkeypatch fixture safely sets or deletes an attribute, dictionary item or environment variable, or modifies sys.path, for code that depends on global settings or cannot easily be tested"
status: reviewed
updated: 2026-12-16
---

## Explanation
You swap one thing for another while a test runs, such as a function, a setting or an environment variable. When the test ends, the original comes back automatically.
It is like borrowing a neighbour's tool and returning it before they notice.

## Why it exists
Some code reads global state or calls things you do not want in a test, such as the network or the clock. Editing that state by hand leaks into later tests.
A tool that undoes every change keeps tests isolated while still letting you control the code's surroundings.

## Where the name comes from
The pytest page uses "monkeypatch" for a fixture that patches and mocks. The page does not explain where the word comes from.

## When prompting AI
Name what to replace and with what, and say it must be restored after the test.
Use it for small, local replacements; for larger doubles ask for a test double or a fake instead.
