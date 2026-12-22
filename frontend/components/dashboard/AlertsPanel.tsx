"use client";

interface Props {
  temperature?: number;
  windspeed?: number;
  weatherCode?: number;
}

export default function AlertsPanel({
  temperature,
  windspeed,
  weatherCode,
}: Props) {

  const alerts: string[] = [];

  if (
    temperature !== undefined &&
    temperature > 35
  ) {
    alerts.push("🔥 Temperatura muito elevada.");
  }

  if (
    temperature !== undefined &&
    temperature < 10
  ) {
    alerts.push("🧊 Temperatura muito baixa.");
  }

  if (
    windspeed !== undefined &&
    windspeed > 25
  ) {
    alerts.push("💨 Vento forte para motos.");
  }

  if (
    weatherCode !== undefined &&
    weatherCode >= 51
  ) {
    alerts.push("🌧️ Possibilidade de pista molhada.");
  }

  if (alerts.length === 0) {
    alerts.push(
      temperature === undefined
        ? "⏳ Sem dados de clima."
        : "✅ Nenhum alerta crítico."
    );
  }

  return (

    <div className="rounded-xl bg-slate-800 p-5">

      <h3 className="mb-4 text-xl font-bold">
        🚨 Alertas Inteligentes
      </h3>

      <div className="space-y-3">

        {alerts.map((alert, index) => (

          <div
            key={index}
            className="rounded-lg bg-slate-700 p-3"
          >
            {alert}
          </div>

        ))}

      </div>

    </div>

  );

}