---
title: 'Cleaning data with pandas: nulls, duplicates and types'
description: 'A short Python recipe to get a dataset ready for analysis before charting or modeling.'
date: 2026-04-06
category: python
tags: [python, pandas, cleaning]
---

Around 80% of analysis work is usually cleaning. With pandas you can turn that task into a script you rerun every time new data arrives.

## Load and inspect

```python
import pandas as pd

sales = pd.read_csv("sales.csv")
print(sales.info())
print(sales.isna().sum())
```

`info()` tells you the type of each column and `isna().sum()` how many values are missing.

## Fix types and dates

```python
sales["date"] = pd.to_datetime(sales["date"], errors="coerce")
sales["revenue"] = pd.to_numeric(sales["revenue"], errors="coerce")
```

With `errors="coerce"` impossible values become nulls instead of breaking the script.

## Duplicates and nulls

```python
sales = sales.drop_duplicates()
sales = sales.dropna(subset=["date", "revenue"])
sales["region"] = sales["region"].fillna("No region")
```

Decide case by case: **dropping** a row loses information and **filling** can invent it. Always write down what you did.

## Check the result

Finish with a quick check: no nulls left in key columns and dates inside the expected range. An `assert` at the end of the script avoids surprises.
