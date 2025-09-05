import { NextResponse } from "next/server";

console.log("SPOTIFY_CLIENT_ID:", process.env.SPOTIFY_CLIENT_ID);

const scopes = [
  "user-read-private",
  "user-read-email",
  "streaming",
  "user-read-playback-state",
  "user-modify-playback-state"
];

export async function GET() {
  const query = new URLSearchParams({
    client_id: process.env.SPOTIFY_CLIENT_ID,
    response_type: "code",
    redirect_uri: process.env.REDIRECT_URI,
    scope: scopes.join(" ")
  });

  return NextResponse.redirect(`https://accounts.spotify.com/authorize?${query.toString()}`);
}
