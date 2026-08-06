import { useEffect, useState } from "react";

import { Circuit } from "../types/circuit";
import { WeatherData } from "../types/weather";

import { getWeather } from "../services/weather";
import { calculateRaceReadiness } from "../services/race";
import { calculateRisk } from "../services/risk";

export function useCircuitData(
  selectedCircuit: Circuit | null
) {
  const [weather, setWeather] =
    useState<WeatherData | null>(null);

  useEffect(() => {
    if (!selectedCircuit) {
      return;
    }

    const circuit = selectedCircuit;

    let mounted = true;

    async function loadWeather() {
      try {
        const data = await getWeather(
          circuit.lat,
          circuit.lng
        );

        if (mounted) {
          setWeather(data);
        }
      } catch (error) {
        console.error(error);
      }
    }

    loadWeather();

    return () => {
      mounted = false;
    };
  }, [selectedCircuit]);

  const race = weather
    ? calculateRaceReadiness(weather)
    : null;

  const risk = weather
    ? calculateRisk(weather)
    : null;

  return {
    weather,
    race,
    risk,
  };
}