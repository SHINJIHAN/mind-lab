'use client';
import { useState, useEffect } from 'react';

export default function useInfoBox() {
  const [dateTime, setDateTime] = useState(new Date());
  const [location, setLocation] = useState(null);
  const [weather, setWeather] = useState(null);
  const [lat, setLat] = useState(null);
  const [lon, setLon] = useState(null);

  const defaultLat = 37.5665;
  const defaultLon = 126.9780;

  // 번호 계산
  const closingBracketIndex = weather && location ? 7 : 5;
  const closingBraceIndex = weather && location ? 8 : 6;


  // 1초마다 시간 업데이트
  useEffect(() => {
    const interval = setInterval(() => setDateTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  // 위치 가져오기
  useEffect(() => {
    if (!navigator.geolocation) {
      setLat(defaultLat);
      setLon(defaultLon);
      return;
    }
    const watcherId = navigator.geolocation.watchPosition(
      (pos) => { setLat(pos.coords.latitude); setLon(pos.coords.longitude); },
      () => { setLat(defaultLat); setLon(defaultLon); },
      { enableHighAccuracy: true, timeout: 5000, maximumAge: 0 }
    );
    return () => navigator.geolocation.clearWatch(watcherId);
  }, []);

  // 풍향 변환 함수
  const degToCompass = (num) => {
    const val = Math.floor((num / 45) + 0.5);
    const arr = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
    return arr[val % 8];
  };

  // 위치 + 날씨 가져오기 (좌표 기준으로 동기화)
  useEffect(() => {
    if (lat == null || lon == null) return;

    const fetchLocationAndWeather = async () => {
      try {
        const apiKey = process.env.NEXT_PUBLIC_OPENWEATHER_KEY;

        // 1. 지역명 가져오기
        const geoUrl = `https://api.openweathermap.org/geo/1.0/reverse?lat=${lat}&lon=${lon}&limit=5&appid=${apiKey}`;
        const geoRes = await fetch(geoUrl);
        const geoData = await geoRes.json();

        // 2. 날씨 가져오기
        const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric&lang=kr`;
        const weatherRes = await fetch(weatherUrl);
        const weatherData = await weatherRes.json();

        if ((weatherData.cod === 200 || weatherData.cod === "200") && geoData && geoData.length > 0) {
          setLocation({
            name: geoData[0].name,       // 도시명
            state: geoData[0].state,     // 주/도
            country: geoData[0].country, // 국가
            lat: lat,
            lon: lon,
          });

          setWeather({
            temp: Math.round(weatherData.main.temp),
            feels_like: Math.round(weatherData.main.feels_like),
            humidity: weatherData.main.humidity,                    // 습도 (%)
            wind_speed: Number(weatherData.wind.speed.toFixed(1)),  // 풍속 (m/s)
            wind_dir: degToCompass(weatherData.wind.deg),           // 풍향 (N, NE, ...)
            wind_deg: weatherData.wind.deg,                         // 풍향 각도
            condition: weatherData.weather[0].description,
            icon: weatherData.weather[0].icon,
          });
        }
      } catch (err) {
        console.error("위치/날씨 가져오기 실패:", err);
      }
    };

    fetchLocationAndWeather();
    const interval = setInterval(fetchLocationAndWeather, 600000); // 10분마다 갱신
    return () => clearInterval(interval);
  }, [lat, lon]);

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

    return {
    dateTime,
    location,
    weather,
    lat,
    lon,
    defaultLat,
    defaultLon,
    closingBracketIndex,
    closingBraceIndex,
    formatDate,
    formatTime,
  };
}
