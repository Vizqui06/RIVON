# 02 — RIVON CORE (Centro de Control Privado)

## Objetivo
Panel interno privado (`/core`) desde donde el equipo de RIVON supervisa la operación general y accede a los tres módulos: **Review**, **Booking** y **Food**.

## Layout Base (Compartido en todo `/core`)
- **Sidebar izquierda fija (desktop) / menú colapsable (móvil):**
  - Marca `RIVON CORE`.
  - Navegación con indicador visual de estado activo:
    - `Resumen` (`/core`)
    - `Review` (`/core/review`)
    - `Booking` (`/core/booking`)
    - `Food` (`/core/food`)
- **Área principal:** Encabezado con breadcrumb monospace (ej. `RIVON CORE / RESUMEN`) y contenido.

## Vista Resumen (`/core`)
1. **Fila de 3 tarjetas KPI:**
   - `NFC vendidos` (número en Ámbar).
   - `Citas de hoy` (número en Violeta).
   - `Pedidos de hoy` (número en Verde Esmeralda).
2. **Gráfica "Actividad de la semana":**
   - Gráfica de barras simple (L, M, X, J, V, S, D) con el día pico resaltado en rojo/magenta `#FF1E42`.
3. **Tarjeta "Mis apartados":**
   - Accesos rápidos con punto de color y flecha hacia `Review`, `Booking` y `Food`.