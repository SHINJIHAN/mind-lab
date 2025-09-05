'use client';

import InfoBox from '../home/InfoBox';
import IsFullscreen from './IsFullscreen';
import Sidebar from '../components/Sidebar';
import TwoColumnBox from '../home/TwoColumnBox';
import ResponsiveBox from '../home/ResponsiveBox';
import ScrollCircle from '../components/ScrollCircle';
import NexoWise from '../home/NexoWise';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';


// 'mobile' | 'desktop' 반환
const useBreakpointOnce = () => {
  const getType = () => {
    if (typeof window === 'undefined') return 'desktop'; // SSR 기본값
    return window.innerWidth <= 800 ? 'mobile' : 'desktop';
  };

  const [breakpoint, setBreakpoint] = useState(getType);
  const current = useRef(getType());

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      const next = getType();
      if (next !== current.current) {
        current.current = next;
        setBreakpoint(next);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return breakpoint;
};

export default function Home() {
  const [option, setOption] = useState(null);
  const [animationFinished, setAnimationFinished] = useState(false);

  const hasAnimatedRef = useRef(false);
  const isAnimatingRef = useRef(false);
  
  const [isReady, setIsReady] = useState(false)

  const [windowWidth, setWindowWidth] = useState(1920);
  const yInput = useMotionValue(windowWidth);

  const [selectedYear, setSelectedYear] = useState(null);
  const breakpoint = useBreakpointOnce();
  const chartRef = useRef(null);


  useEffect(() => {
    const update = () => {
      const w = window.innerWidth;
      yInput.set(w);
    };
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [yInput]);

  const y = useTransform(
    yInput,
    [500, 650, 800, 1920],     // 최소~최대 구간만 지정
    [-5, -50, -100, -300]      // 넓을수록 더 위로 이동 (y: 음수 증가)
  )


  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true)
    }, 2000) // 렌더링 이후 바로 실행 (필요시 약간 딜레이 가능)

    return () => clearTimeout(timer)
  }, [])



  // 창 크기 변경 시 옵션 재계산
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const handleResize = () => {
      if (isAnimatingRef.current) return;
      const fontSize = getTitleFontSize();
      setOption(createOption(fontSize, false, animationFinished));
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [animationFinished]);


  // 이미지 렌더링 지연용
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);


  const [fullscreen, setFullscreen] = useState(false);

  // InfoBox → green 버튼 눌렀을 때 시그널 받기
  useEffect(() => {
    const handler = () => setFullscreen(true);
    window.addEventListener("fullscreen-request", handler);
    return () => window.removeEventListener("fullscreen-request", handler);
  }, []);



  // 과목명 & 주소
  const subjectsByYear = {
    '2023': [
      [
        { name: 'AI개론', url: '' },
      ],
      [
        { name: 'pandas', url: '/pandas' },
        { name: 'JavaScript', url: '/javascript' },
        { name: 'ICT', url: '/ict' },
        { name: '지식재산', url: '/ip' },
        { name: '4차산업혁명', url: '/4ir' },
      ]
    ],
    
    '2024': [
      [
        { name: '데이터분석입문', url: 'https://sinjihan71.tistory.com/category/2024%20-%201%ED%95%99%EA%B8%B0/%EB%8D%B0%EC%9D%B4%ED%84%B0%EB%B6%84%EC%84%9D%EC%9E%85%EB%AC%B8' },
        { name: '자료구조 (Python)', url: '/ds-python' },
        { name: 'Front-End', url: '/frontend' },
        { name: 'R', url: '/r' },
      ],
      [
        { name: '데이터분석심화', url: 'https://sinjihan71.tistory.com/category/2024%20-%202%ED%95%99%EA%B8%B0/%EB%8D%B0%EC%9D%B4%ED%84%B0%EB%B6%84%EC%84%9D%EC%8B%AC%ED%99%94' },
        { name: 'Arduino', url: 'https://sinjihan71.tistory.com/category/2024%20-%202%ED%95%99%EA%B8%B0/Arduino' },
        { name: 'OpenGL', url: 'https://sinjihan71.tistory.com/category/2024%20-%202%ED%95%99%EA%B8%B0/OpenGL' },
        { name: 'React', url: 'https://sinjihan71.tistory.com/category/2024%20-%202%ED%95%99%EA%B8%B0/React' },
        { name: 'LCT', url: '/lct' },
        { name: '신소재', url: 'https://sinjihan71.tistory.com/category/2024%20-%202%ED%95%99%EA%B8%B0/%EC%8B%A0%EC%86%8C%EC%9E%AC' },
      ]
    ],

    '2025': [
      [
        { name: 'OS', url: 'https://sinjihan71.tistory.com/category/2025%20-%201%ED%95%99%EA%B8%B0/%EC%9A%B4%EC%98%81%EC%B2%B4%EC%A0%9C%20%28Operating%20System%29' },
        { name: 'SQL', url: 'https://sinjihan71.tistory.com/category/2025%20-%201%ED%95%99%EA%B8%B0/SQL%20%28%EA%B5%AC%EC%A1%B0%ED%99%94%20%EC%A7%88%EC%9D%98%20%EC%96%B8%EC%96%B4%29' },
        { name: 'DB개론', url: 'https://sinjihan71.tistory.com/category/2025%20-%201%ED%95%99%EA%B8%B0/Database%20%28%EC%9E%90%EB%A3%8C%20%EC%A0%80%EC%9E%A5%EC%86%8C%29' },
        { name: '엣지컴퓨팅', url: 'https://sinjihan71.tistory.com/category/2025%20-%201%ED%95%99%EA%B8%B0/%EC%97%A3%EC%A7%80%EC%BB%B4%ED%93%A8%ED%8C%85' },
        { name: 'Text Mining', url: 'https://sinjihan71.tistory.com/category/2025%20-%201%ED%95%99%EA%B8%B0/Text%20Mining%20%28%ED%85%8D%EC%8A%A4%ED%8A%B8%20%EB%B6%84%EC%84%9D%29' },
        { name: '전자기학개론', url: 'https://sinjihan71.tistory.com/category/2025%20-%201%ED%95%99%EA%B8%B0/%EC%A0%84%EC%9E%90%EA%B8%B0%ED%95%99%EA%B0%9C%EB%A1%A0' },
      ],
      [
        { name: '앱개발', url: '' },
        { name: '머신러닝개론', url: '' },
        { name: '산업보안정책', url: '' },
        { name: '캡스톤디자인', url: '' },
        { name: '백엔드네트워크', url: '' },
        { name: '고급데이터분석', url: '' },
      ]
    ],

    '2026': [
      [],
      []
    ],
  };


