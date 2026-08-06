"use client";

import { useEffect, useState } from "react";

import { circuits } from "../../data/circuits";
import { calculateDistance } from "../../services/location";
import { getEonetEvents, EonetEvent } from "../../services/eonet";

export default function NasaEvents() {
  const [events, setEvents] = useState<EonetEvent[]>([]);

  useEffect(() => {
    getEonetEvents().then(setEvents);
  }, []);

  return (
    <div className="rounded-xl border border-gray-700 bg-gray-900 p-6 shadow-lg">
      <h2 className="text-2xl font-bold text-white mb-6">
        🛰️ Eventos próximos aos autódromos
      </h2>

      {circuits.map((circuit) => {
        const nearby = events.filter((event) => {
          const geometry =
            event.geometry[event.geometry.length - 1];

          if (!geometry) return false;

          const [lon, lat] = geometry.coordinates;

          const distance = calculateDistance(
            circuit.lat,
            circuit.lng,
            lat,
            lon
          );

          return distance <= 300;
        });

        return (
          <div
            key={circuit.id}
            className="mb-6 rounded-lg border border-gray-700 bg-gray-800 p-4"
          >
            <h3 className="text-xl font-bold text-white">
              🏁 {circuit.name}
            </h3>

            <p className="text-gray-400 mb-4">
              {circuit.city} - {circuit.state}
            </p>

            {nearby.length === 0 ? (
              <p className="text-green-400">
                ✅ Nenhum evento da NASA em até 300 km.
              </p>
            ) : (
              nearby.map((event) => {
                const geometry =
                  event.geometry[event.geometry.length - 1];

                const [lon, lat] = geometry.coordinates;

                const distance = calculateDistance(
                  circuit.lat,
                  circuit.lng,
                  lat,
                  lon
                );

                return (
                  <div
                    key={event.id}
                    className="mb-2 rounded bg-gray-700 p-3"
                  >
                    <p className="text-white font-semibold">
                      {event.title}
                    </p>

                    <p className="text-orange-300">
                      📍 {distance.toFixed(0)} km
                    </p>

                    <p className="text-gray-300">
                      {event.categories
                        .map((c) => c.title)
                        .join(", ")}
                    </p>
                  </div>
                );
              })
            )}
          </div>
        );
      })}
    </div>
  );
}