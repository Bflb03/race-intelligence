export interface Circuit {
  id: string;
  name: string;
  city: string;
  state: string;

  lat: number;
  lng: number;

  length: number;
  turns: number;
  direction: "Horário" | "Anti-horário";
  altitude: number;
  lapRecord: string;
}