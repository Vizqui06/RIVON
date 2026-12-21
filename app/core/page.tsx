import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Calendar,
  CreditCard,
  LayoutGrid,
  UtensilsCrossed,
} from "lucide-react";

// Datos de prueba para las tarjetas KPI
const metrics = [
  {
    label: "NFC vendidos",
    value: "08",
    unit: "unidades",
    valueColor: "text-[#F5B041]",
    barColor: "from-[#F5B041] to-amber-500/40",
    hoverBorder: "hover:border-amber-500/40",
    iconBg: "bg-amber-500/10 text-[#F5B041]",
    Icon: CreditCard,
  },
  {
    label: "Citas de hoy",
    value: "12",
    unit: "agendadas",
    valueColor: "text-[#9B6BFF]",
    barColor: "from-[#9B6BFF] to-purple-500/40",
    hoverBorder: "hover:border-purple-500/40",
    iconBg: "bg-purple-500/10 text-[#9B6BFF]",
    Icon: Calendar,
  },
  {
    label: "Pedidos de hoy",
    value: "18",
    unit: "en cocina",
    valueColor: "text-[#10B981]",
    barColor: "from-[#10B981] to-emerald-400/40",
    hoverBorder: "hover:border-emerald-500/40",
    iconBg: "bg-emerald-500/10 text-[#10B981]",
    Icon: UtensilsCrossed,
  },
];

// Datos de ejemplo para la gráfica semanal (Sábado = pico)
const weekActivity = [
  { day: "L", percent: 42, highlight: false },
  { day: "M", percent: 68, highlight: false },
  { day: "X", percent: 55, highlight: false },
  { day: "J", percent: 78, highlight: false },
  { day: "V", percent: 65, highlight: false },
  { day: "S", percent: 96, highlight: true },
  { day: "D", percent: 74, highlight: false },
];

// Accesos rápidos a los tres módulos
const modules = [
  {
    name: "Review",
    subtitle: "Tarjetas NFC",
    href: "/core/review",
    dotColor: "bg-[#F5B041]",
    arrowColor: "text-[#F5B041]",
    hoverBorder: "hover:border-amber-500/40",
  },
  {
    name: "Booking",
    subtitle: "Citas y agenda",
    href: "/core/booking",
    dotColor: "bg-[#9B6BFF]",
    arrowColor: "text-[#9B6BFF]",
    hoverBorder: "hover:border-purple-500/40",
  },
  {
    name: "Food",
    subtitle: "Menú QR y cocina",
    href: "/core/food",
    dotColor: "bg-[#10B981]",
    arrowColor: "text-[#10B981]",
    hoverBorder: "hover:border-emerald-500/40",
  },
];

export default function CorePage() {
  return (
    <div className="min-h-screen bg-[#0B0D17] text-slate-50 p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Encabezado */}
        <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-500 mb-3">
          <span>RIVON CORE</span>
          <span>/</span>
          <span className="text-[#FF1E42]">RESUMEN</span>
        </nav>

        <h1 className="text-2xl md:text-3xl font-bold text-slate-100 tracking-tight mb-8">
          Resumen de operación
        </h1>

        {/* Fila de métricas KPI */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {metrics.map(({ label, value, unit, valueColor, barColor, hoverBorder, iconBg, Icon }) => (
            <div
              key={label}
              className={`relative overflow-hidden rounded-2xl bg-[#121524] p-6 border border-slate-800/70 ${hoverBorder} transition-colors`}
            >
              <div className={`absolute top-0 left-0 w-full h-1 bg-linear-to ${barColor}`} />

              <div className="flex items-center justify-between mb-4">
                <span className="text-slate-400 text-sm font-medium">{label}</span>
                <div className={`w-9 h-9 rounded-lg ${iconBg} flex items-center justify-center`}>
                  <Icon className="w-4 h-4" />
                </div>
              </div>

              <div className="flex items-baseline gap-2">
                <span className={`text-4xl font-bold tabular-nums leading-none ${valueColor}`}>
                  {value}
                </span>
                <span className="text-slate-500 text-xs font-mono">{unit}</span>
              </div>
            </div>
          ))}
        </section>

        {/* Zona inferior: Gráfica semanal + Mis apartados */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Gráfica de actividad */}
          <section className="lg:col-span-2 rounded-2xl bg-[#121524] p-6 border border-slate-800/70">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-[#FF1E42]" />
                Actividad de la semana
              </h2>
              <span className="px-2.5 py-1 rounded-md bg-slate-800/70 text-[10px] font-mono uppercase tracking-wider text-slate-400 border border-slate-700/60">
                EJEMPLO
              </span>
            </div>

            <div className="grid grid-cols-7 gap-3 items-end">
              {weekActivity.map((item) => (
                <div key={item.day} className="flex flex-col items-center gap-2.5">
                  <div className="w-full max-w-9 h-36 bg-[#181C30]/60 rounded-lg flex items-end overflow-hidden">
                    <div
                      className={
                        item.highlight
                          ? "w-full rounded-t-md bg-linear-to from-[#FF1E42] to-[#D91B68] shadow-[0_0_16px_rgba(255,30,66,0.45)] transition-all"
                          : "w-full rounded-t-md bg-[#FF1E42]/25 hover:bg-[#FF1E42]/45 transition-all"
                      }
                      style={{ height: `${item.percent}%` }}
                    />
                  </div>
                  <span
                    className={`text-xs font-mono ${
                      item.highlight ? "text-[#FF1E42] font-bold" : "text-slate-400"
                    }`}
                  >
                    {item.day}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Accesos rápidos */}
          <section className="rounded-2xl bg-[#121524] p-6 border border-slate-800/70 flex flex-col">
            <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2 mb-5">
              <LayoutGrid className="w-4 h-4 text-slate-400" />
              Mis apartados
            </h2>

            <div className="flex flex-col gap-3 flex-1 justify-center">
              {modules.map((mod) => (
                <Link
                  key={mod.href}
                  href={mod.href}
                  className={`group flex items-center justify-between p-4 rounded-xl bg-[#181C30] border border-slate-800/80 ${mod.hoverBorder} transition-all`}
                >
                  <div className="flex items-center gap-3">
                    <span className={`w-2.5 h-2.5 rounded-full ${mod.dotColor}`} />
                    <div>
                      <p className="text-sm font-semibold text-slate-100">{mod.name}</p>
                      <p className="text-xs text-slate-400">{mod.subtitle}</p>
                    </div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 ${mod.arrowColor} transition-transform group-hover:translate-x-1`}
                  />
                </Link>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}