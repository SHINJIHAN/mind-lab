import { NextResponse } from "next/server";

export async function GET(req) {
  console.log("Weather API called:", req.url);
  const { searchParams } = new URL(req.url);
  const lat = searchParams.get("lat");
  const lon = searchParams.get("lon");
  console.log("lat, lon:", lat, lon);
  
  const resp = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${process.env.OPENWEATHER_KEY}&units=metric&lang=kr`
  );
  const data = await resp.json();

  return NextResponse.json(data);
}