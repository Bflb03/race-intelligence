import { WeatherData } from "../types/weather";

export async function getWeather(
  lat: number,
  lon: number
): Promise<WeatherData> {
  const response = await fetch(
    `/api/weather?lat=${lat}&lon=${lon}`
  );

  if (!response.ok) {
    throw new Error("Clima indisponível");
  }

  return response.json();
}

export function weatherDescription(
  code: number
): string {
  switch (code) {
    case 0:
      return "☀️ Céu limpo";

    case 1:
    case 2:
    case 3:
      return "⛅ Parcialmente nublado";

    case 45:
    case 48:
      return "🌫️ Neblina";

    case 51:
    case 53:
    case 55:
      return "🌦️ Chuvisco";

    case 61:
    case 63:
    case 65:
      return "🌧️ Chuva";

    case 71:
    case 73:
    case 75:
      return "❄️ Neve";

    case 56:
    case 57:
    case 66:
    case 67:
      return "🌧️ Chuva congelante";

    case 80:
    case 81:
    case 82:
      return "🌧️ Pancadas de chuva";

    case 96:
    case 99:
    case 95:
      return "⛈️ Tempestade";

    default:
      return "🌍 Condição desconhecida";
  }
}

export function calculateRaceScore(
  weather: WeatherData
): number {
  let score = 100;

  if (weather.temperature > 35) score -= 20;
  if (weather.temperature < 10) score -= 15;
  if (weather.windspeed > 20) score -= 20;
  if (weather.weathercode >= 51) score -= 15;

  return Math.max(score, 0);
}