# 04 — RIVON BOOKING (Citas y Agenda)

## Objetivo
Sistema de citas con dos vistas claras: una móvil para que el cliente reserve solo con confirmación al instante, y una agenda semanal para que el negocio gestione horarios.
- **Color de acento:** Violeta (`#9B6BFF`).

## Vista 1: Reserva del Cliente (`/booking/[negocio]` o `/booking/demo`)
- Diseño **Mobile-first** centrado, limpio y con una acción principal por pantalla.
- **Encabezado:** Nombre del negocio (ej. *Estudio Nube*) y etiqueta `RESERVA EN LÍNEA`.
- **Paso 1 — Selección de servicio:** Tarjetas con nombre (ej. *Corte y peinado*), duración (`45 min`) y precio (`$350`).
- **Paso 2 — Día y horario:** Selector de fecha y botones de horarios disponibles (ej. `10:00`, `11:30`, `12:30`).
- **Paso 3 — Datos y confirmación:** Nombre, teléfono/WhatsApp y botón principal `Confirmar cita`.
- **Pantalla de éxito:** Resumen de la cita confirmada al instante.

## Vista 2: Agenda del Negocio (`/core/booking`)
- **Agenda semanal (Lun–Vie / Sáb):** Cuadrícula de horas con bloques de citas clicables.
- **Acciones del negocio:** Confirmar, mover horario o cancelar una cita; bloquear horarios no disponibles para evitar empalmes.

## Alcance Futuro (NO programar en MVP)
- Asistente de IA 24/7 con RAG para responder dudas/precios y agendar con confirmación explícita vía WhatsApp / teléfono.