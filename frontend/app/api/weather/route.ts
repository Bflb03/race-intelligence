import { NextRequest, NextResponse } from "next/server";

export async function GET(
  request: NextRequest
) {
  const { searchParams } = new URL(request.url);

  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");

  if (!lat || !lon) {
    return NextResponse.json(
      {
        error: "Latitude e longitude são obrigatórias.",
      },
      {
        status: 400,
      }
    );
  }

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m,relative_humidity_2m,surface_pressure&hourly=temperature_2m,weather_code,wind_speed_10m,precipitation_probability&forecast_days=2&timezone=auto`
  );

  if (!response.ok) {
    return NextResponse.json(
      {
        error: "Erro ao consultar Open-Meteo.",
      },
      {
        status: 500,
      }
    );
  }

  const data = await response.json();

  return NextResponse.json({
    temperature: data.current.temperature_2m,
    windspeed: data.current.wind_speed_10m,
    weathercode: data.current.weather_code,
    humidity: data.current.relative_humidity_2m,
    pressure: data.current.surface_pressure,
    time: data.current.time,
    hourly: data.hourly,
  });
}