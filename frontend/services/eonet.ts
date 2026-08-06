export interface EonetEvent {
  id: string;
  title: string;

  categories: {
    id: string;
    title: string;
  }[];

  geometry: {
    date: string;
    coordinates: [number, number];
  }[];
}

interface ApiResponse {
  events: EonetEvent[];
}

export async function getEonetEvents(): Promise<EonetEvent[]> {
  const response = await fetch(
    "https://eonet.gsfc.nasa.gov/api/v3/events"
  );

  if (!response.ok) {
    throw new Error("Erro ao consultar a API da NASA EONET.");
  }

  const data: ApiResponse = await response.json();

  return data.events;
}