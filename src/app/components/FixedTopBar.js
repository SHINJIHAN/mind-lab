'use client'

import React, { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'


const topBarVariants = {
  hidden: { opacity: 0, y: -30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
}


export default function FixedTopBar({
  search,
  onSearchChange,
  isFormVisible,
  toggleForm,
  deleteMode,
  toggleDeleteMode,
}) {
  // isReady 상태만 내부에 둠 (애니메이션용)
  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsReady(true), 1000)
    return () => clearTimeout(timer)
  }, [])
  

  return (
    <motion.div
      className="
        bg-white shadow rounded-xl 
        fixed top-4 left-27 right-15
        flex justify-center items-center gap-2 
        p-4 z-50 "
      
      initial="hidden"
      animate={isReady ? 'visible' : false}
      variants={topBarVariants}
    >
      <input
        type="text"
        placeholder="검색"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        className="min-w-[150px] p-2 border rounded flex-grow"
      />
      <button
        onClick={toggleForm}
        className={`w-10 h-10 flex-shrink-0 rounded flex items-center justify-center ${
          isFormVisible ? 'bg-blue-600' : 'bg-slate-400 hover:bg-slate-600'
        }`}
      >        
        <img src="/icons/plus.svg" alt="plus icon" className="w-6 h-6" />
      </button>
      
      <button
        onClick={toggleDeleteMode}
        className={`w-10 h-10 flex-shrink-0 rounded flex items-center justify-center ${
          deleteMode ? 'bg-red-600' : 'bg-red-400 hover:bg-red-600'
        }`}
      >
        <img src="/icons/minus.svg" alt="minus icon" className="w-6 h-6" />
      </button>
    </motion.div>
  )
}