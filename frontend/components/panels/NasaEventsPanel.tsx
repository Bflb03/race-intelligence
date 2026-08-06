"use client";

import { useEffect, useState } from "react";

import {
  getEonetEvents,
  EonetEvent,
} from "../../services/eonet";

import { calculateDistance } from "../../services/location";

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
    getEonetEvents().then(setEvents);
  }, []);

  const nearby = events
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
    .filter((item) => item.distance <= 300)
    .sort((a, b) => a.distance - b.distance);

  return (
    <div className="rounded-xl bg-slate-800 p-5">

      <h3 className="mb-4 text-xl font-bold">
        🛰️ Eventos Próximos
      </h3>

      {nearby.length === 0 ? (
        <p className="text-green-400">
          ✅ Nenhum evento em até 300 km.
        </p>
      ) : (
        <div className="space-y-3">

          {nearby.map(({ event, distance }) => (
            <div
              key={event.id}
              className="rounded-lg bg-slate-700 p-3"
            >
              <p className="font-semibold">
                {event.title}
              </p>

              <p className="text-sm text-slate-300">
                {event.categories[0]?.title}
              </p>

              <p className="mt-2 text-orange-400 font-bold">
                📍 {Math.round(distance)} km
              </p>
            </div>
          ))}

        </div>
      )}
    </div>
  );
}