"use client";

import { useEffect, useState } from "react";

import { circuits } from "../../data/circuits";

import { getWeather } from "../../services/weather";
import { calculateRaceReadiness } from "../../services/race";

interface Item {
  id: string;
  name: string;
  score: number;
}

export default function CircuitRanking() {

  const [ranking, setRanking] =
    useState<Item[]>([]);

  useEffect(() => {

    async function load() {

      const data = await Promise.all(

        circuits.map(async (circuit) => {

          const weather =
            await getWeather(
              circuit.lat,
              circuit.lng
            );

          const race =
            calculateRaceReadiness(weather);

          return {
            id: circuit.id,
            name: circuit.name,
            score: race.score,
          };

        })

      );

      data.sort(
        (a, b) => b.score - a.score
      );

      setRanking(data);

    }

    load().catch(console.error);

  }, []);

  return (

    <div className="rounded-xl bg-slate-800 p-5">

      <h3 className="mb-4 text-xl font-bold">
        🏆 Ranking dos Circuitos
      </h3>

      <div className="space-y-3">

        {ranking.length === 0 && (
          <p className="text-slate-400">Sem dados de clima.</p>
        )}

        {ranking.map((item, index) => (

          <div
            key={item.id}
            className="flex items-center justify-between rounded-lg bg-slate-700 p-3"
          >

            <div>

              <strong>

                {index + 1}º

              </strong>

              {" "}

              {item.name}

            </div>

            <div className="font-bold text-green-400">

              {item.score}

            </div>

          </div>

        ))}

      </div>

    </div>

  );

}