"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  ChefHat,
  CreditCard,
  Flame,
  Minus,
  Plus,
  Receipt,
  ShoppingBag,
  UtensilsCrossed,
} from "lucide-react";

type Category = "Entradas" | "Fuertes" | "Bebidas";
type OrderStage = "pedido" | "cocina" | "mesa" | "cuenta";

type MenuItem = {
  id: string;
  category: Category;
  name: string;
  description: string;
  price: number;
  tag?: string;
};

const CATEGORIES: Category[] = ["Entradas", "Fuertes", "Bebidas"];

const MENU_ITEMS: MenuItem[] = [
  {
    id: "papas-gajo",
    category: "Entradas",
    name: "Papas gajo con parmesano",
    description: "Sazonadas con especias de la casa y aderezo de ajo.",
    price: 89,
  },
  {
    id: "guacamole",
    category: "Entradas",
    name: "Guacamole a la brasa",
    description: "Con totopos recién hechos y chile serrano asado.",
    price: 115,
  },
  {
    id: "brasa-clasica",
    category: "Fuertes",
    name: "Brasa clásica",
    description: "Hamburguesa de res a la parrilla, queso cheddar y pan brioche.",
    price: 149,
    tag: "Popular",
  },
  {
    id: "arrachera",
    category: "Fuertes",
    name: "Arrachera a la parrilla",
    description: "Corte de 250g con cebollitas cambray y frijoles charros.",
    price: 245,
  },
  {
    id: "tacos-ribeye",
    category: "Fuertes",
    name: "Tacos de rib eye",
    description: "Orden de 3 piezas en tortilla de maíz azul con salsa tatemada.",
    price: 185,
  },
  {
    id: "limonada",
    category: "Bebidas",
    name: "Limonada mineral",
    description: "Preparada al momento con menta fresca.",
    price: 55,
  },
  {
    id: "agua-dia",
    category: "Bebidas",
    name: "Agua fresca del día",
    description: "Jamaica con toque de canela o pepino con limón.",
    price: 45,
  },
];

const ORDER_STEPS: { key: OrderStage; label: string }[] = [
  { key: "pedido", label: "Pedido" },
  { key: "cocina", label: "Cocina" },
  { key: "mesa", label: "Mesa" },
  { key: "cuenta", label: "Cuenta" },
];

