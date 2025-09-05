import { NextResponse } from "next/server";

export async function GET() {
  const tokenRes = await fetch("/api/token");
  const tokenData = await tokenRes.json();

  if (!tokenData.access_token) {
    return NextResponse.json({ error: "Failed to get access token" }, { status: 401 });
  }

  const res = await fetch("https://api.spotify.com/v1/me", {
    headers: {
      Authorization: `Bearer ${tokenData.access_token}`,
    },
  });

  const data = await res.json();
  return NextResponse.json(data);
}
