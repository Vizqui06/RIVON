# 06 — Plan de Construcción por Fases (MVP)

Sigue este orden estricto. Termina y verifica una fase antes de pasar a la siguiente.

## Fase 1: Base y Landing Pública
- Configurar fuente, fondo `#0B0D17` y variables de color en Tailwind.
- Crear la Landing Pública (`/`) descrita en `01_vision_y_landing.md`.

## Fase 2: Estructura de RIVON CORE
- Crear el layout con Sidebar de `/core`.
- Construir la vista `Resumen` (`/core`) con KPIs, gráfica semanal y accesos rápidos (`02_core.md`).

## Fase 3: Módulo Review (Más rápido de completar)
- Construir `/core/review` con tabla y formulario de registro manual de tarjetas NFC (`03_review.md`).
- Conectar el contador con el KPI del Resumen.

## Fase 4: Módulo Food (Demo interactiva)
- Construir el Menú Móvil (`/food/demo`) y la Pantalla de Cocina (`/core/food`) (`05_food.md`).
- Conectar ambos en local (usando estado compartido o `localStorage`) para que un pedido enviado desde el menú aparezca en Cocina.

## Fase 5: Módulo Booking (Demo interactiva)
- Construir la Reserva Móvil (`/booking/demo`) y la Agenda Semanal (`/core/booking`) (`04_booking.md`).
- Conectar ambos en local para que una cita confirmada aparezca en la agenda.