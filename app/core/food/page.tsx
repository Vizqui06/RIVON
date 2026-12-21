"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ChefHat,
  Clock,
  ExternalLink,
  Flame,
  Plus,
  Receipt,
  UtensilsCrossed,
} from "lucide-react";

type OrderStatus = "nueva" | "preparando" | "lista";
type FilterTab = "todas" | OrderStatus;

type OrderItem = {
  qty: number;
  name: string;
  note?: string;
};

type KitchenOrder = {
  id: number;
  folio: string;
  table: string;
  elapsed: string;
  status: OrderStatus;
  items: OrderItem[];
};

const initialOrders: KitchenOrder[] = [
  {
    id: 1,
    folio: "#108",
    table: "Mesa 05",
    elapsed: "Hace 2 min",
    status: "nueva",
    items: [
      { qty: 1, name: "Brasa clásica", note: "Sin cebolla" },
      { qty: 1, name: "Limonada mineral" },
    ],
  },
  {
    id: 2,
    folio: "#107",
    table: "Mesa 02",
    elapsed: "Hace 8 min",
    status: "preparando",
    items: [
      { qty: 2, name: "Papas gajo con parmesano" },
      { qty: 1, name: "Arrachera a la parrilla", note: "Término medio" },
    ],
  },
  {
    id: 3,
    folio: "#106",
    table: "Mesa 09",
    elapsed: "Hace 14 min",
    status: "lista",
    items: [{ qty: 2, name: "Tacos de rib eye", note: "Salsa aparte" }],
  },
];

