import { EonetEvent } from "./eonet";
import { calculateDistance } from "./geo";

export interface NearbyEvent {
  event: EonetEvent;
  distance: number;
}

export function getNearbyEvents(
  events: EonetEvent[],
  lat: number,
  lng: number
): NearbyEvent[] {

  return events
    .map((event) => {
      const geometry =
        event.geometry[event.geometry.length - 1];

      const [lon, eventLat] =
        geometry.coordinates;

      return {
        event,
        distance: calculateDistance(
          lat,
          lng,
          eventLat,
          lon
        ),
      };
    })
    .sort((a, b) => a.distance - b.distance);

}
