---
title: 'Your first regression model with scikit-learn'
description: 'Train, evaluate and interpret a linear regression model on a small dataset, without heavy math.'
date: 2026-05-11
category: machine-learning
tags: [machine-learning, scikit-learn, regression]
---

A regression model predicts a number from other data: a house price from its size, tomorrow's sales from yesterday's. It is the best first step into machine learning.

## Split training and test data

Never evaluate a model on the same data you trained it with:

```python
from sklearn.model_selection import train_test_split

X = data[["area", "rooms"]]
y = data["price"]
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
```

## Train and predict

```python
from sklearn.linear_model import LinearRegression

model = LinearRegression()
model.fit(X_train, y_train)
predictions = model.predict(X_test)
```

## Evaluate with two metrics

```python
from sklearn.metrics import mean_absolute_error, r2_score

print("Mean error:", mean_absolute_error(y_test, predictions))
print("R²:", r2_score(y_test, predictions))
```

- The **mean absolute error** tells you how wrong the model is, in the same units as the price.
- **R²** shows how much of the variation the model explains; close to 1 is better, close to 0 is almost random.

## Before trusting it

Compare it against a simple baseline, such as always predicting the average. If your model does not beat it by a clear margin, it does not add anything yet.
