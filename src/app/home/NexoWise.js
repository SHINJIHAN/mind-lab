"use client";

import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";

const NexoWise = () => {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;

    const chart = echarts.init(chartRef.current);

    const option = {
      graphic: {
        elements: [
          // 1️⃣ 큰 NEXOWISE 애니메이션 텍스트
          {
            type: "text",
            left: "center",
            top: "center",
            style: {
              text: "NEXOWISE",
              fontSize: 80,
              fontWeight: "bold",
              lineDash: [0, 200],
              lineDashOffset: 0,
              fill: "transparent",
              stroke: "#000",
              lineWidth: 1,
            },
            keyframeAnimation: {
              duration: 3000,
              keyframes: [
                {
                  percent: 0.7,
                  style: {
                    fill: "transparent",
                    stroke: "#000",
                    lineDashOffset: 200,
                    lineDash: [200, 0],
                  },
                },
                {
                  percent: 0.8,
                  style: {
                    fill: "transparent",
                    stroke: "#000",
                  },
                },
                {
                  percent: 1,
                  style: {
                    fill: "white",
                    stroke: "white",
                  },
                },
              ],
            },
          },
          // 2️⃣ 작은 설명 텍스트 (NEXOWISE 바로 하단)
          {
            type: "text",
            left: "center",         // 가로 중앙
            top: "center",          // 기준을 NEXOWISE와 동일하게
            style: {
              text: "서로 다른 분야의 지혜를 통합하는 사람\n2024.11.15 - 100H",
              fontSize: 12,
              fontWeight: "normal",
              fill: "#555",
              align: "center",
              verticalAlign: "top", // 위 요소 아래쪽에 정렬
              lineHeight: 14,
            },
            // NEXOWISE 바로 아래로 y축 오프셋
            position: [0, 60], // (x, y) 이동 → y값을 조정해서 간격 맞추기
          },
        ],
      },
    };

    chart.setOption(option);

    return () => {
      chart.dispose();
    };
  }, []);

  return (
    <div
      ref={chartRef}
      style={{
        width: "100%",
        height: "300px", // 필요시 조정
      }}
    />
  );
};

export default NexoWise;


// // 📌 가변 폰트 크기 계산 함수
// function getTitleFontSize() {
//   if (typeof window !== "undefined") {
//     const width = window.innerWidth;
//     return Math.max(25, Math.min(50, width / 25));
//   }
//   return 30;
// }

// function getBodyFontSize() {
//   if (typeof window !== "undefined") {
//     const width = window.innerWidth;
//     return Math.max(8, Math.min(12, width / 50));
//   }
//   return 8;
// }

// // 📌 ECharts 옵션 생성 함수
// function createOption(fontSize, animate, animationFinished) {
//   const baseElement = {
//     type: "text",
//     top: "50%",
//     style: {
//       text: "NEXOWISE",
//       fontSize,
//       fontWeight: "bold",
//       lineDash: [0, 200],
//       lineDashOffset: 200,
//       fill: "transparent", // 애니메이션 중
//       stroke: "#000",
//       lineWidth: 1,
//     },
//   };

//   const staticElement1 = {
//     type: "text",
//     top: "44%",
//     style: {
//       text: "서로 다른 분야의 지혜를 통합하는 사람",
//       fontSize: getBodyFontSize(),
//       fill: "white",
//     },
//   };

//   const staticElement2 = {
//     type: "text",
//     top: "53%",
//     style: {
//       text: "2024.11.15 - 100H",
//       fontSize: getBodyFontSize(),
//       fill: "white",
//     },
//   };

//   if (animate) {
//     baseElement.keyframeAnimation = {
//       duration: 3000,
//       loop: false,
//       keyframes: [
//         {
//           percent: 0,
//           style: {
//             fill: "transparent",
//             lineDashOffset: 200,
//             lineDash: [0, 200],
//             left: "10%",
//             top: "50%",
//           },
//         },
//         { percent: 0.6, style: { top: "50%" } },
//         {
//           percent: 0.7,
//           style: {
//             fill: "transparent",
//             lineDashOffset: 200,
//             lineDash: [200, 0],
//             top: "50%",
//           },
//         },
//         { percent: 0.8, style: { fill: "black", top: "50%" } },
//         { percent: 1, style: { fill: "white", top: "50%" } },
//       ],
//     };
//   }

//   return {
//     graphic: {
//       elements: [baseElement, staticElement1, staticElement2],
//     },
//   };
// }

// // 📌 메인 컴포넌트
// export default function NexoWise() {
//   const [option, setOption] = useState(null);
//   const [animationFinished, setAnimationFinished] = useState(false);

//   const isAnimatingRef = useRef(false);
//   const hasAnimatedRef = useRef(false);

//   // 애니메이션 시작
//   useEffect(() => {
//     if (typeof window === "undefined") return;

//     const fontSize = getTitleFontSize();
//     setOption(createOption(fontSize, true));
//     isAnimatingRef.current = true;

//     const timer = setTimeout(() => {
//       hasAnimatedRef.current = true;
//       isAnimatingRef.current = false;
//       setAnimationFinished(true);
//     }, 3100);

//     return () => clearTimeout(timer);
//   }, []);

//   // 애니메이션 종료 후 옵션 재설정
//   useEffect(() => {
//     if (animationFinished && typeof window !== "undefined") {
//       const fontSize = getTitleFontSize();
//       setOption(createOption(fontSize, false, true));
//     }
//   }, [animationFinished]);

//   return (
//     <div className="relative h-[200px] mx-[30px] z-30">
//       {option && (
//         <ReactECharts
//           option={option}
//           style={{ width: "100%", height: "100%" }}
//           onChartReady={(chart) => {
//             setTimeout(() => chart.resize(), 0);
//           }}
//         />
//       )}
//     </div>
//   );
// }
