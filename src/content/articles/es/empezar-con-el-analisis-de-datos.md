---
title: 'Empezar con el análisis de datos: menos datos, mejores decisiones'
description: 'Tener muchísima información no siempre es mejor. Aprende a quedarte solo con los datos que responden tu pregunta.'
date: 2026-03-02
category: excel
tags: [fundamentos, excel, decisiones]
---

Cuando empiezas a analizar datos es tentador juntar todo lo que puedas: más columnas, más años, más fuentes. Pero **más información no siempre significa mejores decisiones**. Lo importante es que los datos respondan una pregunta concreta.

## Empieza por la pregunta

Antes de abrir Excel, escribe en una frase qué quieres saber. Por ejemplo: _¿qué producto deja más margen cada mes?_ Esa frase te dice qué columnas necesitas y cuáles puedes ignorar.

## Un flujo mínimo

1. **Define la pregunta** y la decisión que dependerá de la respuesta.
2. **Reúne solo lo necesario**: fecha, producto, ventas y costo bastan para el ejemplo anterior.
3. **Limpia**: quita duplicados, revisa celdas vacías y unifica formatos de fecha.
4. **Resume** con una tabla dinámica o un par de fórmulas.
5. **Comunica** el resultado con una gráfica simple y una conclusión de una línea.

## Un ejemplo en fórmulas

Para calcular el margen por producto sin tablas dinámicas:

```text
=SUMAR.SI(Ventas[Producto]; A2; Ventas[Ingreso]) - SUMAR.SI(Ventas[Producto]; A2; Ventas[Costo])
```

Si la respuesta te sorprende, vuelve a revisar los datos antes de celebrar: casi siempre hay una fila duplicada o un formato roto.

## Lo que sigue

En los siguientes artículos vemos tablas dinámicas, limpieza con Python y un primer modelo de predicción. Todo parte de lo mismo: una buena pregunta y datos limpios.