export default function PublicFoodMenuPage() {
  const [activeCategory, setActiveCategory] = useState<Category>("Fuertes");
  const [cart, setCart] = useState<Record<string, number>>({
    "brasa-clasica": 1,
  });
  const [orderNote, setOrderNote] = useState("");
  const [orderSent, setOrderSent] = useState(false);
  const [orderStage, setOrderStage] = useState<OrderStage>("cocina");

  // Cambia la cantidad de un platillo en el carrito
  const updateQuantity = (id: string, delta: number) => {
    setCart((prev) => {
      const nextQty = (prev[id] ?? 0) + delta;
      if (nextQty <= 0) {
        const updated = { ...prev };
        delete updated[id];
        return updated;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  // Lista de platillos visibles según la pestaña activa
  const visibleItems = MENU_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  // Detalle del pedido actual y totales calculados en vivo
  const cartEntries = MENU_ITEMS.filter((item) => (cart[item.id] ?? 0) > 0).map(
    (item) => ({
      ...item,
      qty: cart[item.id],
    })
  );

  const totalItems = cartEntries.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cartEntries.reduce(
    (sum, item) => sum + item.price * item.qty,
    0
  );

  const handleSendOrder = () => {
    if (totalItems === 0) return;
    setOrderStage("cocina");
    setOrderSent(true);
  };

  const handleRequestBill = () => {
    setOrderStage("cuenta");
  };

  const handleOrderMore = () => {
    setOrderSent(false);
  };

  const currentStepIndex = ORDER_STEPS.findIndex(
    (step) => step.key === orderStage
  );

  return (
    <div className="min-h-screen bg-[#0B0D17] text-slate-50 px-4 py-8 flex flex-col items-center">
      <div className="w-full max-w-md">
        {/* Enlace discreto para volver a cocina en pruebas */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/core/food"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#00E599] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver a Cocina
          </Link>
          <span className="text-[11px] font-mono uppercase tracking-widest text-slate-500">
            RIVON FOOD
          </span>
        </div>

        {/* Tarjeta principal estilo móvil */}
        <main className="rounded-3xl bg-[#121524] border border-[#10B981]/35 p-6 shadow-[0_0_40px_-15px_rgba(16,185,129,0.3)]">
          {/* Encabezado del restaurante y mesa */}
          <header className="mb-6 pb-5 border-b border-slate-800/80 flex items-start justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#00E599] mb-1">
                <Flame className="w-3.5 h-3.5" />
                Menú digital / Mesa 05
              </div>
              <h1 className="text-2xl font-bold text-slate-100 tracking-tight">
                Casa Brasa
              </h1>
            </div>

            {totalItems > 0 && !orderSent && (
              <div className="px-3 py-1.5 rounded-xl bg-emerald-500/15 border border-emerald-500/30 text-[#00E599] text-xs font-mono font-bold flex items-center gap-1.5">
                <ShoppingBag className="w-3.5 h-3.5" />
                {totalItems}
              </div>
            )}
          </header>

          {orderSent ? (
            /* Pantalla de seguimiento: Pedido -> Cocina -> Mesa -> Cuenta */
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-14 h-14 mx-auto rounded-2xl bg-[#10B981]/15 text-[#00E599] flex items-center justify-center mb-3">
                  {orderStage === "cuenta" ? (
                    <Receipt className="w-7 h-7" />
                  ) : (
                    <ChefHat className="w-7 h-7" />
                  )}
                </div>
                <h2 className="text-xl font-bold text-slate-100">
                  {orderStage === "cuenta"
                    ? "Cuenta lista para pago"
                    : "Pedido enviado a cocina"}
                </h2>
                <p className="text-xs font-mono text-[#00E599] mt-1">
                  Mesa 05 · Orden #108
                </p>
              </div>

              {/* Barra de progreso de 4 pasos */}
              <div className="grid grid-cols-4 gap-2">
                {ORDER_STEPS.map((step, index) => {
                  const completed = index <= currentStepIndex;
                  return (
                    <div
                      key={step.key}
                      className="flex flex-col items-center gap-1.5"
                    >
                      <div
                        className={`w-full h-1.5 rounded-full transition-colors ${
                          completed ? "bg-[#00E599]" : "bg-slate-800"
                        }`}
                      />
                      <span
                        className={`text-[11px] font-medium ${
                          completed ? "text-[#00E599]" : "text-slate-500"
                        }`}
                      >
                        {step.label}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Resumen de la orden */}
              <div className="rounded-2xl bg-[#181C30] border border-slate-800 p-4 space-y-3">
                <div className="space-y-2">
                  {cartEntries.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-slate-200">
                        <strong className="text-[#00E599]">{item.qty}×</strong>{" "}
                        {item.name}
                      </span>
                      <span className="font-mono text-slate-300">
                        ${item.price * item.qty}
                      </span>
                    </div>
                  ))}
                </div>

                {orderNote.trim() && (
                  <p className="text-xs text-[#00E599] pt-2 border-t border-slate-800">
                    Nota: {orderNote}
                  </p>
                )}

                <div className="flex items-center justify-between pt-3 border-t border-slate-700/80">
                  <span className="text-xs font-mono uppercase text-slate-400">
                    Total
                  </span>
                  <span className="text-lg font-bold font-mono text-[#00E599]">
                    ${totalPrice}
                  </span>
                </div>
              </div>

              {/* Acciones finales */}
              <div className="space-y-2.5">
                {orderStage !== "cuenta" ? (
                  <button
                    type="button"
                    onClick={handleRequestBill}
                    className="w-full py-3.5 rounded-2xl bg-[#00E599] hover:bg-emerald-300 text-[#0B0D17] font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4" />
                    Pedir cuenta / Pagar con QR
                  </button>
                ) : (
                  <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/30 p-3.5 flex items-center gap-2.5 text-xs text-emerald-200">
                    <CheckCircle2 className="w-4 h-4 text-[#00E599] shrink-0" />
                    <span>
                      Tu mesero fue notificado y el pago digital por QR está habilitado para la Mesa 05.
                    </span>
                  </div>
                )}

                <button
                  type="button"
                  onClick={handleOrderMore}
                  className="w-full py-3 rounded-xl bg-[#181C30] hover:bg-slate-800 text-slate-200 text-sm font-medium border border-slate-700/70 transition-colors cursor-pointer"
                >
                  Volver al menú
                </button>
              </div>
            </div>
          ) : (
            /* Vista de navegación del menú y armado de pedido */
            <div className="space-y-5">
              {/* Pestañas de categorías */}
              <div className="grid grid-cols-3 gap-2">
                {CATEGORIES.map((category) => {
                  const active = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setActiveCategory(category)}
                      className={`py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? "bg-[#10B981]/20 border-[#10B981] text-[#00E599]"
                          : "bg-[#181C30] border-slate-800 text-slate-400 hover:text-slate-200"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>

              {/* Lista de platillos */}
              <div className="space-y-3">
                {visibleItems.map((item) => {
                  const qty = cart[item.id] ?? 0;
                  return (
                    <article
                      key={item.id}
                      className={`rounded-2xl p-4 border transition-colors ${
                        qty > 0
                          ? "bg-[#181C30] border-[#10B981]/50"
                          : "bg-[#181C30]/60 border-slate-800/80"
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-[#00E599] flex items-center justify-center shrink-0">
                            <UtensilsCrossed className="w-5 h-5" />
                          </div>

                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h2 className="text-sm font-bold text-slate-100">
                                {item.name}
                              </h2>
                              {item.tag && (
                                <span className="px-2 py-0.5 rounded-md bg-[#10B981]/20 text-[#00E599] text-[10px] font-mono uppercase">
                                  {item.tag}
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-4 pt-3 border-t border-slate-800/70">
                        <span className="font-mono font-bold text-base text-[#00E599]">
                          ${item.price}
                        </span>

                        {qty === 0 ? (
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.id, 1)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#10B981]/15 hover:bg-[#10B981]/25 border border-[#10B981]/40 text-[#00E599] text-xs font-semibold transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                            Agregar
                          </button>
                        ) : (
                          <div className="inline-flex items-center gap-2 bg-[#121524] border border-slate-700/80 rounded-xl p-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, -1)}
                              aria-label={`Quitar ${item.name}`}
                              className="w-7 h-7 rounded-lg bg-[#181C30] hover:bg-slate-700 text-slate-200 flex items-center justify-center cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-5 text-center text-xs font-mono font-bold text-slate-100">
                              {qty}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.id, 1)}
                              aria-label={`Agregar otro ${item.name}`}
                              className="w-7 h-7 rounded-lg bg-[#10B981] hover:bg-[#00E599] text-[#0B0D17] flex items-center justify-center cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Nota para cocina */}
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Nota del pedido
                </label>
                <input
                  type="text"
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  placeholder="Ej. Sin cebolla, salsa aparte..."
                  className="w-full rounded-xl bg-[#181C30] border border-slate-700/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#10B981]"
                />
              </div>

              {/* Botón principal de envío */}
              <button
                type="button"
                disabled={totalItems === 0}
                onClick={handleSendOrder}
                className="w-full py-3.5 rounded-2xl bg-[#00E599] hover:bg-emerald-300 disabled:opacity-40 text-[#0B0D17] font-bold text-sm transition-colors cursor-pointer shadow-lg flex items-center justify-between px-5"
              >
                <span>Enviar pedido ({totalItems})</span>
                <span className="font-mono">${totalPrice}</span>
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}