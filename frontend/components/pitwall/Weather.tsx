"use client";

import { useEffect, useState } from "react";
import type { Circuit } from "../../types/circuit";

interface Forecast {
  temperature: number;
  windspeed: number;
  weathercode: number;
  humidity: number;
  pressure: number;
  time: string;
  hourly: {
    time: string[];
    temperature_2m: number[];
    precipitation_probability: number[];
    wind_speed_10m: number[];
    weather_code: number[];
  };
}

function verdict(rain: number, wet: boolean) {
  if (wet || rain >= 60)
    return { label: "PREPARAR CHUVA", tone: "bg-red-600" };
  if (rain >= 30)
    return { label: "ATENÇÃO", tone: "bg-amber-400 text-black" };
  return { label: "SEM CHUVA À VISTA", tone: "bg-emerald-500 text-black" };
}

export function useForecast(circuit: Circuit) {
  const [state, setState] = useState<{ id: string; data: Forecast | null } | null>(null);

  useEffect(() => {
    let active = true;

    async function load() {
      let data: Forecast | null = null;
      try {
        const res = await fetch(`/api/weather?lat=${circuit.lat}&lon=${circuit.lng}`);
        if (res.ok) data = await res.json();
      } catch {}
      if (active) setState({ id: circuit.id, data });
    }

    load();
    const timer = setInterval(load, 5 * 60 * 1000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [circuit]);

  const current = state?.id === circuit.id ? state : null;
  return { data: current?.data ?? null, failed: current !== null && current.data === null };
}

export default function Weather({ circuit, compact = false }: { circuit: Circuit; compact?: boolean }) {
  const { data, failed } = useForecast(circuit);

  if (!data) {
    return (
      <div className="card text-muted">
        {failed
          ? "⚠️ Clima indisponível. Sem previsão, não há indicação de pista."
          : "Carregando previsão..."}
      </div>
    );
  }

  const h = data.hourly;
  // Horas a partir da hora atual no autódromo
  const start = Math.max(
    0,
    h.time.findIndex((t) => t.slice(0, 13) >= data.time.slice(0, 13))
  );
  const hours = h.time.slice(start, start + (compact ? 6 : 12)).map((t, i) => ({
    time: t.slice(11, 16),
    temp: h.temperature_2m[start + i],
    rain: h.precipitation_probability[start + i],
    wind: h.wind_speed_10m[start + i],
    code: h.weather_code[start + i],
  }));

  const next3 = hours.slice(0, 3);
  const rain = Math.max(...next3.map((x) => x.rain));
  const wet =
    data.weathercode >= 51 || next3.some((x) => x.code >= 51);
  const v = verdict(rain, wet);

  const stats = [
    ["Ar", `${data.temperature}°C`],
    ["Vento", `${data.windspeed} km/h`],
    ["Umidade", `${data.humidity}%`],
    ["Pressão", `${Math.round(data.pressure)} hPa`],
  ];

  return (
    <div className="space-y-3">
      <div className={`rounded-2xl p-6 ${v.tone}`}>
        <p className="text-xs font-bold uppercase tracking-wider">Pista agora</p>
        <p className="text-4xl font-black italic">{v.label}</p>
        <p className="text-sm font-semibold">
          Maior chance de chuva nas próximas 3 h: {rain}%
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="card">
            <p className="text-xs uppercase text-muted">{label}</p>
            <p className="font-mono text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <div className="card flex gap-2 overflow-x-auto">
        {hours.map((x, i) => (
          <div key={i} className="min-w-16 flex-1 text-center">
            <p className="text-xs text-muted">{x.time}</p>
            <div className="relative my-2 h-16 overflow-hidden rounded-lg bg-raised">
              <div
                className="absolute bottom-0 w-full bg-sky-500"
                style={{ height: `${x.rain}%` }}
              />
            </div>
            <p className="font-mono text-sm">{x.rain}%</p>
            <p className="font-mono text-sm text-muted">
              {Math.round(x.temp)}°
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
