# 03 — RIVON REVIEW (Registro de Tarjetas NFC)

## Qué es
RIVON vende tarjetas NFC físicas (chips de 5+ años de duración) preconfiguradas con el enlace de Google Reseñas o red social del negocio.

> **Importante:** Este módulo **NO** es un panel de lectura de reseñas. Es un **registro administrativo manual** de ventas de tarjetas NFC.

## Vista en Core (`/core/review`)
- **Color de acento:** Ámbar (`#F5B041`).
- **Encabezado:** Título *RIVON Review — Registro de ventas NFC* + botón primario `+ Registrar venta`.
- **Métricas rápidas:** Total de tarjetas vendidas y total de clientes registrados.
- **Tabla / Lista de ventas:**
  - Columnas: *Nombre del negocio / cliente*, *Cantidad de tarjetas*, *Tipo de enlace* (`Google Reseñas` o `Red Social`), *URL destino*, *Fecha* y acción de eliminar/editar.
- **Modal o formulario de nueva venta:**
  - Campos: Cliente (texto), Cantidad (número), Tipo de destino (selector), Enlace configurado (URL).
  - Al guardar, actualiza la tabla y el contador del Resumen en Core.