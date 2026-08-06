"use client";

interface Props {
  temperature?: number;
  windspeed?: number;
  score?: number;
}

export default function QuickStats({
  temperature,
  windspeed,
  score,
}: Props) {
  return (
    <div className="grid grid-cols-3 gap-3">

      <div className="rounded-xl bg-slate-800 p-4 text-center">
        <p className="text-xs uppercase text-slate-400">
          Temperatura
        </p>

        <p className="mt-2 text-2xl font-bold">
          {temperature ?? "--"}°C
        </p>
      </div>

      <div className="rounded-xl bg-slate-800 p-4 text-center">
        <p className="text-xs uppercase text-slate-400">
          Vento
        </p>

        <p className="mt-2 text-2xl font-bold">
          {windspeed ?? "--"}
        </p>

        <p className="text-xs text-slate-400">
          km/h
        </p>
      </div>

      <div className="rounded-xl bg-slate-800 p-4 text-center">
        <p className="text-xs uppercase text-slate-400">
          Race Score
        </p>

        <p className="mt-2 text-2xl font-bold text-green-400">
          {score ?? "--"}
        </p>
      </div>

    </div>
  );
}