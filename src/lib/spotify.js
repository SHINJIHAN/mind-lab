import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function getRefreshToken() {
  const cookieStore = cookies();
  return cookieStore.get("spotify_refresh_token")?.value || null;
}

export async function fetchAccessToken() {
  const refreshToken = await getRefreshToken();
  if (!refreshToken) {
    return null;
  }

  const res = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded",
      Authorization: "Basic " + Buffer.from(`${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`).toString("base64"),
    },
    body: new URLSearchParams({
      grant_type: "refresh_token",
      refresh_token: refreshToken,
    }),
  });

  const data = await res.json();
  return data.access_token || null;
}
