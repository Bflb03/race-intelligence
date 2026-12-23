"use client";

import { useStore } from "../../components/app/store";
import Weather from "../../components/pitwall/Weather";

export default function Clima() {
  const { circuit } = useStore();
  return <Weather circuit={circuit} />;
}
