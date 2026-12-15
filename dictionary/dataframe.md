---
term: dataframe
slug: dataframe
aliases: [data frame]
fields: [ai-data-analysis, vibe-coding]
topics: [tabular-data, pandas]
level: beginner
short_definition: A table-like data structure with named columns whose values may have different types from column to column.
example_prompt: "Load sales.csv into a pandas DataFrame. Report its row count, check amount for non-numeric values and order_date for invalid dates, and list the problem rows before calculating any totals."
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
    supports: "defines a two-dimensional table with labeled axes and potentially different column types"
  - title: "Apache Spark documentation: DataFrame"
    url: "https://spark.apache.org/docs/latest/api/python/reference/pyspark.sql/api/pyspark.sql.DataFrame.html"
    supports: "defines Spark DataFrame as a distributed collection grouped into named columns"
status: reviewed
updated: 2026-12-16
---

## Explanation
A dataframe holds records in rows and named fields in columns. In pandas the rows have labels too.
One column might hold prices and another might hold dates.
Think of a spreadsheet you can filter, join and calculate on with code.

## Why it exists
When a CSV becomes a list of records, each operation has to know how to find and interpret the fields it needs.
A dataframe provides a shared structure for selecting columns, matching labels and applying operations across rows.
Check the types after loading because a date or number can still be read as text.

## Where the name comes from
"Data" names the values and "frame" describes the structure that holds them in rows and columns.
The history of the name is undocumented in these sources.

## Example
```python
import pandas as pd

df = pd.read_csv("sales.csv")
print(df.shape)   # rows, columns
print(df.dtypes)  # one type per column
```

## When prompting AI
Name the library and input file, then ask the AI to report the shape and check the expected column types.
If the import has an expected record count, compare the parsed row count with it. A quoted CSV field can span several lines.
