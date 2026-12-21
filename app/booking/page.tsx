"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  Phone,
  Sparkles,
  User,
} from "lucide-react";

type Service = {
  id: string;
  name: string;
  duration: string;
  price: number;
};

type DayOption = {
  id: string;
  label: string;
  shortDate: string;
  occupiedSlots: string[];
};

const SERVICES: Service[] = [
  { id: "corte", name: "Corte y peinado", duration: "45 min", price: 350 },
  { id: "color", name: "Color", duration: "90 min", price: 950 },
  { id: "express", name: "Peinado express", duration: "30 min", price: 250 },
];

const DAYS: DayOption[] = [
  { id: "jue", label: "Jueves 10", shortDate: "Jue 10", occupiedSlots: ["10:00", "13:00"] },
  { id: "vie", label: "Viernes 11", shortDate: "Vie 11", occupiedSlots: ["12:30"] },
  { id: "sab", label: "Sábado 12", shortDate: "Sáb 12", occupiedSlots: ["10:00", "11:30"] },
];

const ALL_TIMES = ["10:00", "11:30", "12:30", "15:00", "16:30"];

export default function PublicBookingPage() {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(SERVICES[0].id);
  const [selectedDayId, setSelectedDayId] = useState<string>(DAYS[1].id);
  const [selectedTime, setSelectedTime] = useState<string>("11:30");

  const [clientName, setClientName] = useState("");
  const [clientPhone, setClientPhone] = useState("");
  const [isConfirmed, setIsConfirmed] = useState(false);

  const selectedService =
    SERVICES.find((s) => s.id === selectedServiceId) ?? SERVICES[0];
  const selectedDay = DAYS.find((d) => d.id === selectedDayId) ?? DAYS[0];

  // Al cambiar de día, limpia el horario si justo estaba ocupado en el nuevo día
  const handleSelectDay = (day: DayOption) => {
    setSelectedDayId(day.id);
    if (day.occupiedSlots.includes(selectedTime)) {
      const firstFree = ALL_TIMES.find((t) => !day.occupiedSlots.includes(t));
      setSelectedTime(firstFree ?? "");
    }
  };

  const handleConfirm = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedTime || !clientName.trim()) return;
    setIsConfirmed(true);
  };

  const handleReset = () => {
    setIsConfirmed(false);
    setClientName("");
    setClientPhone("");
  };

  return (
    <div className="min-h-screen bg-[#0B0D17] text-slate-50 px-4 py-8 flex flex-col items-center">
      <div className="w-full max-w-md">
        {/* Enlace discreto para volver al panel en pruebas */}
        <div className="flex items-center justify-between mb-6">
          <Link
            href="/core/booking"
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-[#C4A7FF] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Volver a Core
          </Link>
          <span className="text-[11px] font-mono uppercase tracking-widest text-slate-500">
            RIVON BOOKING
          </span>
        </div>

        {/* Tarjeta principal estilo móvil */}
        <main className="rounded-3xl bg-[#121524] border border-[#9B6BFF]/30 p-6 shadow-[0_0_40px_-15px_rgba(155,107,255,0.35)]">
          {/* Encabezado del negocio */}
          <header className="mb-6 pb-5 border-b border-slate-800/80">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-[#C4A7FF] mb-1">
              <Sparkles className="w-3.5 h-3.5" />
              Reserva en línea
            </div>
            <h1 className="text-2xl font-bold text-slate-100 tracking-tight">
              Estudio Nube
            </h1>
            <p className="text-xs text-slate-400 mt-1">
              Elige servicio y horario disponible. Confirmación al instante.
            </p>
          </header>

          {isConfirmed ? (
            /* Pantalla de confirmación */
            <div className="py-4 text-center space-y-5">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#9B6BFF]/15 text-[#9B6BFF] flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <h2 className="text-xl font-bold text-slate-100">
                  ¡Cita confirmada!
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Te esperamos, {clientName}.
                </p>
              </div>

              <div className="rounded-2xl bg-[#181C30] border border-slate-800 p-4 text-left space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-400">Servicio</span>
                  <span className="font-semibold text-slate-100">
                    {selectedService.name}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Fecha y hora</span>
                  <span className="font-semibold text-[#C4A7FF]">
                    {selectedDay.label} · {selectedTime}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Duración / Precio</span>
                  <span className="font-mono text-slate-200">
                    {selectedService.duration} · ${selectedService.price}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleReset}
                className="w-full py-3 rounded-xl bg-[#181C30] hover:bg-slate-800 text-slate-200 text-sm font-medium border border-slate-700/70 transition-colors cursor-pointer"
              >
                Agendar otra cita
              </button>
            </div>
          ) : (
            /* Flujo de reserva */
            <form onSubmit={handleConfirm} className="space-y-6">
              {/* 1. Selección de servicio */}
              <section>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                  1. Elige un servicio
                </label>
                <div className="space-y-2">
                  {SERVICES.map((service) => {
                    const active = service.id === selectedServiceId;
                    return (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => setSelectedServiceId(service.id)}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                          active
                            ? "bg-[#9B6BFF]/20 border-[#9B6BFF] text-slate-50"
                            : "bg-[#181C30]/70 border-slate-800 text-slate-300 hover:border-slate-700"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-semibold text-sm">
                            {service.name}
                          </span>
                          <span className="font-mono text-sm font-bold text-[#C4A7FF]">
                            ${service.price}
                          </span>
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {service.duration}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 2. Selección de día */}
              <section>
                <label className="block text-xs font-mono uppercase tracking-wider text-slate-400 mb-2.5">
                  2. Elige el día
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {DAYS.map((day) => {
                    const active = day.id === selectedDayId;
                    return (
                      <button
                        key={day.id}
                        type="button"
                        onClick={() => handleSelectDay(day)}
                        className={`py-2.5 px-2 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                          active
                            ? "bg-[#9B6BFF]/20 border-[#9B6BFF] text-slate-50"
                            : "bg-[#181C30]/70 border-slate-800 text-slate-400 hover:border-slate-700"
                        }`}
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        {day.shortDate}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 3. Selección de horario */}
              <section>
                <div className="flex items-center justify-between mb-2.5">
                  <label className="text-xs font-mono uppercase tracking-wider text-slate-400">
                    3. Horarios — {selectedDay.label}
                  </label>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {ALL_TIMES.map((time) => {
                    const isOccupied = selectedDay.occupiedSlots.includes(time);
                    const isSelected = selectedTime === time && !isOccupied;

                    return (
                      <button
                        key={time}
                        type="button"
                        disabled={isOccupied}
                        onClick={() => setSelectedTime(time)}
                        className={`py-2.5 rounded-xl text-xs font-mono font-semibold border transition-all ${
                          isOccupied
                            ? "bg-slate-900/50 border-slate-800/60 text-slate-600 line-through cursor-not-allowed"
                            : isSelected
                            ? "bg-[#9B6BFF] border-[#9B6BFF] text-[#0B0D17] shadow-[0_0_15px_rgba(155,107,255,0.45)] cursor-pointer"
                            : "bg-[#181C30] border-slate-800 text-slate-200 hover:border-[#9B6BFF]/60 cursor-pointer"
                        }`}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* 4. Datos mínimos del cliente */}
              <section className="space-y-3 pt-1">
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="Tu nombre"
                    className="w-full rounded-xl bg-[#181C30] border border-slate-700/70 pl-10 pr-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#9B6BFF]"
                  />
                </div>

                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    value={clientPhone}
                    onChange={(e) => setClientPhone(e.target.value)}
                    placeholder="WhatsApp para recordatorio (opcional)"
                    className="w-full rounded-xl bg-[#181C30] border border-slate-700/70 pl-10 pr-3.5 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-[#9B6BFF]"
                  />
                </div>
              </section>

              {/* Acción principal */}
              <button
                type="submit"
                disabled={!selectedTime}
                className="w-full py-3.5 rounded-2xl bg-[#9B6BFF] hover:bg-purple-500 disabled:opacity-40 text-[#0B0D17] font-bold text-sm transition-colors cursor-pointer shadow-lg"
              >
                Confirmar cita · ${selectedService.price}
              </button>
            </form>
          )}
        </main>
      </div>
    </div>
  );
}