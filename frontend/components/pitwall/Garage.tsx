"use client";

import { FormEvent, useEffect, useState } from "react";

const fields = ["Sessão", "Pneu D", "Pneu T", "Pressão D", "Pressão T", "Suspensão", "Relação", "Combustível", "Observações"];
type Row = Record<string, string>;
const KEY = "w2v-acertos";

export default function Garage({ circuit }: { circuit: string }) {
  const [rows, setRows] = useState<Row[]>([]);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setRows(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
    } catch {}
  }, []);

  function save(next: Row[]) {
    setRows(next);
    try {
      localStorage.setItem(KEY, JSON.stringify(next));
    } catch {
      alert("Não foi possível salvar neste aparelho.");
    }
  }

  function add(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Row;
    save([{ Quando: new Date().toLocaleString("pt-BR"), Pista: circuit, ...values }, ...rows]);
    form.reset();
  }

  function download() {
    const cols = ["Quando", "Pista", ...fields];
    const esc = (v = "") => `"${v.replace(/"/g, '""')}"`;
    const csv = [cols, ...rows.map((r) => cols.map((c) => r[c]))].map((l) => l.map(esc).join(";")).join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob(["\uFEFF" + csv], { type: "text/csv" }));
    a.download = "acertos-w2v.csv";
    a.click();
  }

  return (
    <section className="space-y-3">
      <p className="text-sm text-accent">Salvo só neste aparelho e navegador. Baixe o CSV ao fim do dia.</p>
      <form onSubmit={add} className="grid grid-cols-2 gap-2 md:grid-cols-3">
        {fields.map((f) => (
          <label key={f} className="text-xs uppercase text-muted">
            {f}
            <input name={f} required={f === "Sessão"} className="field mt-1 normal-case" />
          </label>
        ))}
        <button className="btn col-span-full">Registrar acerto</button>
      </form>
      {rows.map((r, i) => (
        <div key={i} className="card text-sm">
          <p className="font-bold">{r["Sessão"]} · {r.Pista} <span className="text-muted">{r.Quando}</span></p>
          <p className="text-muted">{fields.slice(1).filter((f) => r[f]).map((f) => `${f}: ${r[f]}`).join(" | ")}</p>
          <button onClick={() => confirm("Apagar este registro?") && save(rows.filter((_, k) => k !== i))} className="text-xs text-red-500">Apagar</button>
        </div>
      ))}
      {rows.length > 0 && <button onClick={download} className="btn-ghost">Baixar CSV</button>}
    </section>
  );
}
