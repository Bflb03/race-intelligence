"use client";

import { useState } from "react";
import { fmt, Lap } from "./aim";

export default function Social({ laps, isDemo, track }: { laps: Lap[]; isDemo: boolean; track: string }) {
  const [rider, setRider] = useState("");
  const [session, setSession] = useState("Treino livre");
  const full = laps.filter((l) => !l.partial);
  const best = fmt(Math.min(...full.map((l) => l.time)));
  const top = Math.round(Math.max(...full.flatMap((l) => l.points.map((p) => p.speed))));
  const caption = `${session} em ${track} 🏁\n${rider || "Nosso piloto"}: melhor volta ${best}, máxima de ${top} km/h.\n#W2VRacing #Moto1000GP`;

  function story() {
    const c = document.createElement("canvas");
    c.width = 1080;
    c.height = 1920;
    const g = c.getContext("2d")!;
    g.fillStyle = "#000";
    g.fillRect(0, 0, 1080, 1920);
    g.fillStyle = "#facc15";
    g.fillRect(0, 260, 1080, 14);
    const text = (t: string, y: number, size: number, color = "#fff") => {
      g.fillStyle = color;
      g.font = `italic 900 ${size}px Arial`;
      g.fillText(t.toUpperCase(), 80, y, 920);
    };
    text("W2V Racing", 220, 100, "#facc15");
    text(session, 480, 70);
    text(track, 580, 60, "#a1a1aa");
    text(rider, 800, 90);
    text("Melhor volta", 1040, 50, "#facc15");
    text(best, 1240, 220);
    text(`Máxima ${top} km/h`, 1400, 60);
    text("Moto1000GP", 1800, 60, "#a1a1aa");
    const a = document.createElement("a");
    a.href = c.toDataURL("image/png");
    a.download = "story-w2v.png";
    a.click();
  }

  return (
    <section className="max-w-xl space-y-3">
      {isDemo && <p className="border border-yellow-400 p-2 text-sm text-yellow-400">Carregue um CSV real na aba Telemetria para liberar o story.</p>}
      <input value={rider} onChange={(e) => setRider(e.target.value)} placeholder="Nome do piloto" aria-label="Nome do piloto" className="w-full bg-zinc-900 p-2" />
      <input value={session} onChange={(e) => setSession(e.target.value)} aria-label="Nome da sessão" className="w-full bg-zinc-900 p-2" />
      {!isDemo && <pre className="whitespace-pre-wrap bg-zinc-950 p-4 text-sm">{caption}</pre>}
      <div className="flex gap-2">
        <button disabled={isDemo} onClick={story} className="bg-yellow-400 px-4 py-2 font-bold text-black disabled:opacity-40">Baixar story (PNG)</button>
        <button disabled={isDemo} onClick={() => navigator.clipboard.writeText(caption)} className="border border-zinc-600 px-4 py-2 disabled:opacity-40">Copiar legenda</button>
      </div>
    </section>
  );
}
