"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  CreditCard,
  LayoutDashboard,
  Smartphone,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";

const MODULES = [
  {
    name: "RIVON Review",
    subtitle: "Tarjetas NFC",
    description:
      "Tarjetas físicas que abren directo Google Reviews o las redes sociales del negocio, con registro de ventas en Core.",
    coreHref: "/core/review",
    coreLabel: "Abrir panel Review",
    accentText: "text-[#F5B041]",
    borderHover: "hover:border-amber-500/40",
    iconBg: "bg-amber-500/10 text-[#F5B041]",
    barGradient: "from-[#F5B041] to-amber-500/30",
    Icon: CreditCard,
  },
  {
    name: "RIVON Booking",
    subtitle: "Citas y reservas",
    description:
      "El cliente reserva en línea desde su celular y el negocio administra horarios, bloqueos y confirmaciones sin empalmes.",
    coreHref: "/core/booking",
    coreLabel: "Abrir agenda",
    clientHref: "/booking",
    clientLabel: "Ver vista cliente",
    accentText: "text-[#9B6BFF]",
    borderHover: "hover:border-purple-500/40",
    iconBg: "bg-purple-500/10 text-[#9B6BFF]",
    barGradient: "from-[#9B6BFF] to-purple-500/30",
    Icon: Calendar,
  },
  {
    name: "RIVON Food",
    subtitle: "Menú QR y cocina",
    description:
      "Menú digital por mesa que envía el pedido directo a la pantalla de cocina y permite pedir la cuenta con QR.",
    coreHref: "/core/food",
    coreLabel: "Abrir cocina",
    clientHref: "/food",
    clientLabel: "Ver menú QR",
    accentText: "text-[#10B981]",
    borderHover: "hover:border-emerald-500/40",
    iconBg: "bg-emerald-500/10 text-[#10B981]",
    barGradient: "from-[#10B981] to-[#00E599]/40",
    Icon: UtensilsCrossed,
  },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0B0D17] text-slate-50 flex flex-col">
      {/* Barra de navegación */}
      <header className="sticky top-0 z-40 bg-[#0B0D17]/85 backdrop-blur-md border-b border-slate-800/80">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between gap-4">
          {/* Botón interactivo [R] RIVON que despliega el menú rápido */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-[#121524] border border-transparent hover:border-slate-800 transition-colors cursor-pointer"
            >
              <span className="w-8 h-8 rounded-lg bg-linear-to-br from-[#FF1E42] to-[#D91B68] flex items-center justify-center text-white font-extrabold text-sm shadow-[0_0_16px_rgba(255,30,66,0.35)]">
                R
              </span>
              <span className="font-bold tracking-tight text-slate-100">
                RIVON
              </span>
              <ChevronDown
                className={`w-4 h-4 text-slate-400 transition-transform ${
                  menuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {menuOpen && (
              <div className="absolute left-0 mt-2 w-60 rounded-2xl bg-[#121524] border border-slate-800 shadow-2xl p-2 space-y-1 z-50">
                <p className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-slate-500">
                  Panel interno
                </p>
                <Link
                  href="/core"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-200 hover:bg-[#181C30]"
                >
                  <LayoutDashboard className="w-4 h-4 text-[#FF1E42]" />
                  RIVON Core (Resumen)
                </Link>
                <Link
                  href="/core/review"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-200 hover:bg-[#181C30]"
                >
                  <CreditCard className="w-4 h-4 text-[#F5B041]" />
                  Review (NFC)
                </Link>
                <Link
                  href="/core/booking"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-200 hover:bg-[#181C30]"
                >
                  <Calendar className="w-4 h-4 text-[#9B6BFF]" />
                  Booking (Agenda)
                </Link>
                <Link
                  href="/core/food"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm text-slate-200 hover:bg-[#181C30]"
                >
                  <UtensilsCrossed className="w-4 h-4 text-[#10B981]" />
                  Food (Cocina)
                </Link>

                <div className="my-1 border-t border-slate-800" />
                <p className="px-3 py-1 text-[10px] font-mono uppercase tracking-widest text-slate-500">
                  Vistas móviles cliente
                </p>
                <Link
                  href="/booking"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-[#181C30]"
                >
                  <Smartphone className="w-3.5 h-3.5 text-[#9B6BFF]" />
                  Demo Reserva en línea
                </Link>
                <Link
                  href="/food"
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-[#181C30]"
                >
                  <Smartphone className="w-3.5 h-3.5 text-[#10B981]" />
                  Demo Menú QR
                </Link>
              </div>
            )}
          </div>

          {/* Enlaces directos en escritorio */}
          <nav className="hidden md:flex items-center gap-6 text-sm text-slate-400">
            <Link
              href="/core/review"
              className="hover:text-[#F5B041] transition-colors"
            >
              Review
            </Link>
            <Link
              href="/core/booking"
              className="hover:text-[#9B6BFF] transition-colors"
            >
              Booking
            </Link>
            <Link
              href="/core/food"
              className="hover:text-[#10B981] transition-colors"
            >
              Food
            </Link>
          </nav>

          {/* Acceso directo a Core */}
          <Link
            href="/core"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-linear-to-r from-[#FF1E42] to-[#D91B68] hover:opacity-90 text-white text-sm font-semibold transition-opacity shadow-[0_0_20px_rgba(255,30,66,0.3)]"
          >
            <span>Entrar a Core</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </header>

      {/* Hero principal */}
      <main className="flex-1 max-w-6xl mx-auto px-6 py-16 md:py-24 w-full">
        <section className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#121524] border border-slate-800 text-xs font-mono uppercase tracking-widest text-[#FF1E42] mb-5">
            <Sparkles className="w-3.5 h-3.5" />
            Soluciones digitales para negocios
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-slate-50 leading-tight">
            Un centro de control,{" "}
            <span className="bg-linear-to-r from-[#FF1E42] to-[#D91B68] bg-clip-text text-transparent">
              tres apartados
            </span>
          </h1>

          <p className="text-slate-400 text-base md:text-lg mt-5 leading-relaxed">
            Desde <strong className="text-slate-200">RIVON Core</strong>{" "}
            administras tus ventas de tarjetas NFC, la agenda de citas y las
            comandas por QR en un solo lugar.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-8">
            <Link
              href="/core"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-linear-to-r from-[#FF1E42] to-[#D91B68] hover:opacity-90 text-white font-semibold text-sm transition-opacity shadow-lg"
            >
              <LayoutDashboard className="w-4 h-4" />
              Abrir RIVON Core
            </Link>

            <Link
              href="/booking"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#121524] hover:bg-[#181C30] border border-slate-800 text-slate-200 font-medium text-sm transition-colors"
            >
              Probar reserva móvil
            </Link>

            <Link
              href="/food"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#121524] hover:bg-[#181C30] border border-slate-800 text-slate-200 font-medium text-sm transition-colors"
            >
              Probar menú QR
            </Link>
          </div>
        </section>

        {/* Tarjetas de los 3 módulos */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {MODULES.map((mod) => {
            const Icon = mod.Icon;
            return (
              <article
                key={mod.name}
                className={`relative overflow-hidden rounded-2xl bg-[#121524] border border-slate-800/80 ${mod.borderHover} p-6 flex flex-col justify-between gap-6 transition-colors`}
              >
                <div
                  className={`absolute top-0 left-0 w-full h-1 bg-linear-to-r ${mod.barGradient}`}
                />

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`w-10 h-10 rounded-xl ${mod.iconBg} flex items-center justify-center`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`text-xs font-mono uppercase tracking-wider ${mod.accentText}`}
                    >
                      {mod.subtitle}
                    </span>
                  </div>

                  <h2 className="text-xl font-bold text-slate-100">
                    {mod.name}
                  </h2>
                  <p className="text-sm text-slate-400 mt-2 leading-relaxed">
                    {mod.description}
                  </p>
                </div>

                <div className="flex flex-col gap-2 pt-4 border-t border-slate-800/80">
                  <Link
                    href={mod.coreHref}
                    className="inline-flex items-center justify-between px-4 py-2.5 rounded-xl bg-[#181C30] hover:bg-slate-800 text-slate-100 text-sm font-medium transition-colors"
                  >
                    <span>{mod.coreLabel}</span>
                    <ArrowRight className={`w-4 h-4 ${mod.accentText}`} />
                  </Link>

                  {mod.clientHref && (
                    <Link
                      href={mod.clientHref}
                      className="inline-flex items-center justify-between px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-slate-100 hover:bg-[#181C30]/60 transition-colors"
                    >
                      <span>{mod.clientLabel}</span>
                      <Smartphone className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      </main>

      {/* Pie de página */}
      <footer className="border-t border-slate-800/70 py-6 text-center text-xs text-slate-500">
        RIVON · MVP de plataforma operativa (Core · Review · Booking · Food)
      </footer>
    </div>
  );
}