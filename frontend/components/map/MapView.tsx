"use client";

import { useEffect } from "react";
import {
  MapContainer,
  TileLayer,
  Marker,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { circuits } from "../../data/circuits";
import { Circuit } from "../../types/circuit";

import NasaLayer from "./NasaLayer";
import Legend from "./Legend";

interface MapViewProps {
  selectedCircuit: Circuit | null;
  setSelectedCircuit: (circuit: Circuit) => void;
}
const circuitIcon = L.divIcon({
  html: `
    <div
      style="
        font-size:32px;
        display:flex;
        justify-content:center;
        align-items:center;
        width:32px;
        height:32px;
      "
    >
      🏁
    </div>
  `,
  className: "",
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

function FitBounds() {
  const map = useMap();

  useEffect(() => {
    const bounds = L.latLngBounds(
      circuits.map(
        (circuit) =>
          [circuit.lat, circuit.lng] as [number, number]
      )
    );

    map.fitBounds(bounds, {
      padding: [60, 60],
    });
  }, [map]);

  return null;
}

export default function MapView({
  setSelectedCircuit,
}: MapViewProps) {
  return (
    <div className="relative">
      <Legend />

      <MapContainer
        style={{
          height: "min(70vh, 700px)",
          width: "100%",
          borderRadius: "16px",
        }}
      >
        <TileLayer
          attribution="© OpenStreetMap © CARTO"
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        <FitBounds />

        <NasaLayer />

        {circuits.map((circuit) => (
          <Marker
            key={circuit.id}
            position={[circuit.lat, circuit.lng]}
            icon={circuitIcon}
            eventHandlers={{
              click: () => setSelectedCircuit(circuit),
            }}
          />
        ))}
      </MapContainer>
    </div>
  );
}