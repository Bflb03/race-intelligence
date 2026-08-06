export interface Circuit {
  id: string;
  name: string;
  city: string;
  state: string;
  lat: number;
  lng: number;
}

export const circuits: Circuit[] = [
  {
    id: "interlagos",
    name: "Autódromo de Interlagos",
    city: "São Paulo",
    state: "SP",
    lat: -23.7014,
    lng: -46.6976,
  },
  {
    id: "cascavel",
    name: "Autódromo Zilmar Beux",
    city: "Cascavel",
    state: "PR",
    lat: -24.9555,
    lng: -53.3877,
  },
  {
    id: "goiania",
    name: "Autódromo Ayrton Senna",
    city: "Goiânia",
    state: "GO",
    lat: -16.7019,
    lng: -49.2335,
  },
  {
    id: "cruz",
    name: "Santa Cruz do Sul",
    city: "Santa Cruz do Sul",
    state: "RS",
    lat: -29.8009,
    lng: -52.4341,
  },
];