const ButtonGroup = ({ subjects, breakpoint }) => {
  const hasContent = subjects.some(semester => semester.length > 0);

  return (
    <div className="relative w-full grid grid-cols-2 mt-10">
      {subjects.map((semester, index) => (
        <div key={index} className="flex flex-col">
          <h3 className="text-gray-700 mt-[0.40rem]">
            {index === 0}
          </h3>
          <motion.div
            layout
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className={`flex flex-wrap ${!hasContent ? "min-h-[60px]" : ""}`}
          >
            {semester.map(({ name, url }) => (
              <motion.button
                key={name}
                layoutId={name}
                style={{
                  flex: breakpoint === "mobile" ? "0 0 100%" : "0 0 50%",
                  boxSizing: "border-box",
                }}
                onClick={() => url && window.open(url, "_blank")}
                className="
                  text-center whitespace-nowrap overflow-hidden 
                  bg-[rgba(253,244,221,1)] text-[rgb(108,78,9)]
                  transition-colors duration-300 px-1
                  text-lg font-sans font-medium
                  hover:bg-[rgba(205,178,138,1)] hover:text-white
                  active:bg-[rgba(19,18,16,1)] active:text-white
                "
              >
                {name}
              </motion.button>
            ))}
          </motion.div>
        </div>
      ))}
    </div>
  );
};


  const Illustration = () => (
    <div
      className="relative h-[140px] bg-white border border-gray-300 
                rounded-lg shadow-lg flex justify-center items-center overflow-hidden"
    >
      <img
        src="/icons/AOT.png"
        alt="Attack on Titan"
        className="mt-110 w-full h-auto object-cover"
        loading="lazy"
      />
    </div>
  );

return (
  <div className="relative pl-[110px] pr-[60px]">
  {/* 0️⃣ 사이드바 */}
  <Sidebar />

  {/* 1️⃣ 베너 + 차트 (겹침 구조) */}
  <div className="relative mt-4 h-[140px]"> {/* Illustration 높이에 맞춤 */}
    <Illustration />
    <div className="relative z-[100] -translate-y-61 right-113 
    flex justify-center items-center">
      <NexoWise />
    </div>
  </div>

  {/* 2️⃣ TwoColumnBox */}
  <div className="relative mt-22 z-10">
    {!fullscreen ? <TwoColumnBox /> : <IsFullscreen onClose={() => setFullscreen(false)} />}
  </div>

    {/* 3️⃣ 년도별 버튼 그룹 */}
    <div className="relative z-10 mt-5 w-[calc(100vw-10.5rem)] font-sans font-medium overflow-hidden
    max-w-[90vw] min-w-[280px] bg-white border border-gray-300 rounded-lg shadow-lg flex flex-col items-center">
      <div className="flex w-full">
        {['2023','2024','2025','2026'].map((year) => (
          <button
            key={year}
            onClick={() => setSelectedYear(year)}
            className={`flex-1 text-lg font-medium transition
              ${selectedYear === year
                ? "bg-[rgba(148,140,122,1)] text-white"
                : "bg-[rgba(253,244,221,1)] text-[rgb(108,78,9)] hover:bg-[rgba(205,178,138,1)] active:bg-[rgba(148,140,122,1)] active:text-white"
              }`}
          >
            {year}
          </button>
        ))}
      </div>
    </div>
  
    <>
      {/* 4️⃣ 년도별 과목 버튼 */}
      <div className="relative z-10 mt-5 w-[calc(100vw-10.5rem)] max-w-[90vw] min-w-[280px] 
        bg-white border border-gray-300 shadow-lg flex flex-col items-start rounded-lg overflow-hidden">
        
        {/* 학기 라벨 */}
        <div className="absolute top-8 w-full -translate-y-1/2">
          <div className="w-4/5 mx-auto grid grid-cols-3 items-center 
          text-center font-medium mb-3">
            <span>1학기</span>
            <span></span>
            <span>2학기</span>
          </div>
          {/* 수평선 */}
          <div className="h-px w-4/5 mx-auto bg-gradient-to-r from-transparent 
          via-gray-400 to-transparent mb-2" />
        </div>

        {/* ButtonGroup 항상 렌더링 */}
        <ButtonGroup 
          subjects={selectedYear ? subjectsByYear[selectedYear] : subjectsByYear['2026']} 
          breakpoint={breakpoint} 
        />
      </div>

        {/* 5️⃣ 항상 보이는 박스 */}
        <div className="mt-7 w-[calc(100vw-10.5rem)] max-w-[90vw] min-w-[280px]">
          <ResponsiveBox />
        </div>
      </>

    <ScrollCircle />
  </div>
);
}