'use client'

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";


  const scrollCircleVariants = {
    hidden: { opacity: 0, x: 50 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
  };


export default function ScrollCircle() {
  const [scrollPercent, setScrollPercent] = useState(0);
  const [circleTop, setCircleTop] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [isReady, setIsReady] = useState(false);

  const radius = 7;
  const size = 40;

  const containerHeightPercent = 0.955; // 95.5%
  const mainRef = useRef(null);
  const dragOffsetY = useRef(0);
  const containerRef = useRef(null);


  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 1000);
    return () => clearTimeout(timer);
  }, []);


  useEffect(() => {
    const mainElement = document.querySelector("main");
    if (!mainElement) return;
    mainRef.current = mainElement;


    const onScroll = () => {
      if (!mainRef.current || !containerRef.current) return;

      const scrollTop = mainRef.current.scrollTop;
      const scrollHeight = mainRef.current.scrollHeight;
      const clientHeight = mainRef.current.clientHeight;
      const scrollableHeight = scrollHeight - clientHeight;

      // 컨테이너 높이(px)
      const containerHeight = containerRef.current.clientHeight;

      let scrolled = 0;
      if (scrollableHeight > 0) {
        scrolled = (scrollTop / scrollableHeight) * 100;
      }

      // 원이 부모 내에서 중앙에 위치하도록 top 계산
      // (containerHeight - size) * (scrolled / 100) + (size / 2)
      // 대신 원 중심이 정확히 위치하도록 size/2 오프셋 처리
      const maxTop = containerHeight - size;
      let newTop = (maxTop * scrolled) / 100;

      // newTop이 0~maxTop 범위 내
      if (newTop < 0) newTop = 0;
      if (newTop > maxTop) newTop = maxTop;

      setScrollPercent(scrolled);
      setCircleTop(newTop);
    };

    mainElement.addEventListener("scroll", onScroll);
    onScroll();

    return () => {
      mainElement.removeEventListener("scroll", onScroll);
    };
  }, [size]);

  useEffect(() => {
    if (!dragging) return;

    const onMouseMove = (e) => {
      if (!mainRef.current || !containerRef.current) return;

      const clientHeight = mainRef.current.clientHeight;
      const scrollHeight = mainRef.current.scrollHeight;
      const scrollableHeight = scrollHeight - clientHeight;

      const boundingRect = containerRef.current.getBoundingClientRect();
      let newTop = e.clientY - boundingRect.top - dragOffsetY.current;

      const maxTop = containerRef.current.clientHeight - size;
      if (newTop < 0) newTop = 0;
      if (newTop > maxTop) newTop = maxTop;

      const newScrollPercent = (newTop / maxTop) * 100;
      const newScrollTop = (scrollableHeight * newScrollPercent) / 100;
      mainRef.current.scrollTop = newScrollTop;

      setCircleTop(newTop);
      setScrollPercent(newScrollPercent);
    };

    const onMouseUp = () => {
      setDragging(false);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [dragging, size]);

  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (scrollPercent / 100) * circumference;

  const handleMouseDown = (e) => {
    if (!containerRef.current) return;
    const boundingRect = e.currentTarget.getBoundingClientRect();
    dragOffsetY.current = e.clientY - boundingRect.top;
    setDragging(true);
  };

  return (
    <motion.div
      ref={containerRef}
      className="fixed top-[2%] right-4 w-[30px] h-[95vh] bg-white rounded-lg shadow-md z-[9999] flex justify-center items-start pt-2.5 select-none"
      initial="hidden"
      animate={isReady ? "visible" : false}
      variants={scrollCircleVariants}
    >
      <svg
        width={size}
        height={size}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseDown={handleMouseDown}
        className={`relative cursor-pointer transition-[top,transform] duration-200 ease-in-out ${
          dragging ? "transition-none" : ""
        } ${hovered || dragging ? "scale-150" : "scale-100"}`}
        style={{ top: `${circleTop}px`, position: "absolute" }}
      >
        <circle
          stroke="#e0e0e0"
          fill="transparent"
          strokeWidth="4"
          r={radius}
          cx={size / 2}
          cy={size / 2}
        />
        <circle
          stroke="#0070f3"
          fill="transparent"
          strokeWidth="4"
          strokeLinecap="round"
          r={radius}
          cx={size / 2}
          cy={size / 2}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
        />
      </svg>
    </motion.div>
  );
}
