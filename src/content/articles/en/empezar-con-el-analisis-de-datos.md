---
title: 'Getting started with data analysis: less data, better decisions'
description: 'Having tons of information is not always better. Learn to keep only the data that answers your question.'
date: 2026-03-02
category: excel
tags: [basics, excel, decisions]
---

When you start analyzing data it is tempting to gather everything you can: more columns, more years, more sources. But **more information does not always mean better decisions**. What matters is that the data answers a specific question.

## Start with the question

Before opening Excel, write down in one sentence what you want to know. For example: _which product earns the highest margin each month?_ That sentence tells you which columns you need and which ones you can ignore.

## A minimal workflow

1. **Define the question** and the decision that depends on the answer.
2. **Gather only what you need**: date, product, sales and cost are enough for the example above.
3. **Clean up**: remove duplicates, check empty cells and unify date formats.
4. **Summarize** with a pivot table or a couple of formulas.
5. **Communicate** the result with a simple chart and a one-line conclusion.

## An example with formulas

To compute the margin per product without pivot tables:

```text
=SUMIF(Sales[Product], A2, Sales[Revenue]) - SUMIF(Sales[Product], A2, Sales[Cost])
```

If the answer surprises you, check the data again before celebrating: there is almost always a duplicated row or a broken format.

## What comes next

In the following articles we cover pivot tables, cleaning with Python and a first prediction model. It all starts from the same place: a good question and clean data.
