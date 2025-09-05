'use client';

import useInfoBox from "./useInfoBox";

export default function IsFullscreen({ onClose }) {
  const { dateTime, weather, formatDate, formatTime, 
          location, closingBracketIndex, closingBraceIndex 
        } = useInfoBox();

  return (
    <div className="
      fixed inset-0 z-[500000] bg-white text-black 
      flex flex-col items-start justify-start pt-10 pl-10
    ">
      {/* 상단 원형 버튼 */}
      <div className="flex justify-start gap-2.5 pb-4">

        {/* 닫기 */}
        <button
          onClick={onClose}
          className="relative flex items-center justify-center w-5 h-5 rounded-full bg-red-500 hover:bg-red-700 group cursor-pointer"
        >
          {/* X 아이콘 (hover 시만 보이도록) */}
          <span className="absolute text-white text-2xl opacity-0 group-hover:opacity-100">
            ×
          </span>
        </button>

        {/* 원래 크기 */}
        <button
          onClick={onClose}
          className="relative flex items-center justify-center  
          w-5 h-5 rounded-full bg-yellow-500 hover:bg-yellow-700 group cursor-pointer"
        >
          {/* X 아이콘 (hover 시만 보이도록) */}
          <span className="absolute pb-1 text-white text-2xl 
          opacity-0 group-hover:opacity-100">
            –
          </span>
        </button>

          {/* 초록 버튼 */}
        <button
          className="relative flex items-center justify-center 
          w-5 h-5 rounded-full bg-green-500 hover:bg-green-700 group"
        >
          {/* X 아이콘 (hover 시만 보이도록) */}
          <span className="absolute text-white text-2xl 
          opacity-0 group-hover:opacity-100">
            +
          </span>
        </button>
      </div>


      {/* 0: System Info */}
      <div className="flex items-center h-[50px] text-xl font-jet ">
        <span className="text-gray-400">0</span>
        <span className="ml-10 text-gray-400"># System Info</span>
      </div>


      {/* 1: data = { */}
      <div className="flex items-center h-[50px] text-xl font-jet">
        <span className="text-gray-400">1</span>
        <span className="ml-10 text-black">data</span>
        <span className="text-sky-400 mx-3">=</span> {"{"}
      </div>


      {/* 2: Date */}
      <div className="flex items-center h-[50px] text-xl font-jet whitespace-nowrap">
        <span className="text-gray-400">2</span> 
        
        <span className="ml-23 text-green-700">"Date"</span>
        <span className="text-black ml-1">:</span> 
        <span className="ml-5 text-black"> [ </span>
        <span className="text-green-700">"</span> 
        
        <span className="ml-1 text-green-700 font-bold text-2xl">
          {formatDate(dateTime)}
        </span>
        
        <span className="ml-1 text-green-700">"</span> 
        <span className="text-black">],</span>

      {/* 3: Time */}
        <span className="ml-10 text-green-700">"Time"</span>
        
        <span className="text-black">:</span> 
        <span className="ml-5 text-black"> [ </span> 
        <span className="text-green-700">"</span>
        
        <span className="ml-1 text-green-700 font-bold text-2xl">
          {formatTime(dateTime)}
        </span>

        <span className="ml-1 text-green-700">"</span> 
        <span className="text-black"> ], </span>
      </div>


      {/* 4: Weather = [ */}
      <div className="flex items-center h-[50px] text-xl font-jet whitespace-nowrap">
        <span className="text-gray-400">3</span>
        <span className="ml-23 text-green-700">"Weather"</span>
        <span className="text-black">:</span> 
        <span className="ml-5 text-black"> [ </span>
      </div>


      {/* 5: Weather */}
      <div className="flex items-center h-[50px] text-xl font-jet whitespace-nowrap">
        <span className="text-gray-400">4</span>
        <span className="ml-35">{"{"}</span>

        {weather ? (
          <>
            <div className="flex items-center gap-1" style={{ height: '37px' }}>
              
              <span className="ml-2 text-green-700">"state"</span>
              <span className="text-black">:</span> 
              <span className="ml-5 text-green-700">"</span>

              <span className="flex items-center gap-1">
                
                <span className="ml-2 text-green-700 font-bold text-2xl">
                  {weather.condition}
                </span>

                <img
                  src={`https://openweathermap.org/img/wn/${weather.icon}@2x.png`}
                  alt={weather.condition}
                  className="w-20 h-20 flex-shrink-0"
                  style={{ objectFit: 'contain' }}
                />         
              </span>

              <span className="text-green-700">"</span>
              <span className="text-black">,</span>
            </div>

            <div className="flex items-center h-[40px] font-jet">
              <span className="ml-10 text-green-700">"temperature"</span> 
              <span className="text-black">:</span>
              <span className="ml-5 text-green-700">"</span>
              
              <span className="ml-2 text-green-700 font-bold text-2xl">
                {weather.temp}℃
              </span>

              <span className="ml-2 text-green-700 text-xl">
                (체감: {weather.feels_like}℃)
              </span>
              
              <span className="ml-2 text-green-700">"</span>
            </div>
          </>
        ) : (
          <span className="">
            <span className="ml-5 text-green-700">"</span>
            <span className="text-gray-500 font-bold text-xl">
              날씨 정보를 가져오는 중...
            </span>
            <span className="text-green-700">"</span>
            
            <span className="ml-5 text-black">{"}"}</span>
          </span>
        )}
      </div>


      {/* 6: Weather */}
      {weather && (
        <div className="flex items-center h-[50px] text-xl font-jet whitespace-nowrap">
          <span className="text-gray-400">5</span> 
          <span className="ml-40"></span> 

          <div className="flex items-center gap-1" style={{ height: '37px' }}>
            <span className="text-green-700">"humidity"</span>
            <span className="text-black">:</span>

            <span className="ml-5 text-green-700">"</span>
            <span className="text-green-700 flex items-center gap-1">
              <span className="ml-2 font-bold text-2xl">{weather.humidity}%</span>
              <span className="ml-2 text-green-700">"</span>
              <span className="text-black">,</span> 

              <span className="ml-10 text-green-700">"wind"</span>
              <span className="text-black">:</span>
              <span className="ml-5 text-green-700">"</span>
              
              <span className="ml-2 font-bold text-2xl">
                {weather.wind_speed}m/s {weather.wind_dir}
              </span>

              <span className="ml-2"></span>
              {/* 화살표 이미지 */}
              <img
                src="/arrow.svg"
                alt="풍향 화살표"
                className="w-15 h-10 flex-shrink-0 transition-transform duration-700 ease-out"
                style={{
                  transform: `rotate(${(weather.wind_deg + 180) % 360}deg)`,
                  transformOrigin: 'center',
                }}
              />
              ({weather.wind_deg}°)
            </span>
            <span className="ml-2 text-green-700">"</span>
          </div>
        </div>
      )}


      {/* 7: Location */}
      {location && (
        <div className="flex items-center h-[50px] text-xl font-jet whitespace-nowrap">
          <span className="text-gray-400">6</span> 
          <div className="flex items-center h-[40px] text-xl font-jet"> 
            <span className="ml-40 text-green-700">"Location"</span> 
            <span className="text-black">:</span> {'\u00A0\u00A0'} 
            <span className="text-green-700 text-2xl">
              <span className="text-green-700">"</span>
              <span className="ml-2"></span>
              {location.state ? `${location.state}, ` : ""}
              {location.name}, {location.country}
              <span className="ml-2 text-green-700">"</span>
            </span>
          </div>
          <span className="ml-2">{"}"}</span>
        </div>
      )}

      {/* 8: closing bracket */}
      <div className="flex items-center h-[50px] text-xl font-jet">
        <span className="text-gray-400">{closingBracketIndex}</span> 
        <span className="ml-23 text-black"> ] </span>
      </div>

      {/* 9: closing brace */}
      <div className="flex items-center h-[50px] text-xl font-jet">
        <span className="text-gray-400">{closingBraceIndex}</span> 
        <span className="ml-10 text-black">{"}"}</span>
      </div>

    </div>
  );
}
