"use client";

import { useEffect, useState } from "react";
import { Marker, Popup } from "react-leaflet";
import L from "leaflet";

import {
  getEonetEvents,
  EonetEvent,
} from "../../services/eonet";

function getIcon(category: string) {

 

  let emoji = "🛰️";

  switch (category.toLowerCase()) {
    case "wildfires":
      emoji = "🔥";
      break;

    case "severe storms":
      emoji = "🌪️";
      break;

    case "volcanoes":
      emoji = "🌋";
      break;

    case "floods":
      emoji = "🌊";
      break;

    case "sea and lake ice":
      emoji = "🧊";
      break;

    case "dust and haze":
      emoji = "🌫️";
      break;

    default:
      emoji = "🛰️";
  }

  return L.divIcon({
    html: `
      <div style="
        font-size:28px;
        width:30px;
        height:30px;
        display:flex;
        justify-content:center;
        align-items:center;
      ">
        ${emoji}
      </div>
    `,
    className: "",
    iconSize: [30, 30],
    iconAnchor: [15, 15],
  });
}

export default function NasaLayer() {
  const [events, setEvents] = useState<EonetEvent[]>([]);

  useEffect(() => {
    getEonetEvents().then(setEvents).catch(console.error);
  }, []);

  return (
    <>
      {events.map((event) => {
        const geometry =
          event.geometry[event.geometry.length - 1];

        const [lon, lat] = geometry.coordinates;

        const category =
          event.categories[0]?.title ?? "Evento";

        return (
          <Marker
            key={event.id}
            position={[lat, lon]}
            icon={getIcon(category)}
          >
            <Popup>

              <h3
                style={{
                  fontWeight: "bold",
                  fontSize: "18px",
                }}
              >
                {event.title}
              </h3>

              <p>
                Categoria:
                <br />
                {category}
              </p>

              <p>
                {new Date(
                  geometry.date
                ).toLocaleString()}
              </p>

            </Popup>
          </Marker>
        );
      })}
    </>
  );
}