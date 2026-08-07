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

export const circuits: Circuit[] = [
  {
    id: "interlagos",
    name: "Autódromo de Interlagos",
    city: "São Paulo",
    state: "SP",
    lat: -23.7014,
    lng: -46.6976,
    length: 4.309,
    turns: 15,
    direction: "Anti-horário",
    altitude: 785,
    lapRecord: "1:10.540",
  },
  {
    id: "cascavel",
    name: "Autódromo Zilmar Beux",
    city: "Cascavel",
    state: "PR",
    lat: -24.9555,
    lng: -53.3877,
    length: 3.058,
    turns: 14,
    direction: "Horário",
    altitude: 760,
    lapRecord: "1:01.200",
  },
  {
    id: "goiania",
    name: "Autódromo Ayrton Senna",
    city: "Goiânia",
    state: "GO",
    lat: -16.7019,
    lng: -49.2335,
    length: 3.835,
    turns: 12,
    direction: "Horário",
    altitude: 749,
    lapRecord: "1:24.000",
  },
  {
    id: "cruz",
    name: "Autódromo Internacional de Santa Cruz do Sul",
    city: "Santa Cruz do Sul",
    state: "RS",
    lat: -29.8009,
    lng: -52.4341,
    length: 3.531,
    turns: 14,
    direction: "Horário",
    altitude: 72,
    lapRecord: "1:22.500",
  },
];