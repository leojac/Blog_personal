---
title: 'Limpieza de datos con pandas: nulos, duplicados y tipos'
description: 'Una receta corta en Python para dejar un conjunto de datos listo para analizar antes de graficar o modelar.'
date: 2026-04-06
category: python
tags: [python, pandas, limpieza]
---

El 80 % del trabajo de análisis suele ser limpiar. Con pandas puedes convertir esa tarea en un script que repites cada vez que llegan datos nuevos.

## Carga y revisa

```python
import pandas as pd

ventas = pd.read_csv("ventas.csv")
print(ventas.info())
print(ventas.isna().sum())
```

`info()` te dice los tipos de cada columna y `isna().sum()` cuántos valores faltan.

## Corrige tipos y fechas

```python
ventas["fecha"] = pd.to_datetime(ventas["fecha"], errors="coerce")
ventas["ingreso"] = pd.to_numeric(ventas["ingreso"], errors="coerce")
```

Con `errors="coerce"` los valores imposibles se vuelven nulos en lugar de romper el script.

## Duplicados y nulos

```python
ventas = ventas.drop_duplicates()
ventas = ventas.dropna(subset=["fecha", "ingreso"])
ventas["region"] = ventas["region"].fillna("Sin región")
```

Decide caso por caso: **eliminar** una fila pierde información y **rellenar** puede inventarla. Anota siempre qué hiciste.

## Verifica el resultado

Termina con una comprobación rápida: que no queden nulos en las columnas clave y que las fechas estén en el rango esperado. Un `assert` al final del script evita sorpresas.
