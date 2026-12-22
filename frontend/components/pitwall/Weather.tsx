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

export default function Weather({ circuit }: { circuit: Circuit }) {
  const [data, setData] = useState<Forecast | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const res = await fetch(
          `/api/weather?lat=${circuit.lat}&lon=${circuit.lng}`
        );
        if (!res.ok) throw new Error();
        const json: Forecast = await res.json();
        if (active) {
          setData(json);
          setFailed(false);
        }
      } catch {
        if (active) {
          setData(null);
          setFailed(true);
        }
      }
    }

    load();
    const timer = setInterval(load, 5 * 60 * 1000);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, [circuit]);

  if (!data) {
    return (
      <div className="border border-zinc-800 bg-zinc-950 p-6 text-zinc-400">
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
  const hours = h.time.slice(start, start + 12).map((t, i) => ({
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
      <div className={`p-5 ${v.tone}`}>
        <p className="text-4xl font-black italic">{v.label}</p>
        <p className="text-sm font-semibold">
          Maior chance de chuva nas próximas 3 h: {rain}%
        </p>
      </div>

      <div className="grid grid-cols-2 gap-px bg-zinc-800 md:grid-cols-4">
        {stats.map(([label, value]) => (
          <div key={label} className="bg-zinc-950 p-4">
            <p className="text-xs uppercase text-zinc-500">{label}</p>
            <p className="font-mono text-2xl font-bold">{value}</p>
          </div>
        ))}
      </div>

      <div className="flex gap-px overflow-x-auto bg-zinc-800">
        {hours.map((x, i) => (
          <div key={i} className="min-w-20 flex-1 bg-zinc-950 p-2 text-center">
            <p className="text-xs text-zinc-500">{x.time}</p>
            <div className="relative my-2 h-16 bg-zinc-900">
              <div
                className="absolute bottom-0 w-full bg-sky-500"
                style={{ height: `${x.rain}%` }}
              />
            </div>
            <p className="font-mono text-sm">{x.rain}%</p>
            <p className="font-mono text-sm text-zinc-400">
              {Math.round(x.temp)}°
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
