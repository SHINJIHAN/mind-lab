import { useState, useEffect } from "react";

function ResponsiveBox() {
  const [selectedYear, setSelectedYear] = useState(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 800);
    }
    window.addEventListener("resize", handleResize);
    handleResize(); // 초기 실행
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const buttons = [
    "블로그 작성하기",
    "과목별 프로젝트 시연",
    "GitHub",
    "개인 프로젝트 시연",
  ];

  return (
    <div className="w-full max-w-[90vw] min-w-[280px] bg-white border border-gray-300 
    rounded-lg shadow-lg flex flex-col items-start overflow-hidden">
      
      {/* 3등분 그리드 영역 */}
      <div className="w-[80%] mt-2 mx-auto grid grid-cols-3 items-center 
      mb-2 text-center font-sans font-medium">
        <span>학습 활동</span>
        <span></span> {/* 중간 공백 */}
        <span>개인/외부 활동</span>
      </div>

      {/* 수평선 */}
      <div className="h-px w-[80%] mx-auto bg-gradient-to-r from-transparent 
      via-gray-400 to-transparent mb-2" />

      {/* 버튼 그룹 */}
      <div className="flex w-full flex-wrap">
        {buttons.map((label) => (
          <button
            key={label}
            onClick={() => {
              if (label === "GitHub") {
                window.open("https://github.com/SHINJIHAN", "_blank");
              } else {
                setSelectedYear(label);
              }
            }}
            className={`flex-1 text-center font-sans font-medium transition-colors duration-300
              px-1 overflow-hidden break-words text-lg -mt-2
              ${
                selectedYear === label
                  ? "bg-[rgba(148,140,122,1)] text-white"
                  : "bg-[rgba(253,244,221,1)] text-[rgb(108,78,9)] hover:bg-[rgba(205,178,138,1)] hover:text-white active:bg-[rgba(19,18,16,1)] active:text-white"
              }
              ${isMobile ? "h-24 whitespace-pre-line" : "h-auto whitespace-nowrap"}
            `}
            >
            {isMobile ? label.split(" ").join("\n") : label}
          </button>
        ))}
      </div>
    </div>
  );
}

export default ResponsiveBox;
