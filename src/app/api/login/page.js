'use client';

export default function LoginPage() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <button
        className="px-4 py-2 bg-green-500 text-white rounded"
        onClick={handleLogin}
      >
        Login with Spotify
      </button>
    </div>
  );
}
