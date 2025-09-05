'use client';
import { useEffect, useState } from "react";
import PlayerContainer from "../../home/PlayerContainer";

export default function CallbackPage() {
  const [token, setToken] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const access_token = params.get("access_token");
    const errorParam = params.get("error");

    if (errorParam) {
      setError(`Spotify Error: ${errorParam}`);
      return;
    }
    if (access_token) {
      setToken(access_token);
    }
  }, []);

  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;
  if (!token) return <div className="p-4">Logging in...</div>;

  return (
    <div className="p-4">
      <PlayerContainer token={token} />
    </div>
  );
}
