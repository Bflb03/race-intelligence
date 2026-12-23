"use client";

import { useStore } from "../../components/app/store";
import Telemetry from "../../components/pitwall/Telemetry";

export default function Telemetria() {
  const { laps, isDemo, loadLaps } = useStore();
  return <Telemetry laps={laps} isDemo={isDemo} onLoad={loadLaps} />;
}
