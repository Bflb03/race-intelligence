"use client";

import Link from "next/link";
import { useState } from "react";
import { demoLaps } from "../components/pitwall/aim";
import Garage from "../components/pitwall/Garage";
import Social from "../components/pitwall/Social";
import Telemetry from "../components/pitwall/Telemetry";
import Weather from "../components/pitwall/Weather";
import { circuits } from "../data/circuits";

const tabs = ["Pista", "Telemetria", "Mecânica", "Social"];

export default function PitWall() {
  const [tab, setTab] = useState(tabs[0]);
  const [data, setData] = useState(() => ({ laps: demoLaps(), isDemo: true, id: 0 }));
  const [circuit, setCircuit] = useState(circuits[0]);

  return (
    <main className="min-h-screen bg-black p-4 text-white md:p-8">
      <header className="flex flex-wrap items-end justify-between gap-3 border-b-4 border-yellow-400 pb-3">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-yellow-400">
            W2V Racing · Moto1000GP
          </p>
          <h1 className="text-3xl font-black italic uppercase">Race Intelligence</h1>
        </div>
        <div className="flex gap-4 text-sm text-zinc-400 underline">
          <Link href="/publico">Página pública</Link>
          <Link href="/mapa">Mapa e eventos</Link>
        </div>
      </header>

      <nav className="my-4 flex flex-wrap gap-2">
        {circuits.map((c) => (
          <button
            key={c.id}
            onClick={() => setCircuit(c)}
            className={`px-4 py-2 text-sm font-bold uppercase ${
              c.id === circuit.id ? "bg-yellow-400 text-black" : "bg-zinc-900"
            }`}
          >
            {c.city}
          </button>
        ))}
      </nav>

      <p className="mb-4 text-sm text-zinc-400">
        {circuit.name} · {circuit.length.toFixed(3)} km · {circuit.turns} curvas · {circuit.altitude} m
      </p>

      <div className="mb-4 flex flex-wrap gap-4 border-b border-zinc-800">
        {tabs.map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`pb-2 font-black uppercase italic ${t === tab ? "border-b-4 border-yellow-400" : "text-zinc-500"}`}>
            {t}
          </button>
        ))}
      </div>

      <div hidden={tab !== "Pista"}>
        <Weather key={circuit.id} circuit={circuit} />
      </div>
      <div hidden={tab !== "Telemetria"}>
        <Telemetry laps={data.laps} isDemo={data.isDemo} onLoad={(laps) => setData({ laps, isDemo: false, id: data.id + 1 })} />
      </div>
      <div hidden={tab !== "Mecânica"}>
        <Garage circuit={circuit.city} />
      </div>
      <div hidden={tab !== "Social"}>
        <Social laps={data.laps} isDemo={data.isDemo} track={circuit.city} />
      </div>
    </main>
  );
}
