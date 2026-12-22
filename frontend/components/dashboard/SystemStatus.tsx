"use client";

import { useEffect, useState } from "react";
import { getEonetEvents } from "../../services/eonet";
import { circuits } from "../../data/circuits";

export default function SystemStatus() {
  const [eventCount, setEventCount] = useState(0);
  const [lastUpdate, setLastUpdate] = useState(new Date());

  useEffect(() => {
    async function load() {
      try {
        const events = await getEonetEvents();
        setEventCount(events.length);
        setLastUpdate(new Date());
      } catch (error) {
        console.error(error);
      }
    }

    load();

    const interval = setInterval(load, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="mb-6 rounded-xl border border-slate-800 bg-slate-900 p-4 text-white">

      <div className="grid grid-cols-5 gap-4 text-center">

        <div>
          <p className="text-green-400 text-lg font-bold">
            🟢 ONLINE
          </p>

          <p className="text-xs text-slate-400">
            Sistema
          </p>
        </div>

        <div>
          <p className="text-2xl font-bold">
            {circuits.length}
          </p>

          <p className="text-xs text-slate-400">
            Circuitos
          </p>
        </div>

        <div>
          <p className="text-2xl font-bold">
            {eventCount}
          </p>

          <p className="text-xs text-slate-400">
            Eventos NASA
          </p>
        </div>

        <div>
          <p className="text-2xl font-bold">
            0
          </p>

          <p className="text-xs text-slate-400">
            Alertas
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold">
            {lastUpdate.toLocaleTimeString("pt-BR")}
          </p>

          <p className="text-xs text-slate-400">
            Última atualização
          </p>
        </div>

      </div>

    </div>
  );
}