// PlayerContainer.js

'use client';
import { useEffect, useState } from "react";

export default function PlayerContainer() {
  const [token, setToken] = useState(null);
  const [player, setPlayer] = useState(null);
  const [deviceId, setDeviceId] = useState(null);
  const [currentTrack, setCurrentTrack] = useState({ name: "", artist: "" });

  // 1. 액세스 토큰 가져오기
  useEffect(() => {
    async function fetchToken() {
      const res = await fetch("/api/token");
      const data = await res.json();
      setToken(data.access_token);
    }
    fetchToken();
  }, []);

  // 2. Web Playback SDK 초기화
  useEffect(() => {
    if (!token) return;

    if (!window.Spotify) {
      const script = document.createElement("script");
      script.src = "https://sdk.scdn.co/spotify-player.js";
      script.async = true;
      document.body.appendChild(script);
    }

    window.onSpotifyWebPlaybackSDKReady = () => {
      const player = new window.Spotify.Player({
        name: "Portfolio Player",
        getOAuthToken: cb => cb(token),
        volume: 0.5,
      });

      // ✅ 여기 부분
      player.addListener("ready", ({ device_id }) => {
        console.log("Ready with Device ID", device_id);
        setDeviceId(device_id);
      });

      player.addListener("player_state_changed", (state) => {
        if (!state) return;
        const track = state.track_window.current_track;
        setCurrentTrack({ name: track.name, artist: track.artists[0].name });
      });

      player.connect();
      setPlayer(player);
    };
  }, [token]);

  // 3. Play 버튼
  const play = async () => {
    if (!deviceId) return;
    await fetch(`https://api.spotify.com/v1/me/player/play?device_id=${deviceId}`, {
      method: "PUT",
      body: JSON.stringify({ uris: ["spotify:track:3n3Ppam7vgaVa1iaRUc9Lp"] }),
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
      },
    });
  };

  return (
    <div className="bg-white border border-gray-300 shadow-md flex flex-col p-4 w-full h-full">
      {token ? (
        <>
          <div className="mb-2 text-center">
            <strong>Track:</strong> {currentTrack.name || "-"} <br />
            <strong>Artist:</strong> {currentTrack.artist || "-"}
          </div>
          <button
            className="px-3 py-1 bg-blue-500 text-white rounded mx-auto"
            onClick={play}
          >
            Play
          </button>
        </>
      ) : (
        <div className="flex flex-col items-center gap-2 text-center">
          <span className="text-gray-500">Login first to play Spotify tracks</span>
          <a
            href="/api/login"
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            Login with Spotify
          </a>
        </div>
      )}
    </div>
  );
}
