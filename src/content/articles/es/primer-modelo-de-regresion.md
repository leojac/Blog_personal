---
title: 'Tu primer modelo de regresión con scikit-learn'
description: 'Entrena, evalúa y interpreta un modelo de regresión lineal con un conjunto de datos pequeño, sin matemáticas pesadas.'
date: 2026-05-11
category: machine-learning
tags: [machine-learning, scikit-learn, regresion]
---

Un modelo de regresión predice un número a partir de otros datos: el precio de una casa según sus metros, las ventas de mañana según las de ayer. Es el mejor primer paso en machine learning.

## Separa entrenamiento y prueba

Nunca evalúes un modelo con los mismos datos con los que lo entrenaste:

```python
from sklearn.model_selection import train_test_split

X = datos[["metros", "habitaciones"]]
y = datos["precio"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
```

## Entrena y predice

```python
from sklearn.linear_model import LinearRegression

modelo = LinearRegression()
modelo.fit(X_train, y_train)
predicciones = modelo.predict(X_test)
```

## Evalúa con dos métricas

```python
from sklearn.metrics import mean_absolute_error, r2_score

print("Error medio:", mean_absolute_error(y_test, predicciones))
print("R²:", r2_score(y_test, predicciones))
```

- El **error medio absoluto** te dice cuánto se equivoca el modelo, en las mismas unidades del precio.
- **R²** indica qué parte de la variación explica el modelo; cerca de 1 es mejor, cerca de 0 es casi azar.

## Antes de confiar en él

Compáralo con una línea base simple, como predecir siempre el promedio. Si tu modelo no la supera por bastante, todavía no aporta nada.
