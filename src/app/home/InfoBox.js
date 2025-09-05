'use client';

import { useState, useEffect } from "react";

function InfoBox() {
  const [dateTime, setDateTime] = useState(new Date());
  const [weather, setWeather] = useState(null);
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);
  const [isOpen, setIsOpen] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const defaultLat = 37.5665;
  const defaultLon = 126.9780;

  // 1초마다 시간 업데이트
  useEffect(() => {
    const interval = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // 위치 가져오기 + 이동 감지
  useEffect(() => {
    if (!navigator.geolocation) {
      console.warn("Geolocation 지원되지 않음. 기본 위치 사용");
      setLat(defaultLat);
      setLon(defaultLon);
      return;
    }

    const watcherId = navigator.geolocation.watchPosition(
      (pos) => {
        setLat(pos.coords.latitude);
        setLon(pos.coords.longitude);
      },
      (err) => {
        console.warn("위치 정보를 가져오지 못했습니다. 기본 위치 사용", err);
        setLat(defaultLat);
        setLon(defaultLon);
      },
      {
        enableHighAccuracy: true,
        timeout: 5000,
        maximumAge: 0
      }
    );

    return () => navigator.geolocation.clearWatch(watcherId);
  }, []);

  // 날씨 API 호출 (브라우저 직접 호출)
  useEffect(() => {
    if (lat == null || lon == null) return;

    const fetchWeather = async () => {
      try {
        const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_KEY; // 브라우저에서 접근 가능한 키
        const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=kr`;
        console.log("Fetching weather from:", url);

        const res = await fetch(url);
        if (!res.ok) {
          throw new Error(`Weather fetch failed with status: ${res.status}`);
        }

        const data = await res.json();

        if (data.cod === 200 || data.cod === "200") {
          setWeather({
            temp: Math.round(data.main.temp),
            feels_like: Math.round(data.main.feels_like),
            condition: data.weather[0].description,
            icon: data.weather[0].icon,
          });
        } else {
          console.warn("Weather API returned unexpected data:", data);
        }
      } catch (err) {
        console.error("날씨 가져오기 실패:", err);
      }
    };

    fetchWeather();
    const interval = setInterval(fetchWeather, 600000); // 10분마다 갱신
    return () => clearInterval(interval);
  }, [lat, lon]);

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted || !isOpen) return null; // 닫힘 상태면 출력 안함

  // 날짜 포맷
  const formatDate = (dt) => {
    const y = dt.getFullYear();
    const m = String(dt.getMonth() + 1).padStart(2, '0');
    const d = String(dt.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  // 시간 포맷
  const formatTime = (dt) => {
    let h = dt.getHours();
    const m = String(dt.getMinutes()).padStart(2, '0');
    const s = String(dt.getSeconds()).padStart(2, '0');
    const period = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${period} ${String(h).padStart(2, '0')}:${m}:${s}`;
  };

  return (
    <div
      className={`
        bg-white border border-gray-300 shadow-md flex flex-col
        ${isFullscreen ? 'fixed inset-0 z-50 w-screen h-screen' : 'pl-7 pt-3 w-full h-full'}
      `}
    >
      {/* 상단 원형 버튼 */}
      <div className="flex justify-start gap-1.5 pb-2">
        
        {/* 닫기 */}
        <button
          onClick={() => setIsOpen(false)}
          className="relative flex items-center justify-center 
          w-3 h-3 rounded-full bg-red-500 hover:bg-red-700 group cursor-pointer"
        >
          <span className="text-white text-[10px] opacity-0 
          group-hover:opacity-100 leading-none">
            ×
          </span>
        </button>

        
        {/* 원래 크기 */}
        <button
          className="relative flex items-center justify-center 
          w-3 h-3 rounded-full bg-yellow-500 hover:bg-yellow-700 group"
        >
          <span className="pb-0.5 text-white text-[10px] 
          opacity-0 group-hover:opacity-100 leading-none">
            –
          </span>
        </button>

        {/* 초록 버튼 */}
        <button
          className="relative flex items-center justify-center 
          w-3 h-3 rounded-full bg-green-500 hover:bg-green-700 group cursor-pointer"
          onClick={() => {
            const event = new CustomEvent("fullscreen-request");
            window.dispatchEvent(event);
          }}
        >
          <span className="text-white text-[10px] opacity-0 
          group-hover:opacity-100 leading-none">
            +
          </span>
        </button>
      </div>
      
      {/* 0: System Info */}
      <div className="text-sm font-jet flex items-center whitespace-nowrap" style={{ height: '28px' }}>
        <span className="text-gray-400">0</span> {'\u00A0\u00A0\u00A0'}
        <span className="text-gray-400"># System Info</span>
      </div>

      {/* 1: data = { */}
      <div className="text-sm font-jet flex items-center" style={{ height: '28px' }}>
        <span className="text-gray-400">1</span> {'\u00A0\u00A0\u00A0'}
        <span className="text-black">data</span>
        <span className="text-sky-400 mx-3">=</span> {/* 양옆 동일 간격 */}
        {"{"}
      </div>

      {/* 2: Date */}
      <div className="text-sm font-jet flex items-center whitespace-nowrap" style={{ height: '28px' }}>
        <span className="text-gray-400">2</span> {'\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0'}
        <span className="text-green-700">"Date"</span>
        <span className="text-black">:</span> {'\u00A0\u00A0'} <span className="text-black">[</span>
         <span className="text-green-700 overflow-hidden">"</span>
        <span className="text-green-700 font-bold text-lg overflow-hidden">{formatDate(dateTime)}</span>
         <span className="text-green-700 overflow-hidden">"</span>
        <span className="text-black">],</span>
      </div>

      {/* 3: Time */}
      <div className="text-sm font-jet flex items-center whitespace-nowrap" style={{ height: '28px' }}>
        <span className="text-gray-400">3</span> {'\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0'}
        <span className="text-green-700">"Time"</span>
        <span className="text-black">:</span> {'\u00A0\u00A0'} <span className="text-black">[</span>
         <span className="text-green-700 overflow-hidden">"</span> 
        <span className="text-green-700 font-bold text-lg overflow-hidden">{formatTime(dateTime)}</span>
         <span className="text-green-700 overflow-hidden">"</span>
        <span className="text-black">],</span>
      </div>

{/* 4: Weather */}
<div 
  className="text-sm font-jet flex items-center whitespace-nowrap"
  style={{ height: '28px' }}
>
  <span className="text-gray-400">4</span> {'\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0'}
  <span className="text-green-700">"Weather"</span>
  <span className="text-black">:</span> {'\u00A0\u00A0'} 
  <span className="text-black">[</span>

  {weather ? (
    <>
      {/* 앞 따옴표 */}
      <span className="text-green-700 overflow-hidden">"</span>

      {/* 전체 내용 → 한 덩어리로 가려지게 */}
      <span 
        className="inline-block text-green-700 font-bold text-lg align-middle overflow-hidden whitespace-nowrap"
        style={{ maxWidth: "100%" }}
      >
        {weather.condition}
        <img
          src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
          alt={weather.condition}
          className="inline-block align-middle mx-1"
          style={{
            width: '28px',
            objectFit: 'contain',
            transform: 'scale(1.8) translateY(-1px)',
            transformOrigin: 'center'
          }}
        />
        , {weather.temp}℃ (체감: {weather.feels_like}℃)
      </span>

      {/* 뒤 따옴표 */}
      <span className="text-green-700 overflow-hidden">"</span>
    </>
  ) : (
    <span className="text-gray-500 font-bold text-sm">
      날씨 정보를 가져오는 중...
    </span>
  )}

  <span className="text-black">]</span>
</div>




      {/* 5: closing brace */}
      <div className="text-sm font-jet flex items-center" style={{ height: '28px' }}>
        <span className="text-gray-400">5</span> {'\u00A0\u00A0\u00A0'}{"}"}
      </div>
    </div>
  );
}
export default InfoBox;