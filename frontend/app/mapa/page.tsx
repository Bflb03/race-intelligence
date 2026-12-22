"use client";

import { useState } from "react";
import dynamic from "next/dynamic";

import MainLayout from "../../components/layout/MainLayout";
import CircuitPanel from "../../components/panels/CircuitPanel";
import SystemStatus from "../../components/dashboard/SystemStatus";
import CircuitRanking from "../../components/dashboard/CircuitRanking";

import { Circuit } from "../../types/circuit";

const MapView = dynamic(
  () => import("../../components/map/MapView"),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[700px] items-center justify-center rounded-xl bg-slate-900">
        Carregando mapa...
      </div>
    ),
  }
);

export default function Home() {
  const [selectedCircuit, setSelectedCircuit] =
    useState<Circuit | null>(null);

  return (
    <MainLayout>
      <SystemStatus />

      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-8">
          <MapView
            selectedCircuit={selectedCircuit}
            setSelectedCircuit={setSelectedCircuit}
          />
        </div>

        <div className="col-span-4 space-y-6">
          <CircuitPanel
            selectedCircuit={selectedCircuit}
          />

          <CircuitRanking />
        </div>
      </div>
    </MainLayout>
  );
}