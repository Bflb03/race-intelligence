"use client";

import { useStore } from "../../components/app/store";
import Social from "../../components/pitwall/Social";

export default function SocialPage() {
  const { circuit, laps, isDemo } = useStore();
  return <Social laps={laps} isDemo={isDemo} track={circuit.city} />;
}