export default function FoodCorePage() {
  const [orders, setOrders] = useState<KitchenOrder[]>(initialOrders);
  const [activeFilter, setActiveFilter] = useState<FilterTab>("todas");

  // Contadores calculados en tiempo real
  const newCount = orders.filter((o) => o.status === "nueva").length;
  const prepCount = orders.filter((o) => o.status === "preparando").length;
  const readyCount = orders.filter((o) => o.status === "lista").length;

  const visibleOrders =
    activeFilter === "todas"
      ? orders
      : orders.filter((o) => o.status === activeFilter);

  // Avanza el estado de la comanda: nueva -> preparando -> lista
  const advanceStatus = (id: number) => {
    setOrders((prev) =>
      prev.map((order) => {
        if (order.id !== id) return order;
        if (order.status === "nueva") return { ...order, status: "preparando" };
        if (order.status === "preparando") return { ...order, status: "lista" };
        return order;
      })
    );
  };

  // Retira la comanda una vez entregada en mesa
  const archiveOrder = (id: number) => {
    setOrders((prev) => prev.filter((order) => order.id !== id));
  };

  // Simula la llegada de un pedido desde una mesa QR para pruebas
  const handleSimulateOrder = () => {
    const nextFolio = 109 + orders.length;
    const randomTable = String(Math.floor(Math.random() * 12) + 1).padStart(2, "0");

    const mockOrder: KitchenOrder = {
      id: Date.now(),
      folio: `#${nextFolio}`,
      table: `Mesa ${randomTable}`,
      elapsed: "Ahora mismo",
      status: "nueva",
      items: [
        { qty: 1, name: "Brasa clásica", note: "Extra queso" },
        { qty: 2, name: "Agua fresca del día" },
      ],
    };

    setOrders((prev) => [mockOrder, ...prev]);
  };

  return (
    <div className="min-h-screen bg-[#0B0D17] text-slate-50 p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb y encabezado */}
        <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-500 mb-3">
          <span>RIVON CORE</span>
          <span>/</span>
          <span className="text-[#10B981]">FOOD · COCINA</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-100 tracking-tight">
              RIVON Food — Comandas
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Pedidos recibidos directo desde el menú QR de cada mesa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleSimulateOrder}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#181C30] hover:bg-slate-800 border border-slate-700/70 text-slate-200 text-sm font-medium transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4 text-[#10B981]" />
              Simular pedido
            </button>

            <Link
              href="/food"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#10B981]/15 border border-[#10B981]/40 text-[#00E599] hover:bg-[#10B981]/25 text-sm font-medium transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
              Vista menú QR
            </Link>
          </div>
        </div>

        {/* KPIs de cocina */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#121524] p-5 border border-slate-800/70">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to from-[#00E599] to-[#10B981]/30" />
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-400 text-sm">Comandas nuevas</span>
              <div className="w-9 h-9 rounded-lg bg-emerald-500/10 text-[#00E599] flex items-center justify-center">
                <Receipt className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-bold tabular-nums text-[#00E599]">
              {String(newCount).padStart(2, "0")}
            </p>
          </div>

          <div className="rounded-2xl bg-[#121524] p-5 border border-slate-800/70">
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-400 text-sm">En preparación</span>
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <Flame className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-bold tabular-nums text-slate-100">
              {String(prepCount).padStart(2, "0")}
            </p>
          </div>

          <div className="rounded-2xl bg-[#121524] p-5 border border-slate-800/70">
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-400 text-sm">Listas para mesa</span>
              <div className="w-9 h-9 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-bold tabular-nums text-slate-100">
              {String(readyCount).padStart(2, "0")}
            </p>
          </div>
        </section>

        {/* Filtros por estado */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          {(
            [
              { key: "todas", label: `Todas (${orders.length})` },
              { key: "nueva", label: `Nuevas (${newCount})` },
              { key: "preparando", label: `En preparación (${prepCount})` },
              { key: "lista", label: `Listas (${readyCount})` },
            ] as { key: FilterTab; label: string }[]
          ).map((tab) => {
            const active = activeFilter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveFilter(tab.key)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#10B981]/20 border-[#10B981] text-[#00E599]"
                    : "bg-[#121524] border-slate-800 text-slate-400 hover:text-slate-200"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tablero de comandas */}
        {visibleOrders.length === 0 ? (
          <div className="rounded-2xl bg-[#121524] border border-dashed border-slate-800 py-16 text-center">
            <ChefHat className="w-8 h-8 text-slate-600 mx-auto mb-3" />
            <p className="text-sm text-slate-400">
              No hay comandas en esta sección por ahora.
            </p>
          </div>
        ) : (
          <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleOrders.map((order) => {
              const statusMeta =
                order.status === "nueva"
                  ? {
                      badge: "Nueva",
                      badgeClass: "bg-emerald-500/15 text-[#00E599] border-emerald-500/30",
                      cardBorder: "border-[#10B981]/50",
                      buttonText: "Iniciar preparación",
                      buttonClass:
                        "bg-[#10B981] hover:bg-[#00E599] text-[#0B0D17]",
                    }
                  : order.status === "preparando"
                  ? {
                      badge: "En preparación",
                      badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
                      cardBorder: "border-amber-500/40",
                      buttonText: "Marcar lista",
                      buttonClass:
                        "bg-[#00E599] hover:bg-emerald-300 text-[#0B0D17]",
                    }
                  : {
                      badge: "Lista",
                      badgeClass: "bg-slate-800 text-slate-300 border-slate-700",
                      cardBorder: "border-slate-800",
                      buttonText: "Entregada · Archivar",
                      buttonClass:
                        "bg-[#181C30] hover:bg-slate-800 text-slate-200 border border-slate-700",
                    };

              return (
                <article
                  key={order.id}
                  className={`rounded-2xl bg-[#121524] border ${statusMeta.cardBorder} p-5 flex flex-col justify-between gap-5`}
                >
                  <div>
                    {/* Cabecera de la comanda */}
                    <div className="flex items-start justify-between gap-2 pb-4 border-b border-slate-800/80">
                      <div>
                        <h2 className="text-lg font-bold text-slate-100">
                          {order.table}{" "}
                          <span className="text-slate-500 font-normal">/</span>{" "}
                          <span className="font-mono text-[#00E599]">
                            Orden {order.folio}
                          </span>
                        </h2>
                        <p className="text-xs text-slate-400 flex items-center gap-1 mt-1">
                          <Clock className="w-3.5 h-3.5" />
                          {order.elapsed}
                        </p>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border shrink-0 ${statusMeta.badgeClass}`}
                      >
                        {statusMeta.badge}
                      </span>
                    </div>

                    {/* Lista de platillos y notas */}
                    <ul className="mt-4 space-y-3">
                      {order.items.map((item, idx) => (
                        <li
                          key={`${order.id}-${idx}`}
                          className="rounded-xl bg-[#181C30]/80 p-3 border border-slate-800/70"
                        >
                          <div className="flex items-center gap-2 text-sm font-semibold text-slate-100">
                            <UtensilsCrossed className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                            <span>
                              {item.qty} × {item.name}
                            </span>
                          </div>
                          {item.note && (
                            <p className="text-xs font-medium text-[#00E599] mt-1 pl-5">
                              Nota: {item.note}
                            </p>
                          )}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Botón grande para uso en tablet */}
                  <button
                    type="button"
                    onClick={() =>
                      order.status === "lista"
                        ? archiveOrder(order.id)
                        : advanceStatus(order.id)
                    }
                    className={`w-full py-3 rounded-xl font-bold text-sm transition-colors cursor-pointer ${statusMeta.buttonClass}`}
                  >
                    {statusMeta.buttonText}
                  </button>
                </article>
              );
            })}
          </section>
        )}
      </div>
    </div>
  );
}