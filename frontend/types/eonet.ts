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