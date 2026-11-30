---
title: 'Joins de SQL sin miedo'
description: 'INNER, LEFT y cuándo usar cada uno: una guía visual para combinar tablas sin perder filas por accidente.'
date: 2026-05-25
category: sql
tags: [sql, joins, bases-de-datos]
---

Un `JOIN` combina filas de dos tablas a partir de una columna en común. La duda de siempre es cuál usar; casi todo se resuelve con dos tipos.

## Las tablas del ejemplo

```sql
-- clientes(id, nombre)    pedidos(id, cliente_id, total)
```

## INNER JOIN: solo lo que coincide

```sql
SELECT c.nombre, p.total
FROM clientes AS c
INNER JOIN pedidos AS p ON p.cliente_id = c.id;
```

Devuelve únicamente clientes **con** pedidos. Si un cliente nunca compró, no aparece.

## LEFT JOIN: todo lo de la izquierda

```sql
SELECT c.nombre, COALESCE(SUM(p.total), 0) AS total_comprado
FROM clientes AS c
LEFT JOIN pedidos AS p ON p.cliente_id = c.id
GROUP BY c.nombre;
```

Conserva a todos los clientes y deja `NULL` donde no hay pedidos. `COALESCE` lo convierte en 0.

## Regla práctica

- ¿Solo te interesan los que tienen datos en **ambas** tablas? `INNER JOIN`.
- ¿Necesitas ver también a los que **no** tienen coincidencia? `LEFT JOIN`.

Cuando los números no cuadran, revisa primero si el `JOIN` duplicó o eliminó filas.
