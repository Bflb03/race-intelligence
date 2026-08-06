"use client";

import { MapPin, Flag, Calendar } from "lucide-react";

interface Props {
  name: string;
  city: string;
  state: string;
}

export default function CircuitPopup({
  name,
  city,
  state,
}: Props) {
  return (
    <div className="min-w-[220px] p-1">

      <h2 className="text-lg font-bold text-slate-900">
        {name}
      </h2>

      <div className="mt-3 flex items-center gap-2 text-sm text-slate-700">
        <MapPin size={16} />
        {city} - {state}
      </div>

      <div className="mt-2 flex items-center gap-2 text-sm text-slate-700">
        <Flag size={16} />
        Autódromo
      </div>

      <div className="mt-2 flex items-center gap-2 text-sm text-slate-700">
        <Calendar size={16} />
        Moto1000GP 2026
      </div>

      <button
        className="mt-4 w-full rounded-lg bg-green-600 py-2 text-white transition hover:bg-green-700"
      >
        Selecionar circuito
      </button>

    </div>
  );
}