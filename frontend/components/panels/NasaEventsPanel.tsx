"use client";

import { useEffect, useMemo, useState } from "react";

import {
  getEonetEvents,
  EonetEvent,
} from "../../services/eonet";

import { calculateDistance } from "../../services/geo";

interface Props {
  lat: number;
  lng: number;
}

export default function NasaEventsPanel({
  lat,
  lng,
}: Props) {
  const [events, setEvents] = useState<EonetEvent[]>([]);

  useEffect(() => {
    getEonetEvents()
      .then(setEvents)
      .catch(console.error);
  }, []);

  const nearby = useMemo(() => {
    return events
      .map((event) => {
        const geometry =
          event.geometry[event.geometry.length - 1];

        const [lon, eventLat] =
          geometry.coordinates;

        return {
          event,
          distance: calculateDistance(
            lat,
            lng,
            eventLat,
            lon
          ),
        };
      })
      .sort((a, b) => a.distance - b.distance);
  }, [events, lat, lng]);

  const closest = nearby[0];

  return (
    <div className="rounded-xl bg-slate-800 p-5">

      <h3 className="mb-4 text-xl font-bold">
        🛰️ Eventos NASA EONET
      </h3>

      {!closest ? (
        <p className="text-slate-400">
          Carregando eventos...
        </p>
      ) : (
        <div className="mb-6 rounded-xl border border-orange-500 bg-slate-700 p-4">

          <p className="text-xs uppercase tracking-wider text-orange-300">
            Evento mais próximo
          </p>

          <h4 className="mt-2 text-lg font-bold">
            {closest.event.title}
          </h4>

          <p className="mt-1 text-sm text-slate-300">
            {closest.event.categories
              .map((category) => category.title)
              .join(", ")}
          </p>

          <p className="mt-3 text-2xl font-bold text-orange-400">
            📍 {Math.round(closest.distance)} km
          </p>

        </div>
      )}

      <div className="space-y-3">

        {nearby.slice(0, 5).map(({ event, distance }) => (
          <div
            key={event.id}
            className="rounded-lg bg-slate-700 p-3"
          >
            <div className="flex items-center justify-between">

              <div>

                <p className="font-semibold">
                  {event.title}
                </p>

                <p className="text-sm text-slate-400">
                  {event.categories
                    .map((category) => category.title)
                    .join(", ")}
                </p>

              </div>

              <span className="font-bold text-orange-400">
                {Math.round(distance)} km
              </span>

            </div>
          </div>
        ))}

      </div>

    </div>
  );
}