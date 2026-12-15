---
term: dataframe
slug: dataframe
aliases: [data frame, DataFrame, df]
fields: [ai-data-analysis, vibe-coding]
topics: [tabular-data, pandas]
level: beginner
short_definition: An in-memory table with labeled rows and columns, where each column can hold its own type of value.
example_prompt: "Load sales.csv into a pandas DataFrame, print df.dtypes and df.shape, and tell me which columns were read as text instead of numbers or dates before you do any analysis."
vague_phrases:
  - load my spreadsheet into python
  - put the csv into a table I can work with
  - read the excel file and look at it
ai_mistake: Asked to "analyze the file", an AI often loops over rows with plain Python lists and dictionaries, which is slow, and never checks the column types it got from the file.
related: [schema, join, data-cleaning]
english_example: "I loaded the export into a dataframe and found that the date column was read as plain text."
sources:
  - title: "pandas documentation: DataFrame"
    url: "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.html"
    supports: "definition as two-dimensional, size-mutable, potentially heterogeneous tabular data with labeled axes"
  - title: "R documentation: Data Frames"
    url: "https://stat.ethz.ch/R-manual/R-devel/library/base/html/data.frame.html"
    supports: "R data frames are tightly coupled collections of variables, used as the fundamental data structure by most of R's modeling software"
status: draft
updated: 2026-12-15
---

## Explanation
A dataframe is a table that lives in your program's memory.
Each column has a name and its own type, such as numbers, text or dates. Each row is one record.
Think of one sheet of a spreadsheet, but one you can filter, join and calculate on with code instead of by hand.

## Why it exists
Plain lists and dictionaries have no idea that a column of numbers belongs together.
Without a table structure, every program that reads a CSV must rebuild the same loops, type checks and label matching by hand.
A dataframe keeps the labels, the column types and the table operations in one object.
This also means a wrong guess about a type, such as a date read as text, hides inside the object until a calculation breaks.

## Where the name comes from
The name joins "data" and "frame", the idea of a frame that holds data in rows and columns.
The R documentation describes a data frame as a tightly coupled collection of variables.
The pandas documentation uses the name DataFrame for its main structure.
No source I opened documents who first chose the name or when, so its history is not documented here.

## Example
```python
import pandas as pd

df = pd.read_csv("sales.csv")
print(df.shape)   # rows, columns
print(df.dtypes)  # one type per column
```

## When prompting AI
Say "dataframe" and name the library (pandas, polars) and the file.
Ask the AI to print the shape and the column types first. Many silent errors begin with a column read as the wrong type.
Add the check that shows you are done, such as "row count equals the number of lines in the CSV minus the header".
