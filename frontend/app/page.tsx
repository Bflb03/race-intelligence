"use client";

import { useState } from "react";

import MainLayout from "../components/layout/MainLayout";
import MapView from "../components/map/MapView";
import CircuitPanel from "../components/panels/CircuitPanel";
import SystemStatus from "../components/dashboard/SystemStatus";

import { Circuit } from "../types/circuit";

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

        <div className="col-span-4">

          <CircuitPanel
            selectedCircuit={selectedCircuit}
          />

        </div>

      </div>

    </MainLayout>

  );

}