import { NextResponse } from "next/server";

export async function GET(req) {
  try {
    const code = req.nextUrl.searchParams.get("code");
    if (!code) return NextResponse.json({ error: "No code provided" }, { status: 400 });

    // Spotify 토큰 교환
    const resp = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        Authorization: `Basic ${Buffer.from(
          `${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`
        ).toString("base64")}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        redirect_uri: process.env.REDIRECT_URI, // 반드시 Spotify 앱에 등록된 URL과 일치
      }),
    });

    if (!resp.ok) {
      const errorData = await resp.json();
      return NextResponse.json({ error: "Failed to exchange token", details: errorData }, { status: 400 });
    }

    
    const data = await resp.json();

    // ✅ 로그 찍기
    console.log("Spotify callback data:", data);
    console.log("Refresh token:", data.refresh_token);

    // 쿠키에 리프레시 토큰 저장
    const response = NextResponse.redirect("http://127.0.0.1:3000/home");

    response.cookies.set({
      name: "spotify_refresh_token",
      value: data.refresh_token,
      path: "/",
      httpOnly: true,
      secure: false, // 개발 환경에서는 false
      maxAge: 60 * 60 * 24 * 30, // 30일
    });


    return response;
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Server error", details: err.message }, { status: 500 });
  }
}
