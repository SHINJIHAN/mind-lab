export async function getAccessToken() {
  const res = await fetch("/api/token");
  if (!res.ok) throw new Error("Failed to fetch access token");
  const data = await res.json();
  return data.access_token;
}
