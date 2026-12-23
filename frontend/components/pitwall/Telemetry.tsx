"use client";

import { useState } from "react";
import { fmt, Lap, parseAim, Point, sectors } from "./aim";

function Chart({ a, b, field, title }: { a: Point[]; b: Point[]; field: "speed" | "rpm"; title: string }) {
  const all = [...a, ...b].filter((p) => p[field] !== null);
  if (!all.length) return <p className="card text-sm text-muted">{title}: canal não encontrado no arquivo.</p>;
  const maxD = Math.max(...all.map((p) => p.d)) || 1;
  const min = Math.min(...all.map((p) => (p[field] as number)));
  const max = Math.max(...all.map((p) => (p[field] as number)));
  const line = (pts: Point[]) =>
    pts
      .map((p) => `${(p.d / maxD) * 1000},${190 - (((p[field] as number) - min) / (max - min || 1)) * 180}`)
      .join(" ");

  return (
    <div className="card">
      <div className="flex justify-between text-xs uppercase text-muted">
        <span>{title}</span>
        <span>
          {Math.round(min)} a {Math.round(max)}
        </span>
      </div>
      <svg viewBox="0 0 1000 200" preserveAspectRatio="none" className="mt-2 h-48 w-full" role="img" aria-label={title}>
        <polyline points={line(a)} fill="none" stroke="#facc15" strokeWidth="2" vectorEffect="non-scaling-stroke" />
        <polyline points={line(b)} fill="none" stroke="#38bdf8" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
    </div>
  );
}

export default function Telemetry({ laps, isDemo, onLoad }: { laps: Lap[]; isDemo: boolean; onLoad: (laps: Lap[]) => void }) {
  const [pick, setPick] = useState<[number, number]>(() => {
    const order = laps.map((l, k) => ({ l, k })).filter((x) => !x.l.partial).sort((x, y) => x.l.time - y.l.time);
    return [order[0]?.k ?? 0, order[1]?.k ?? order[0]?.k ?? 0];
  });
  const [error, setError] = useState("");

  async function load(file?: File) {
    if (!file) return;
    try {
      const next = parseAim(await file.text());
      const order = next.map((l, k) => ({ l, k })).filter((x) => !x.l.partial).sort((x, y) => x.l.time - y.l.time);
      setPick([order[0]?.k ?? 0, order[1]?.k ?? order[0]?.k ?? 0]);
      onLoad(next);
      setError("");
    } catch (e) {
      setError((e as Error).message);
    }
  }

  const a = laps[pick[0]] ?? laps[0];
  const b = laps[pick[1]] ?? laps[0];
  const delta = b.time - a.time;
  const full = laps.filter((l) => !l.partial);
  const best = Math.min(...full.map((l) => l.time));
  const bestSectors = [0, 1, 2].map((i) => Math.min(...full.map((l) => sectors(l)[i])));

  return (
    <section className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted">Race Studio → exportar em CSV → carregar aqui</p>
        <label className="cursor-pointer btn">
          Carregar CSV da AiM
          <input type="file" accept=".csv" className="sr-only" onChange={(e) => load(e.target.files?.[0])} />
        </label>
      </div>
      {isDemo && <p className="rounded-xl border border-accent p-3 text-sm text-accent">DEMONSTRAÇÃO: dados inventados, não são da moto.</p>}
      {error && <p className="rounded-xl bg-red-600 p-3 text-sm">{error}</p>}

      <div className="grid gap-3 md:grid-cols-4">
        {[["Melhor volta", fmt(best)], ["Ideal (melhores trechos)", fmt(bestSectors.reduce((x, y) => x + y))], ["Voltas completas", String(full.length)], ["Diferença B − A", `${delta > 0 ? "+" : ""}${delta.toFixed(3)} s`]].map(([k, v]) => (
          <div key={k} className="card">
            <p className="text-xs uppercase text-muted">{k}</p>
            <p className="font-mono text-2xl font-bold">{v}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-3 text-sm">
        {[0, 1].map((i) => (
          <label key={i} className={i ? "text-sky-400" : "text-accent"}>
            Volta {i ? "B" : "A"}{" "}
            <select value={pick[i]} onChange={(e) => setPick(i ? [pick[0], +e.target.value] : [+e.target.value, pick[1]])} className="rounded-lg bg-raised p-1">
              {laps.map((l, k) => <option key={l.n} value={k}>{l.n} · {fmt(l.time)}</option>)}
            </select>
          </label>
        ))}
      </div>

      <Chart a={a.points} b={b.points} field="speed" title="Velocidade (km/h) × distância" />
      <Chart a={a.points} b={b.points} field="rpm" title="RPM × distância" />

      <div className="card overflow-x-auto">
        <table className="w-full text-right font-mono text-sm">
          <thead className="text-muted">
            <tr><th className="text-left">Volta</th><th>Tempo</th><th>Trecho 1</th><th>Trecho 2</th><th>Trecho 3</th><th>Máx. km/h</th></tr>
          </thead>
          <tbody>
            {laps.map((l) => (
              <tr key={l.n} className={`border-t border-line ${l.partial ? "text-zinc-600" : ""}`}>
                <td className="py-1 text-left">{l.n}{l.partial ? " (box)" : ""}</td>
                <td className={!l.partial && l.time === best ? "text-fuchsia-400" : ""}>{fmt(l.time)}</td>
                {sectors(l).map((s, i) => <td key={i} className={!l.partial && s === bestSectors[i] ? "text-fuchsia-400" : ""}>{s.toFixed(3)}</td>)}
                <td>{Math.round(Math.max(...l.points.map((p) => p.speed)))}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="text-xs text-muted">Trechos são terços da volta por distância, não os setores oficiais da pista.</p>
    </section>
  );
}
