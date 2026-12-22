"use client";

interface Props {
  score?: number;
  temperature?: number;
  windspeed?: number;
  weather?: string;
}

export default function ExecutiveSummary({
  score,
  temperature,
  windspeed,
  weather,
}: Props) {

  let color = "bg-green-600";
  let title = "Excelente";

  if (score === undefined) {
    color = "bg-slate-700";
    title = "Sem dados";
  }

  if ((score ?? 100) < 85) {
    color = "bg-yellow-500";
    title = "Atenção";
  }

  if ((score ?? 100) < 70) {
    color = "bg-red-600";
    title = "Crítico";
  }

  return (

    <div className={`rounded-xl ${color} p-5`}>

      <h3 className="text-xl font-bold">
        📋 Resumo Executivo
      </h3>

      <p className="mt-4 text-lg font-semibold">
        Status Geral: {title}
      </p>

      <ul className="mt-4 space-y-2 text-sm">

        <li>
          🌡️ Temperatura: {temperature ?? "--"}°C
        </li>

        <li>
          💨 Vento: {windspeed ?? "--"} km/h
        </li>

        <li>
          🌤️ Condição: {weather ?? "--"}
        </li>

        <li>
          🏁 Race Score: {score ?? "--"}/100
        </li>

      </ul>

    </div>

  );

}