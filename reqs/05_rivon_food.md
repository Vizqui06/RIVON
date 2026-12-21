# 05 — RIVON FOOD (Menú QR y Comandas en Cocina)

## Objetivo
Digitalizar el ciclo completo en restaurante: **1. Pedido → 2. Cocina → 3. Mesa → 4. Cuenta**.
- **Color de acento:** Verde Esmeralda (`#00E599` / `#10B981`).

## Vista 1: Menú Digital del Cliente (`/food/mesa/[numero]` o `/food/demo`)
- Diseño **Mobile-first** con fotos amplias y botones grandes.
- **Encabezado:** Nombre del restaurante (ej. *Casa Brasa*) y etiqueta `MENÚ DIGITAL / MESA 05`.
- **Categorías (pills horizontales):** `Entradas`, `Fuertes`, `Bebidas`, etc.
- **Tarjetas de platillo:** Imagen, nombre (ej. *Brasa clásica*), descripción breve, precio (`$149`) y botón para agregar.
- **Carrito / Resumen de pedido:**
  - Control de cantidades (`-` / `+`).
  - Campo `Nota del pedido` (ej. *Sin cebolla*).
  - Botón principal fijo abajo: `Enviar pedido`.
- **Estado del pedido (post-envío):** Indicador visual del flujo (`Pedido` → `Cocina` → `En mesa` → `Cuenta`) y botón para solicitar cuenta / pago QR (simulado en MVP).

## Vista 2: Pantalla de Cocina — KDS (`/core/food`)
- Optimizada para **tablet o monitor de cocina**, texto grande y alto contraste.
- **Encabezado:** `RIVON FOOD / COCINA` + badge con contador de comandas nuevas (ej. `1 nueva`).
- **Tarjetas de Comanda:**
  - Título: `Mesa 05 / Orden #108`.
  - Lista de platillos con cantidad (`1 × Brasa clásica`).
  - Notas resaltadas en verde esmeralda (`Sin cebolla`).
  - Botón de acción grande para cambiar estado: `En preparación` → `Marcar lista`.