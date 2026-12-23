"use client";

import Link from "next/link";
import { Gauge, Share2, Wrench } from "lucide-react";
import { useStore } from "../components/app/store";
import { fmt } from "../components/pitwall/aim";
import Weather from "../components/pitwall/Weather";
import { getNextRace } from "../services/calendar";

const actions = [
  { href: "/telemetria", title: "Analisar voltas", text: "Carregar CSV da AiM", icon: Gauge },
  { href: "/mecanica", title: "Registrar acerto", text: "Pneus, pressões, suspensão", icon: Wrench },
  { href: "/social", title: "Criar story", text: "Imagem e legenda", icon: Share2 },
];

export default function Inicio() {
  const { circuit, laps, isDemo } = useStore();
  const race = getNextRace();
  const full = laps.filter((l) => !l.partial);

  return (
    <>
      <Weather circuit={circuit} compact />

      <div className="grid gap-3 sm:grid-cols-3">
        {actions.map(({ href, title, text, icon: Icon }) => (
          <Link key={href} href={href} className="card hover:border-accent">
            <Icon className="text-accent" />
            <p className="mt-3 text-lg font-bold">{title}</p>
            <p className="text-sm text-muted">{text}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-3 md:grid-cols-3">
        <div className="card">
          <p className="label">Melhor volta</p>
          <p className="mt-2 font-mono text-3xl font-bold">{isDemo || !full.length ? "--" : fmt(Math.min(...full.map((l) => l.time)))}</p>
          <p className="text-sm text-muted">{isDemo ? "Nenhum arquivo carregado" : "Do arquivo carregado"}</p>
        </div>
        <div className="card">
          <p className="label">Próxima etapa</p>
          <p className="mt-2 text-2xl font-bold">{race?.city ?? "A definir"}</p>
          <p className="text-sm text-muted">{race ? `${race.start.split("-").reverse().join("/")} a ${race.end.split("-").reverse().join("/")}` : "Calendário ainda não cadastrado"}</p>
        </div>
        <div className="card">
          <p className="label">Pista</p>
          <p className="mt-2 text-2xl font-bold">{circuit.length.toFixed(3)} km · {circuit.turns} curvas</p>
          <p className="text-sm text-muted">{circuit.direction} · {circuit.altitude} m · recorde cadastrado {circuit.lapRecord}</p>
        </div>
      </div>
    </>
  );
}
