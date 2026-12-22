"use client";

import { useState } from "react";
import Weather from "../../components/pitwall/Weather";
import { circuits } from "../../data/circuits";

export default function Publico() {
  const [circuit, setCircuit] = useState(circuits[0]);

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl space-y-4 bg-black p-4 text-white">
      <h1 className="border-b-4 border-yellow-400 pb-3 text-3xl font-black italic uppercase">W2V Racing</h1>
      <select aria-label="Autódromo" onChange={(e) => setCircuit(circuits[+e.target.value])} className="w-full bg-zinc-900 p-3">
        {circuits.map((c, i) => <option key={c.id} value={i}>{c.name} · {c.city}</option>)}
      </select>
      <Weather key={circuit.id} circuit={circuit} />
    </main>
  );
}
