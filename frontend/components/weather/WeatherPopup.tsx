"use client";

import { useEffect, useState } from "react";

import { WeatherData } from "../../types/weather";

import {
  getWeather,
  weatherDescription,
  calculateRaceScore,
} from "../../services/weather";

interface Props {
  lat: number;
  lon: number;
}

export default function WeatherPopup({
  lat,
  lon,
}: Props) {
  const [weather, setWeather] =
    useState<WeatherData | null>(null);

  useEffect(() => {
    getWeather(lat, lon).then(setWeather);
  }, [lat, lon]);

  if (!weather) {
    return (
      <p>🌤️ Carregando clima...</p>
    );
  }

  const score = calculateRaceScore(weather);

  const scoreColor =
    score >= 85
      ? "text-green-600"
      : score >= 70
      ? "text-yellow-500"
      : "text-red-600";

  return (
    <div className="space-y-2">
      <div
        className={`text-lg font-bold ${scoreColor}`}
      >
        🏁 Race Score: {score}/100
      </div>

      <hr />

      <p>🌡️ {weather.temperature}°C</p>

      <p>💨 {weather.windspeed} km/h</p>

      <p>
        {weatherDescription(
          weather.weathercode
        )}
      </p>
    </div>
  );
}