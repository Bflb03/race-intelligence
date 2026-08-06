"use client";

import { useEffect, useState } from "react";
import { getNextRace } from "../../services/calendar";

export default function NextRace() {
  const race = getNextRace();

  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const target = new Date(race.start).getTime();

    const difference = target - now;

    if (difference <= 0) {
      return null;
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
          (1000 * 60 * 60)
      ),
      minutes: Math.floor(
        (difference % (1000 * 60 * 60)) /
          (1000 * 60)
      ),
      seconds: Math.floor(
        (difference % (1000 * 60)) / 1000
      ),
    };
  };

  const [timeLeft, setTimeLeft] = useState(
    calculateTimeLeft()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-xl bg-slate-800 p-5">

      <h3 className="text-xl font-bold mb-4">
        🏍️ Próxima Etapa
      </h3>

      <p className="text-lg font-semibold">
        {race.name}
      </p>

      <p className="text-slate-400">
        📍 {race.city} - {race.state}
      </p>

      <p className="mt-2">
        📅 {race.start} até {race.end}
      </p>

      <hr className="my-4 border-slate-700" />

      {timeLeft ? (
        <div className="grid grid-cols-4 gap-3 text-center">

          <div className="rounded-lg bg-slate-700 p-3">
            <div className="text-2xl font-bold">
              {timeLeft.days}
            </div>

            <div className="text-xs uppercase">
              Dias
            </div>
          </div>

          <div className="rounded-lg bg-slate-700 p-3">
            <div className="text-2xl font-bold">
              {timeLeft.hours}
            </div>

            <div className="text-xs uppercase">
              Horas
            </div>
          </div>

          <div className="rounded-lg bg-slate-700 p-3">
            <div className="text-2xl font-bold">
              {timeLeft.minutes}
            </div>

            <div className="text-xs uppercase">
              Min
            </div>
          </div>

          <div className="rounded-lg bg-slate-700 p-3">
            <div className="text-2xl font-bold">
              {timeLeft.seconds}
            </div>

            <div className="text-xs uppercase">
              Seg
            </div>
          </div>

        </div>
      ) : (
        <p className="text-green-400 mt-4">
          🟢 Etapa em andamento ou concluída.
        </p>
      )}

    </div>
  );
}