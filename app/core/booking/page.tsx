"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Lock,
  Plus,
  Trash2,
  User,
  XCircle,
} from "lucide-react";

type DayKey = "Lun" | "Mar" | "Mié" | "Jue" | "Vie";
type AppointmentStatus = "confirmada" | "pendiente" | "cancelada" | "bloqueado";

type Appointment = {
  id: number;
  day: DayKey;
  time: string;
  service: string;
  client: string;
  duration: string;
  price: number;
  status: AppointmentStatus;
};

type SelectedSlot = {
  day: DayKey;
  time: string;
};

const DAYS: DayKey[] = ["Lun", "Mar", "Mié", "Jue", "Vie"];
const TIME_SLOTS = ["10:00", "11:00", "11:30", "12:00", "13:00", "15:00"];

const initialAppointments: Appointment[] = [
  {
    id: 1,
    day: "Lun",
    time: "10:00",
    service: "Corte y peinado",
    client: "Sofía Méndez",
    duration: "45 min",
    price: 350,
    status: "confirmada",
  },
  {
    id: 2,
    day: "Mié",
    time: "12:00",
    service: "Color",
    client: "Valeria Ruiz",
    duration: "90 min",
    price: 950,
    status: "confirmada",
  },
  {
    id: 3,
    day: "Vie",
    time: "11:30",
    service: "Corte y peinado",
    client: "Andrea López",
    duration: "45 min",
    price: 350,
    status: "pendiente",
  },
  {
    id: 4,
    day: "Jue",
    time: "13:00",
    service: "Horario bloqueado",
    client: "Uso interno",
    duration: "60 min",
    price: 0,
    status: "bloqueado",
  },
];

