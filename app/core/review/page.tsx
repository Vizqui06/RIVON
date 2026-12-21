"use client";

import { useState } from "react";
import {
  CreditCard,
  ExternalLink,
  Globe,
  Package,
  Plus,
  Search,
  Star,
  Trash2,
  Users,
} from "lucide-react";

type TargetType = "Google" | "Red social";

type SaleRecord = {
  id: number;
  client: string;
  quantity: number;
  targetType: TargetType;
  url: string;
  date: string;
};

// Datos iniciales (suman 8 piezas, igual que el resumen en Core)
const initialSales: SaleRecord[] = [
  {
    id: 1,
    client: "Casa Brasa",
    quantity: 3,
    targetType: "Google",
    url: "https://g.page/r/casa-brasa/review",
    date: "2026-12-18",
  },
  {
    id: 2,
    client: "Estudio Nube",
    quantity: 2,
    targetType: "Red social",
    url: "https://instagram.com/estudionube",
    date: "2026-12-19",
  },
  {
    id: 3,
    client: "Clínica Dental Sonrisa",
    quantity: 3,
    targetType: "Google",
    url: "https://g.page/r/dental-sonrisa/review",
    date: "2026-12-20",
  },
];

export default function ReviewPage() {
  const [sales, setSales] = useState<SaleRecord[]>(initialSales);
  const [search, setSearch] = useState("");

  // Estados del formulario
  const [client, setClient] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [targetType, setTargetType] = useState<TargetType>("Google");
  const [url, setUrl] = useState("");

  // Métricas calculadas automáticamente a partir de la lista
  const totalCards = sales.reduce((acc, item) => acc + item.quantity, 0);
  const totalClients = sales.length;
  const googleCards = sales
    .filter((item) => item.targetType === "Google")
    .reduce((acc, item) => acc + item.quantity, 0);

  const filteredSales = sales.filter((item) =>
    item.client.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddSale = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedClient = client.trim();
    const parsedQty = Number(quantity);

    if (!trimmedClient || Number.isNaN(parsedQty) || parsedQty < 1) return;

    const newSale: SaleRecord = {
      id: Date.now(),
      client: trimmedClient,
      quantity: parsedQty,
      targetType,
      url: url.trim(),
      date: new Date().toISOString().split("T")[0],
    };

    setSales((prev) => [newSale, ...prev]);
    setClient("");
    setQuantity("1");
    setTargetType("Google");
    setUrl("");
  };

  const handleDelete = (id: number) => {
    setSales((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#0B0D17] text-slate-50 p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb y título */}
        <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-500 mb-3">
          <span>RIVON CORE</span>
          <span>/</span>
          <span className="text-[#F5B041]">REVIEW</span>
        </nav>

        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-slate-100 tracking-tight">
            RIVON Review — Tarjetas NFC
          </h1>
          <p className="text-sm text-slate-400 mt-1">
            Registro manual de clientes, piezas vendidas y enlace configurado en cada tarjeta.
          </p>
        </div>

        {/* Tarjetas KPI */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#121524] p-5 border border-slate-800/70">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to from-[#F5B041] to-amber-500/30" />
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-400 text-sm">Piezas vendidas</span>
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-[#F5B041] flex items-center justify-center">
                <Package className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-bold tabular-nums text-[#F5B041]">
              {String(totalCards).padStart(2, "0")}
            </p>
          </div>

          <div className="rounded-2xl bg-[#121524] p-5 border border-slate-800/70">
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-400 text-sm">Negocios registrados</span>
              <div className="w-9 h-9 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center">
                <Users className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-bold tabular-nums text-slate-100">
              {String(totalClients).padStart(2, "0")}
            </p>
          </div>

          <div className="rounded-2xl bg-[#121524] p-5 border border-slate-800/70">
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-400 text-sm">Destino Google Reviews</span>
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-[#F5B041] flex items-center justify-center">
                <Star className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-bold tabular-nums text-slate-100">
              {String(googleCards).padStart(2, "0")}
              <span className="text-xs font-mono text-slate-500 ml-2">piezas</span>
            </p>
          </div>
        </section>

        {/* Zona principal: Formulario + Tabla */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Formulario de registro */}
          <section className="rounded-2xl bg-[#121524] p-6 border border-slate-800/70">
            <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2 mb-5">
              <CreditCard className="w-4 h-4 text-[#F5B041]" />
              Registrar venta
            </h2>

            <form onSubmit={handleAddSale} className="space-y-4">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Negocio / Cliente
                </label>
                <input
                  type="text"
                  required
                  value={client}
                  onChange={(e) => setClient(e.target.value)}
                  placeholder="Ej. Cafetería Central"
                  className="w-full rounded-xl bg-[#181C30] border border-slate-700/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#F5B041]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                    Cantidad
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full rounded-xl bg-[#181C30] border border-slate-700/70 px-3.5 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-[#F5B041]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                    Destino NFC
                  </label>
                  <select
                    value={targetType}
                    onChange={(e) => setTargetType(e.target.value as TargetType)}
                    className="w-full rounded-xl bg-[#181C30] border border-slate-700/70 px-3 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-[#F5B041]"
                  >
                    <option value="Google">Google</option>
                    <option value="Red social">Red social</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                  Enlace configurado (opcional)
                </label>
                <input
                  type="url"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded-xl bg-[#181C30] border border-slate-700/70 px-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#F5B041]"
                />
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-[#F5B041] hover:bg-amber-400 text-[#0B0D17] font-semibold text-sm py-2.5 transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Agregar registro
              </button>
            </form>
          </section>

          {/* Listado de ventas */}
          <section className="lg:col-span-2 rounded-2xl bg-[#121524] p-6 border border-slate-800/70">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <h2 className="text-lg font-semibold text-slate-100">
                Historial de ventas
              </h2>

              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar negocio..."
                  className="w-full rounded-xl bg-[#181C30] border border-slate-700/70 pl-9 pr-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#F5B041]"
                />
              </div>
            </div>

            {filteredSales.length === 0 ? (
              <div className="text-center py-12 text-slate-500 text-sm border border-dashed border-slate-800 rounded-xl">
                No hay registros que coincidan con tu búsqueda.
              </div>
            ) : (
              <div className="space-y-3">
                {filteredSales.map((sale) => (
                  <div
                    key={sale.id}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-[#181C30] border border-slate-800/80 hover:border-amber-500/30 transition-colors"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 flex-wrap">
                        <p className="font-semibold text-slate-100 text-sm">
                          {sale.client}
                        </p>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium ${
                            sale.targetType === "Google"
                              ? "bg-amber-500/15 text-[#F5B041]"
                              : "bg-sky-500/15 text-sky-300"
                          }`}
                        >
                          {sale.targetType === "Google" ? (
                            <Star className="w-3 h-3" />
                          ) : (
                            <Globe className="w-3 h-3" />
                          )}
                          {sale.targetType}
                        </span>
                      </div>

                      <div className="flex items-center gap-3 mt-1 text-xs text-slate-400">
                        <span className="font-mono">{sale.date}</span>
                        {sale.url && (
                          <a
                            href={sale.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-slate-400 hover:text-[#F5B041] truncate max-w-55"
                          >
                            <ExternalLink className="w-3 h-3 shrink-0" />
                            <span className="truncate">{sale.url}</span>
                          </a>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                      <div className="text-right">
                        <span className="text-lg font-bold tabular-nums text-[#F5B041]">
                          {sale.quantity}
                        </span>
                        <span className="text-xs text-slate-400 ml-1">
                          {sale.quantity === 1 ? "pieza" : "piezas"}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDelete(sale.id)}
                        aria-label={`Eliminar registro de ${sale.client}`}
                        className="p-2 rounded-lg text-slate-500 hover:text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}