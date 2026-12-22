"use client";

import { Circuit } from "../../types/circuit";

import { weatherDescription } from "../../services/weather";
import { useCircuitData } from "../../hooks/useCircuitData";

import QuickStats from "../dashboard/QuickStats";
import ExecutiveSummary from "../dashboard/ExecutiveSummary";
import AlertsPanel from "../dashboard/AlertsPanel";

import NextRace from "../calendar/NextRace";
import NasaEventsPanel from "./NasaEventsPanel";
import RiskPanel from "./RiskPanel";

interface Props {
  selectedCircuit: Circuit | null;
}

export default function CircuitPanel({
  selectedCircuit,
}: Props) {
  const { weather, race, error } =
    useCircuitData(selectedCircuit);

  if (!selectedCircuit) {
    return (
      <div className="h-[700px] overflow-y-auto rounded-xl border border-slate-800 bg-slate-900 p-6 text-white">
        <h2 className="text-3xl font-bold">
          🏁 Race Intelligence
        </h2>

        <p className="mt-6 text-slate-400">
          Selecione um autódromo no mapa.
        </p>
      </div>
    );
  }

  return (
    <div className="h-[700px] overflow-y-auto space-y-6 rounded-xl border border-slate-800 bg-slate-900 p-6 text-white">

      <div>
        <h2 className="text-3xl font-bold">
          🏁 {selectedCircuit.name}
        </h2>

        <p className="mt-2 text-slate-400">
          📍 {selectedCircuit.city} • {selectedCircuit.state}
        </p>
      </div>

      <div className="rounded-xl bg-slate-800 p-5">
        <h3 className="mb-4 text-xl font-bold">
          🏎️ Informações da pista
        </h3>

        <div className="space-y-3">

          <div className="flex justify-between">
            <span>📏 Extensão</span>
            <strong>
              {selectedCircuit.length.toFixed(3)} km
            </strong>
          </div>

          <div className="flex justify-between">
            <span>↩️ Curvas</span>
            <strong>{selectedCircuit.turns}</strong>
          </div>

          <div className="flex justify-between">
            <span>🧭 Sentido</span>
            <strong>{selectedCircuit.direction}</strong>
          </div>

          <div className="flex justify-between">
            <span>⛰️ Altitude</span>
            <strong>
              {selectedCircuit.altitude} m
            </strong>
          </div>

          <div className="flex justify-between">
            <span>⏱️ Recorde</span>
            <strong>
              {selectedCircuit.lapRecord}
            </strong>
          </div>

        </div>
      </div>

      {error && (
        <p className="rounded-xl bg-red-600 p-4 font-semibold">
          ⚠️ Clima indisponível. Não use o painel para decidir agora.
        </p>
      )}

      <QuickStats
        temperature={weather?.temperature}
        windspeed={weather?.windspeed}
        score={race?.score}
      />

      <ExecutiveSummary
        score={race?.score}
        temperature={weather?.temperature}
        windspeed={weather?.windspeed}
        weather={
          weather
            ? weatherDescription(weather.weathercode)
            : undefined
        }
      />

      <AlertsPanel
        temperature={weather?.temperature}
        windspeed={weather?.windspeed}
        weatherCode={weather?.weathercode}
      />

      <div
        className={`rounded-xl p-6 text-center ${
          race?.color ?? "bg-slate-700"
        }`}
      >
        {race && (
  <div className="rounded-xl bg-slate-800 p-5">
    <h3 className="mb-4 text-lg font-bold">
      📊 Composição da Pontuação
    </h3>

    <div className="space-y-2 text-sm">

      <div className="flex justify-between">
        <span>🌤️ Clima</span>
        <strong>{race.weatherScore}/35</strong>
      </div>

      <div className="flex justify-between">
        <span>🛰️ NASA</span>
        <strong>{race.nasaScore}/20</strong>
      </div>

      <div className="flex justify-between">
        <span>🏁 Circuito</span>
        <strong>{race.circuitScore}/15</strong>
      </div>

      <div className="flex justify-between">
        <span>⚠️ Risco</span>
        <strong>{race.riskScore}/15</strong>
      </div>

      <div className="flex justify-between">
        <span>📅 Calendário</span>
        <strong>{race.calendarScore}/15</strong>
      </div>

    </div>
  </div>
)}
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

      <RiskPanel weather={weather} />

      <div className="rounded-xl bg-slate-800 p-5">

        <h3 className="mb-4 text-xl font-bold">
          🌤️ Clima Atual
        </h3>

        {weather ? (
          <div className="space-y-3">

            <div className="flex justify-between">
              <span>Temperatura</span>
              <strong>{weather.temperature}°C</strong>
            </div>

            <div className="flex justify-between">
              <span>Vento</span>
              <strong>{weather.windspeed} km/h</strong>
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
          <p>Carregando...</p>
        )}

      </div>

      <NasaEventsPanel
        lat={selectedCircuit.lat}
        lng={selectedCircuit.lng}
      />

      <NextRace />

    </div>
  );
}