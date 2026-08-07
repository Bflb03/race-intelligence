import { WeatherData } from "../types/weather";

export interface RaceReadiness {
  score: number;
  status: string;
  color: string;

  weatherScore: number;
  circuitScore: number;
  nasaScore: number;
  riskScore: number;
  calendarScore: number;
}

export function calculateRaceReadiness(
  weather: WeatherData
): RaceReadiness {

  let weatherScore = 35;

  // Temperatura
  if (weather.temperature < 10) weatherScore -= 5;
  if (weather.temperature > 35) weatherScore -= 8;

  // Vento
  if (weather.windspeed > 20) weatherScore -= 8;
  if (weather.windspeed > 35) weatherScore -= 12;

  // Chuva
  if (weather.weathercode >= 51 && weather.weathercode <= 99) {
    weatherScore -= 10;
  }

  weatherScore = Math.max(0, weatherScore);

  const circuitScore = 15;
  const nasaScore = 20;
  const riskScore = 15;
  const calendarScore = 15;

  const score =
    weatherScore +
    circuitScore +
    nasaScore +
    riskScore +
    calendarScore;

  if (score >= 85) {
    return {
      score,
      status: "Excelente",
      color: "bg-green-600",

      weatherScore,
      circuitScore,
      nasaScore,
      riskScore,
      calendarScore,
    };
  }

  if (score >= 70) {
    return {
      score,
      status: "Atenção",
      color: "bg-yellow-500",

      weatherScore,
      circuitScore,
      nasaScore,
      riskScore,
      calendarScore,
    };
  }

  return {
    score,
    status: "Crítico",
    color: "bg-red-600",

    weatherScore,
    circuitScore,
    nasaScore,
    riskScore,
    calendarScore,
  };
}