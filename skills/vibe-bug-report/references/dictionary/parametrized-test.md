---
term: "parametrized test"
slug: parametrized-test
aliases: ["parameterized test", "data-driven test", "table-driven test", "pytest.mark.parametrize"]
fields: ["testing-debugging"]
topics: ["test-design", "automated-testing"]
level: intermediate
short_definition: "One test written once and run with several sets of inputs and expected results, each reported as its own case."
example_prompt: "Convert the 8 copy-pasted tests in tests/test_slug.py into one parametrized test with @pytest.mark.parametrize, with cases: empty string, spaces, unicode, 200 characters, leading dash. Each case needs an id."
vague_phrases:
  - "run the same test with different values"
  - "I have ten tests that only differ by the input"
  - "test many inputs without copy-pasting"
ai_mistake: "An AI loops over inputs inside one test, so the first failure stops the loop and the report does not say which input failed."
related: ["unit-test", "edge-case", "fixture", "property-based-test", "matcher"]
sources:
  - title: "pytest: How to parametrize fixtures and test functions"
    url: "https://docs.pytest.org/en/stable/how-to/parametrize.html"
    supports: "pytest.mark.parametrize defines multiple sets of arguments for a test function"
status: reviewed
updated: 2026-12-16
---

## Explanation
You write the test body once and give it a table of cases. The tool runs it once per row and reports each row as its own test.
It is like a recipe card with a table of quantities for 2, 4 or 8 people.

## Why it exists
Copy-pasted tests that differ in one value hide the differences and become expensive to change. Loops inside a test stop at the first failure and give vague reports.
A table keeps the logic in one place and makes every case visible and separately reported.

## Where the name comes from
A parameter is a value passed in. The test is parametrized because its inputs come in as parameters.
The cited pytest page documents the decorator but does not trace the word.

## Example
```python
import pytest

@pytest.mark.parametrize("text,expected", [
    ("Hello World", "hello-world"),
    ("  spaces  ", "spaces"),
    ("", ""),
])
def test_slug(text, expected):
    assert slugify(text) == expected
```

## When prompting AI
Give the table of cases yourself, or ask for edge cases to be listed first, and ask for readable ids per case.
Ask for one failing case to be shown so you can check that a failure names its row.
