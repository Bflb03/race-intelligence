"use client";

import { useEffect, useState } from "react";

import { WeatherData } from "../../types/weather";
import { Circuit } from "../../types/circuit";

import {
  getWeather,
  weatherDescription,
} from "../../services/weather";

import { calculateRaceReadiness } from "../../services/race";

import NextRace from "../calendar/NextRace";
import NasaEventsPanel from "./NasaEventsPanel";

interface Props {
  selectedCircuit: Circuit | null;
}

export default function CircuitPanel({
  selectedCircuit,
}: Props) {
  const [weather, setWeather] =
    useState<WeatherData | null>(null);

  useEffect(() => {
    if (!selectedCircuit) {
      setWeather(null);
      return;
    }

    getWeather(
      selectedCircuit.lat,
      selectedCircuit.lng
    ).then(setWeather);
  }, [selectedCircuit]);

  if (!selectedCircuit) {
    return (
      <div className="h-[700px] rounded-xl border border-slate-800 bg-slate-900 p-6 text-white">
        <h2 className="text-3xl font-bold">
          🏁 Race Intelligence
        </h2>

        <p className="mt-6 text-slate-400">
          Selecione um autódromo no mapa para visualizar todas as informações.
        </p>
      </div>
    );
  }

  const race = weather
    ? calculateRaceReadiness(weather)
    : null;

  return (
    <div className="h-[700px] overflow-y-auto rounded-xl border border-slate-800 bg-slate-900 p-6 text-white">

      <h2 className="text-3xl font-bold">
        🏁 {selectedCircuit.name}
      </h2>

      <p className="mt-2 text-slate-400">
        📍 {selectedCircuit.city} - {selectedCircuit.state}
      </p>

      <div
        className={`mt-8 rounded-xl p-6 text-center ${
          race?.color ?? "bg-slate-700"
        }`}
      >
        <p className="text-sm uppercase tracking-widest">
          Race Readiness
        </p>

        <p className="mt-3 text-6xl font-bold">
          {race?.score ?? "--"}
        </p>

        <p className="mt-3 text-xl font-semibold">
          {race?.status ?? "Calculando..."}
        </p>
      </div>

      <div className="mt-8 rounded-xl bg-slate-800 p-5">
        <h3 className="mb-4 text-xl font-bold">
          🌤️ Clima Atual
        </h3>

        {weather ? (
          <div className="space-y-3">

            <div className="flex justify-between">
              <span>Temperatura</span>
              <strong>
                {weather.temperature}°C
              </strong>
            </div>

            <div className="flex justify-between">
              <span>Vento</span>
              <strong>
                {weather.windspeed} km/h
              </strong>
            </div>

            <div className="flex justify-between">
              <span>Condição</span>
              <strong>
                {weatherDescription(
                  weather.weathercode
                )}
              </strong>
            </div>

          </div>
        ) : (
          <p className="text-slate-400">
            Carregando clima...
          </p>
        )}
      </div>

      <div className="mt-6">
        <NasaEventsPanel
          lat={selectedCircuit.lat}
          lng={selectedCircuit.lng}
        />
      </div>

      <div className="mt-6">
        <NextRace />
      </div>

    </div>
  );
}