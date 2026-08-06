"use client";

import { WeatherData } from "../../types/weather";
import { calculateRisk } from "../../services/risk";

interface Props {
  weather: WeatherData | null;
}

export default function RiskPanel({
  weather,
}: Props) {

  if (!weather) {
    return (
      <div className="rounded-xl bg-slate-800 p-5 text-white">
        <h3 className="mb-4 text-xl font-bold">
          ⚠️ Análise de Risco
        </h3>

        <p>Carregando...</p>
      </div>
    );
  }

  const risk = calculateRisk(weather);

  return (
    <div
      className={`rounded-xl p-5 text-white ${risk.color}`}
    >
      <h3 className="text-xl font-bold">
        ⚠️ Análise de Risco
      </h3>

      <div className="mt-5 flex items-center justify-between">

        <div>
          <p className="text-sm opacity-80">
            Nível
          </p>

          <p className="text-3xl font-bold">
            {risk.level}
          </p>
        </div>

        <div className="text-right">
          <p className="text-sm opacity-80">
            Score
          </p>

          <p className="text-3xl font-bold">
            {risk.score}
          </p>
        </div>

      </div>

      <div className="mt-6">

        <h4 className="mb-2 font-semibold">
          Motivos
        </h4>

        <ul className="space-y-2">

          {risk.reasons.map((reason, index) => (

            <li
              key={index}
              className="rounded-lg bg-black/20 p-2"
            >
              • {reason}
            </li>

          ))}

        </ul>

      </div>

    </div>
  );
}