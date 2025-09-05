'use client'

import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

const sidebarVariants = {
  hidden: { opacity: 0, x: -50 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6 } }
}

export default function Sidebar() {
  const [isReady, setIsReady] = useState(false)

  const pathname = usePathname()
  const router = useRouter()

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 1000) // 렌더링 후 실행
    return () => clearTimeout(timer)
  }, [])

  return (
    <motion.div
      className="fixed top-4 left-4 h-[95%] w-20 bg-white shadow z-50 px-2 py-4 rounded-xl flex flex-col justify-between"
      initial="hidden"
      animate={isReady ? 'visible' : false}
      variants={sidebarVariants}
    >
      {/* 가운데 버튼 영역 */}
      <div className="flex flex-col items-center space-y-6 mt-20">

      {/* 홈 버튼 */}
      <div className="relative group">
        <button
          onClick={() => {
            if (pathname !== '/home') {
              router.push('/home');
            }
          }}
          className="bg-sky-400 rounded hover:bg-sky-600 flex items-center justify-center"
          style={{ width: '40px', height: '40px', padding: 0 }}
        >
          <img
            src="/icons/home.svg"
            alt="home icon"
            className="w-6 h-6 select-none"
            draggable="false"
            onContextMenu={(e) => e.preventDefault()}
          />
        </button>

        {/* 툴팁 */}
        <div className="
          absolute left-[48px] top-1/2 -translate-y-1/2
          opacity-0 group-hover:opacity-100
          transition-opacity duration-300
          bg-sky-400 text-white text-sm font-sans font-medium
          px-2 py-1 rounded whitespace-nowrap z-50
          pointer-events-none
        ">
          홈
        </div>
      </div>


      {/* 북마크 버튼 */}
      <div className="relative group">
        <button
          onClick={() => {
            if (pathname !== '/bookmark') {
              router.push('/bookmark');
            }
          }}
          className="bg-blue-400 rounded hover:bg-blue-600 flex items-center justify-center"
          style={{ width: '40px', height: '40px', padding: 0 }}
        >
          <img
            src="/icons/bookmark.svg"
            alt="bookmark icon"
            className="w-6 h-6 select-none"
            draggable="false"
            onContextMenu={(e) => e.preventDefault()}
          />
        </button>

        {/* 툴팁 */}
        <div className="
          absolute left-[48px] top-1/2 -translate-y-1/2
          opacity-0 group-hover:opacity-100
          transition-opacity duration-300
          bg-blue-400 text-white text-sm font-sans font-medium
          px-2 py-1 rounded whitespace-nowrap z-50
          pointer-events-none
        ">
          북마크
        </div>
      </div>


      {/* 임시 버튼 */}
        {/* <button
          onClick={() => {
            if (pathname !== '/about') {
              router.push('/about')
            }
          }}          
          
          className="bg-indigo-400 rounded hover:bg-indigo-600 flex items-center justify-center"
          style={{ width: '40px', height: '40px', padding: 0 }}
        >
          <img src="1" alt="home icon" className="w-6 h-6" />
        </button>*/}
      </div>


      {/* 설정 버튼 */}
      {/* <div className="mb-2 flex justify-center">
        <button
          onClick={() => {
            if (pathname !== '/settings') {
              router.push('/settings')
            }
          }}          
          
          className="bg-slate-400 rounded hover:bg-slate-600 flex items-center justify-center"
          style={{ width: '40px', height: '40px', padding: 0 }}
        >
          <img src="1" alt="home icon" className="w-6 h-6" />
        </button>
      </div> */}

      
    </motion.div>
  )
}
