"use client";

import dynamic from "next/dynamic";
import { useStore } from "../../components/app/store";
import NasaEventsPanel from "../../components/panels/NasaEventsPanel";

const MapView = dynamic(() => import("../../components/map/MapView"), {
  ssr: false,
  loading: () => <div className="card h-[700px]">Carregando mapa...</div>,
});

export default function Mapa() {
  const { circuit, setCircuit } = useStore();

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
      <div className="relative z-0 min-w-0 lg:col-span-2">
        <MapView selectedCircuit={circuit} setSelectedCircuit={setCircuit} />
      </div>
      <NasaEventsPanel lat={circuit.lat} lng={circuit.lng} />
    </div>
  );
}