export default function BookingCorePage() {
  const [appointments, setAppointments] =
    useState<Appointment[]>(initialAppointments);
  const [selectedSlot, setSelectedSlot] = useState<SelectedSlot>({
    day: "Vie",
    time: "11:30",
  });

  // Estados del formulario para agendar en un espacio libre
  const [clientName, setClientName] = useState("");
  const [serviceName, setServiceName] = useState("Corte y peinado");
  const [price, setPrice] = useState("350");

  // Busca si ya existe cita o bloqueo en la celda seleccionada
  const getAppointmentAt = (day: DayKey, time: string) =>
    appointments.find((item) => item.day === day && item.time === time);

  const activeAppointment = getAppointmentAt(
    selectedSlot.day,
    selectedSlot.time
  );

  // KPIs calculados en vivo
  const confirmedCount = appointments.filter(
    (a) => a.status === "confirmada"
  ).length;
  const pendingCount = appointments.filter(
    (a) => a.status === "pendiente"
  ).length;
  const blockedCount = appointments.filter(
    (a) => a.status === "bloqueado"
  ).length;

  // Cambia el estado de una cita (confirmar o cancelar)
  const updateStatus = (id: number, status: AppointmentStatus) => {
    setAppointments((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status } : item))
    );
  };

  // Libera el espacio eliminando la cita o el bloqueo
  const removeAppointment = (id: number) => {
    setAppointments((prev) => prev.filter((item) => item.id !== id));
  };

  // Crea una nueva cita en la celda seleccionada (evitando empalmes)
  const handleCreateAppointment = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (activeAppointment || !clientName.trim()) return;

    const newItem: Appointment = {
      id: Date.now(),
      day: selectedSlot.day,
      time: selectedSlot.time,
      service: serviceName.trim() || "Servicio general",
      client: clientName.trim(),
      duration: "45 min",
      price: Number(price) || 0,
      status: "confirmada",
    };

    setAppointments((prev) => [...prev, newItem]);
    setClientName("");
  };

  // Bloquea el horario seleccionado para que no se pueda reservar
  const handleBlockSlot = () => {
    if (activeAppointment) return;

    const blockItem: Appointment = {
      id: Date.now(),
      day: selectedSlot.day,
      time: selectedSlot.time,
      service: "Horario bloqueado",
      client: "Uso interno",
      duration: "60 min",
      price: 0,
      status: "bloqueado",
    };

    setAppointments((prev) => [...prev, blockItem]);
  };

  return (
    <div className="min-h-screen bg-[#0B0D17] text-slate-50 p-6 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Breadcrumb y encabezado */}
        <nav className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-slate-500 mb-3">
          <span>RIVON CORE</span>
          <span>/</span>
          <span className="text-[#9B6BFF]">BOOKING</span>
        </nav>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-slate-100 tracking-tight">
              RIVON Booking — Agenda semanal
            </h1>
            <p className="text-sm text-slate-400 mt-1">
              Gestiona reservas, evita empalmes y bloquea horarios desde un solo panel.
            </p>
          </div>

          <Link
            href="/booking"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#9B6BFF]/15 border border-[#9B6BFF]/40 text-[#C4A7FF] hover:bg-[#9B6BFF]/25 text-sm font-medium transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            Vista reserva cliente
          </Link>
        </div>

        {/* KPIs */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="relative overflow-hidden rounded-2xl bg-[#121524] p-5 border border-slate-800/70">
            <div className="absolute top-0 left-0 w-full h-1 bg-linear-to from-[#9B6BFF] to-purple-500/30" />
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-400 text-sm">Citas confirmadas</span>
              <div className="w-9 h-9 rounded-lg bg-purple-500/10 text-[#9B6BFF] flex items-center justify-center">
                <CheckCircle2 className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-bold tabular-nums text-[#9B6BFF]">
              {String(confirmedCount).padStart(2, "0")}
            </p>
          </div>

          <div className="rounded-2xl bg-[#121524] p-5 border border-slate-800/70">
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-400 text-sm">Por confirmar</span>
              <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-bold tabular-nums text-slate-100">
              {String(pendingCount).padStart(2, "0")}
            </p>
          </div>

          <div className="rounded-2xl bg-[#121524] p-5 border border-slate-800/70">
            <div className="flex items-center justify-between mb-3">
              <span className="text-slate-400 text-sm">Bloqueos activos</span>
              <div className="w-9 h-9 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center">
                <Lock className="w-4 h-4" />
              </div>
            </div>
            <p className="text-3xl font-bold tabular-nums text-slate-100">
              {String(blockedCount).padStart(2, "0")}
            </p>
          </div>
        </section>

        {/* Zona principal: Cuadrícula semanal + Panel lateral */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
          {/* Calendario semanal */}
          <section className="lg:col-span-2 rounded-2xl bg-[#121524] p-5 border border-slate-800/70 overflow-x-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-slate-100 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#9B6BFF]" />
                Semana actual
              </h2>
              <span className="text-xs text-slate-400">
                Haz clic en cualquier horario para gestionarlo
              </span>
            </div>

            <div className="min-w-135">
              {/* Cabecera de días */}
              <div className="grid grid-cols-[64px_repeat(5,1fr)] gap-2 mb-2">
                <div />
                {DAYS.map((day) => (
                  <div
                    key={day}
                    className="text-center text-xs font-mono uppercase tracking-wider text-slate-400 py-2"
                  >
                    {day}
                  </div>
                ))}
              </div>

              {/* Filas por horario */}
              <div className="space-y-2">
                {TIME_SLOTS.map((time) => (
                  <div
                    key={time}
                    className="grid grid-cols-[64px_repeat(5,1fr)] gap-2 items-stretch"
                  >
                    <div className="flex items-center justify-end pr-2 text-xs font-mono text-slate-500">
                      {time}
                    </div>

                    {DAYS.map((day) => {
                      const item = getAppointmentAt(day, time);
                      const isSelected =
                        selectedSlot.day === day && selectedSlot.time === time;

                      let cellStyle =
                        "bg-[#181C30]/40 border-slate-800/70 hover:border-[#9B6BFF]/50 text-slate-500";

                      if (item?.status === "confirmada") {
                        cellStyle =
                          "bg-[#9B6BFF]/20 border-[#9B6BFF]/50 text-slate-100";
                      } else if (item?.status === "pendiente") {
                        cellStyle =
                          "bg-amber-500/15 border-amber-500/40 text-amber-100";
                      } else if (item?.status === "cancelada") {
                        cellStyle =
                          "bg-red-500/10 border-red-500/30 text-red-300 line-through";
                      } else if (item?.status === "bloqueado") {
                        cellStyle =
                          "bg-slate-800/70 border-slate-700 text-slate-400";
                      }

                      return (
                        <button
                          key={`${day}-${time}`}
                          type="button"
                          onClick={() => setSelectedSlot({ day, time })}
                          className={`min-h-14.5 p-2 rounded-xl border text-left transition-all cursor-pointer ${cellStyle} ${
                            isSelected ? "ring-2 ring-[#9B6BFF]" : ""
                          }`}
                        >
                          {item ? (
                            <div>
                              <p className="text-xs font-semibold truncate">
                                {item.service}
                              </p>
                              <p className="text-[11px] opacity-75 truncate">
                                {item.client}
                              </p>
                            </div>
                          ) : (
                            <span className="text-[11px] opacity-40">Libre</span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Panel lateral: detalle de cita o creación rápida */}
          <section className="rounded-2xl bg-[#121524] p-6 border border-slate-800/70">
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-slate-800/80">
              <span className="text-xs font-mono uppercase tracking-wider text-slate-400">
                Horario seleccionado
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-[#9B6BFF]/15 text-[#C4A7FF] text-xs font-mono font-semibold">
                {selectedSlot.day} · {selectedSlot.time}
              </span>
            </div>

            {activeAppointment ? (
              <div className="space-y-4">
                <div>
                  <span className="text-xs font-mono uppercase text-slate-500">
                    Estado
                  </span>
                  <p className="text-sm font-semibold capitalize text-slate-100 mt-0.5">
                    {activeAppointment.status}
                  </p>
                </div>

                <div>
                  <span className="text-xs font-mono uppercase text-slate-500">
                    Servicio
                  </span>
                  <p className="text-base font-semibold text-slate-100 mt-0.5">
                    {activeAppointment.service}
                  </p>
                  {activeAppointment.price > 0 && (
                    <p className="text-xs text-[#C4A7FF] mt-0.5">
                      {activeAppointment.duration} · ${activeAppointment.price}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 text-sm text-slate-300 bg-[#181C30] p-3 rounded-xl">
                  <User className="w-4 h-4 text-slate-400 shrink-0" />
                  <span>{activeAppointment.client}</span>
                </div>

                <div className="pt-2 space-y-2">
                  {activeAppointment.status !== "bloqueado" && (
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(activeAppointment.id, "confirmada")
                        }
                        className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#9B6BFF] hover:bg-purple-500 text-[#0B0D17] font-semibold text-xs transition-colors cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Confirmar
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          updateStatus(activeAppointment.id, "cancelada")
                        }
                        className="flex items-center justify-center gap-1.5 py-2 rounded-xl bg-red-500/15 hover:bg-red-500/25 text-red-300 font-semibold text-xs transition-colors cursor-pointer"
                      >
                        <XCircle className="w-3.5 h-3.5" />
                        Cancelar
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => removeAppointment(activeAppointment.id)}
                    className="w-full flex items-center justify-center gap-1.5 py-2 rounded-xl bg-[#181C30] hover:bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700/70 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Liberar horario
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-slate-400">
                  Este espacio está disponible. Puedes agendar una cita manual o bloquearlo.
                </p>

                <form onSubmit={handleCreateAppointment} className="space-y-3">
                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                      Cliente
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      placeholder="Ej. Laura Gómez"
                      className="w-full rounded-xl bg-[#181C30] border border-slate-700/70 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#9B6BFF]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                      Servicio
                    </label>
                    <input
                      type="text"
                      value={serviceName}
                      onChange={(e) => setServiceName(e.target.value)}
                      className="w-full rounded-xl bg-[#181C30] border border-slate-700/70 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-[#9B6BFF]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-slate-400 mb-1">
                      Precio ($)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      className="w-full rounded-xl bg-[#181C30] border border-slate-700/70 px-3 py-2 text-sm text-slate-100 focus:outline-none focus:border-[#9B6BFF]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#9B6BFF] hover:bg-purple-500 text-[#0B0D17] font-semibold text-sm transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                    Agendar aquí
                  </button>
                </form>

                <button
                  type="button"
                  onClick={handleBlockSlot}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-[#181C30] hover:bg-slate-800 text-slate-300 text-xs font-medium border border-slate-700/70 transition-colors cursor-pointer"
                >
                  <Lock className="w-3.5 h-3.5" />
                  Bloquear horario
                </button>
              </div>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}