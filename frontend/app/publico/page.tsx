"use client";

import { useState } from "react";
import Weather from "../../components/pitwall/Weather";
import { circuits } from "../../data/circuits";

export default function Publico() {
  const [circuit, setCircuit] = useState(circuits[0]);

  return (
    <main className="mx-auto min-h-screen w-full max-w-3xl space-y-4 p-4">
      <h1 className="border-b-4 border-accent pb-3 text-3xl font-black italic uppercase">W2V Racing</h1>
      <select aria-label="Autódromo" onChange={(e) => setCircuit(circuits[+e.target.value])} className="field">
        {circuits.map((c, i) => <option key={c.id} value={i}>{c.name} · {c.city}</option>)}
      </select>
      <Weather key={circuit.id} circuit={circuit} />
    </main>
  );
}
