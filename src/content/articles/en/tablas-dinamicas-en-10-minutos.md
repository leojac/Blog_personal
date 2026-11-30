---
title: 'Pivot tables in 10 minutes'
description: 'Summarize thousands of rows without writing a single formula: create, sort and filter a pivot table step by step.'
date: 2026-03-16
category: excel
tags: [excel, pivot-tables, reports]
---

A pivot table turns thousands of rows into a summary you can rearrange with the mouse. It is the Excel tool with the best effort-to-result ratio.

## Prepare your data

To make it work well you need:

- A **header row** without merged cells.
- **One row per record** and one column per field.
- No completely empty rows or columns in the middle.

Turn the range into a table with `Ctrl + T`. That way the pivot table updates when you add rows.

## Create the pivot table

1. Select any cell in the table.
2. Go to **Insert → PivotTable**.
3. Drag **Product** to _Rows_, **Month** to _Columns_ and **Revenue** to _Values_.

## Three tweaks that change everything

| Tweak          | What it does                         |
| -------------- | ------------------------------------ |
| Field settings | Switch sum for average or count      |
| Show values as | See percentages of total or changes  |
| Slicers        | Filter with buttons instead of lists |

Practice with your own file: in ten minutes you will have your first report.
