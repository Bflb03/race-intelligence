"use client";

import { useStore } from "../../components/app/store";
import Garage from "../../components/pitwall/Garage";

export default function Mecanica() {
  const { circuit } = useStore();
  return <Garage circuit={circuit.city} />;
}
