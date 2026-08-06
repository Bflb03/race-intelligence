import { WeatherData } from "../types/weather";

export interface RaceReadiness {
  score: number;
  status: string;
  color: string;
}

export function calculateRaceReadiness(
  weather: WeatherData
): RaceReadiness {
  let score = 100;

  // Temperatura
  if (weather.temperature < 10) score -= 10;
  if (weather.temperature > 35) score -= 15;

  // Vento
  if (weather.windspeed > 20) score -= 15;
  if (weather.windspeed > 35) score -= 25;

  // Chuva
  if (weather.weathercode >= 51 && weather.weathercode <= 99) {
    score -= 20;
  }

  score = Math.max(0, Math.min(100, score));

  if (score >= 85) {
    return {
      score,
      status: "Excelente",
      color: "bg-green-600",
    };
  }

  if (score >= 70) {
    return {
      score,
      status: "Atenção",
      color: "bg-yellow-500",
    };
  }

  return {
    score,
    status: "Crítico",
    color: "bg-red-600",
  };
}