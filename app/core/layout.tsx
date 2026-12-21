"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Calendar,
  CreditCard,
  ExternalLink,
  Home,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  UtensilsCrossed,
  X,
} from "lucide-react";

type NavItem = {
  label: string;
  href: string;
  exact?: boolean;
  activeClass: string;
  dotColor: string;
  Icon: React.ElementType;
};

const CORE_LINKS: NavItem[] = [
  {
    label: "Resumen",
    href: "/core",
    exact: true,
    activeClass: "bg-[#FF1E42]/15 text-slate-50 border-[#FF1E42]/40",
    dotColor: "text-[#FF1E42]",
    Icon: LayoutDashboard,
  },
  {
    label: "Review · NFC",
    href: "/core/review",
    activeClass: "bg-amber-500/15 text-amber-100 border-amber-500/40",
    dotColor: "text-[#F5B041]",
    Icon: CreditCard,
  },
  {
    label: "Booking · Citas",
    href: "/core/booking",
    activeClass: "bg-purple-500/15 text-purple-100 border-purple-500/40",
    dotColor: "text-[#9B6BFF]",
    Icon: Calendar,
  },
  {
    label: "Food · Cocina",
    href: "/core/food",
    activeClass: "bg-emerald-500/15 text-emerald-100 border-emerald-500/40",
    dotColor: "text-[#10B981]",
    Icon: UtensilsCrossed,
  },
];

const CLIENT_VIEWS = [
  { label: "Reserva cliente", href: "/booking" },
  { label: "Menú QR mesa", href: "/food" },
];

export default function CoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isRouteActive = (item: NavItem) =>
    item.exact ? pathname === item.href : pathname.startsWith(item.href);

  return (
    <div className="min-h-screen bg-[#0B0D17] text-slate-50 flex flex-col md:flex-row">
      {/* Barra superior solo para móvil */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 bg-[#121524] border-b border-slate-800/80 sticky top-0 z-30">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center gap-2.5 text-sm font-bold text-slate-100 cursor-pointer"
        >
          <span className="w-8 h-8 rounded-lg bg-linear-to-br from-[#FF1E42] to-[#D91B68] flex items-center justify-center text-white text-xs font-extrabold">
            R
          </span>
          <span>RIVON CORE</span>
        </button>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Abrir o cerrar menú"
          className="p-2 rounded-lg bg-[#181C30] text-slate-300 cursor-pointer"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Fondo oscuro en móvil cuando el menú está abierto */}
      {mobileOpen && (
        <div
          onClick={() => setMobileOpen(false)}
          className="fixed inset-0 bg-black/60 z-30 md:hidden"
        />
      )}

      {/* Menú lateral (plegable en escritorio, deslizable en móvil) */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 h-screen bg-[#121524] border-r border-slate-800/80 flex flex-col justify-between shrink-0 transition-all duration-200 ${
          mobileOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } ${collapsed ? "md:w-20 w-64" : "w-64"}`}
      >
        <div className="p-4 flex flex-col gap-6 overflow-y-auto">
          {/* Botón interactivo [R] RIVON para plegar/desplegar */}
          <button
            type="button"
            onClick={() => setCollapsed((prev) => !prev)}
            title={collapsed ? "Expandir menú" : "Plegar menú"}
            className={`w-full flex items-center rounded-xl p-2 hover:bg-[#181C30] transition-colors cursor-pointer ${
              collapsed ? "justify-center" : "justify-between"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-linear-to-br from-[#FF1E42] to-[#D91B68] flex items-center justify-center text-white font-extrabold text-sm shrink-0 shadow-[0_0_16px_rgba(255,30,66,0.35)]">
                R
              </span>
              {!collapsed && (
                <div className="text-left truncate">
                  <p className="text-sm font-bold text-slate-100 leading-tight">
                    RIVON CORE
                  </p>
                  <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400">
                    Centro de control
                  </p>
                </div>
              )}
            </div>

            {!collapsed && (
              <PanelLeftClose className="w-4 h-4 text-slate-400 shrink-0 hidden md:block" />
            )}
          </button>

          {/* Botón visible para expandir cuando está plegado */}
          {collapsed && (
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              title="Expandir menú"
              className="hidden md:flex items-center justify-center p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-[#181C30] transition-colors cursor-pointer -mt-3"
            >
              <PanelLeftOpen className="w-4 h-4" />
            </button>
          )}

          {/* Módulos principales de Core */}
          <nav className="space-y-1.5">
            {!collapsed && (
              <p className="px-3 mb-2 text-[10px] font-mono uppercase tracking-widest text-slate-500">
                Módulos
              </p>
            )}

            {CORE_LINKS.map((item) => {
              const active = isRouteActive(item);
              const Icon = item.Icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={collapsed ? item.label : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl border text-sm font-medium transition-all ${
                    collapsed ? "md:justify-center" : ""
                  } ${
                    active
                      ? item.activeClass
                      : "border-transparent text-slate-400 hover:text-slate-100 hover:bg-[#181C30]"
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 shrink-0 ${
                      active ? item.dotColor : "text-slate-400"
                    }`}
                  />
                  {!collapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>

          {/* Accesos rápidos a las vistas de cliente */}
          {!collapsed && (
            <div className="pt-4 border-t border-slate-800/80 space-y-1.5">
              <p className="px-3 mb-2 text-[10px] font-mono uppercase tracking-widest text-slate-500">
                Vistas cliente
              </p>
              {CLIENT_VIEWS.map((view) => (
                <Link
                  key={view.href}
                  href={view.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-slate-100 hover:bg-[#181C30] transition-colors"
                >
                  <span>{view.label}</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Enlace de salida (con margen inferior para no chocar con el badge de Next.js) */}
        <div className="p-4 pb-14 border-t border-slate-800/80">
          <Link
            href="/"
            title={collapsed ? "Volver a portada" : undefined}
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-medium text-slate-400 hover:text-slate-100 hover:bg-[#181C30] transition-colors ${
              collapsed ? "md:justify-center" : ""
            }`}
          >
            <Home className="w-4 h-4 shrink-0" />
            {!collapsed && <span>Volver a portada</span>}
          </Link>
        </div>
      </aside>

      {/* Contenido de cada página (/core, /core/review, etc.) */}
      <main className="flex-1 min-w-0">{children}</main>
    </div>
  );
}