import { WeatherData } from "../types/weather";

export interface RiskAnalysis {
  level: "Baixo" | "Moderado" | "Alto";

  color: string;

  score: number;

  reasons: string[];
}

export function calculateRisk(
  weather: WeatherData
): RiskAnalysis {

  let score = 0;

  const reasons: string[] = [];

  if (weather.temperature > 35) {

    score += 20;

    reasons.push(
      "Temperatura acima de 35°C."
    );

  }

  if (weather.temperature < 10) {

    score += 15;

    reasons.push(
      "Temperatura abaixo de 10°C."
    );

  }

  if (weather.windspeed > 20) {

    score += 20;

    reasons.push(
      "Vento acima de 20 km/h."
    );

  }

  if (weather.windspeed > 35) {

    score += 20;

    reasons.push(
      "Rajadas fortes."
    );

  }

  if (weather.weathercode >= 51) {

    score += 30;

    reasons.push(
      "Precipitação detectada."
    );

  }

  let level: RiskAnalysis["level"] =
    "Baixo";

  let color =
    "bg-green-600";

  if (score >= 30) {

    level = "Moderado";

    color = "bg-yellow-500";

  }

  if (score >= 60) {

    level = "Alto";

    color = "bg-red-600";

  }

  if (reasons.length === 0) {

    reasons.push(
      "Nenhum fator crítico encontrado."
    );

  }

  return {

    level,

    color,

    score,

    reasons,

  };

}