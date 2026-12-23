"use client";

import { createContext, ReactNode, useContext, useState } from "react";
import { circuits } from "../../data/circuits";
import { demoLaps, Lap } from "../pitwall/aim";

function useValue() {
  const [circuit, setCircuit] = useState(circuits[0]);
  const [data, setData] = useState(() => ({ laps: demoLaps(), isDemo: true }));
  const loadLaps = (laps: Lap[]) => setData({ laps, isDemo: false });
  return { circuit, setCircuit, ...data, loadLaps };
}

const Context = createContext<ReturnType<typeof useValue> | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  return <Context.Provider value={useValue()}>{children}</Context.Provider>;
}

export function useStore() {
  return useContext(Context)!;
}
