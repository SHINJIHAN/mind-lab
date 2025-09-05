'use client'

import { useEffect, useState } from 'react'
import Masonry from 'react-masonry-css'

import { motion, AnimatePresence } from "framer-motion"

import Sidebar from '../components/Sidebar'
import FixedTopBar from '../components/FixedTopBar'
import ScrollCircle from '../components/ScrollCircle'


// Local Storage에 데이터 저장 및 불러올 때 사용할 키 이름을 상수로 지정. 
// --> 오타 방지 및 쉬운 코드 관리 가능
const STORAGE_KEY = 'masonryItems'


// <함수> 저장된 데이터 Local Storage에서 불러옴
const loadItems = () => { // 'masonryItems' 키로 가져옴
  const saved = localStorage.getItem(STORAGE_KEY)

  // 1. 있을 경우, JSON 문자열 객체/배열로 변환 반환.
  if (saved) return JSON.parse(saved)

  // 2. 없을 경우, 기본값 설정. 
  const defaults = []   // --> 이곳에 초기 아이템을 넣기 가능
  localStorage.setItem(STORAGE_KEY, JSON.stringify(defaults))   // 기본값 Local Storage에 저장
  return defaults  // 기본값 반환
}



// <함수> 현재 아이템 목록을 Local Storage에 저장.
const saveItems = (items) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
}



// export: 컴포넌트 외부 사용 가능
export default function Home() {

  // 📌 데이터 상태
  const [items, setItems] = useState([])
  const [search, setSearch] = useState('')

  // 📌 폼 상태
  const [form, setForm] = useState({ url: '', image: '', title: ''})
  const [formError, setFormError] = useState('')
  const [isFormVisible, setIsFormVisible] = useState(false)

  // 📌 UI 상태
  const [deleteMode, setDeleteMode] = useState(false)

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(search.trim().toLowerCase())
  )


  const [imageModalOpen, setImageModalOpen] = useState(false)

  // 컴포넌트가 처음 화면에 나타날 때(마운트 시) 실행됨
  useEffect(() => {   // window가 정의됐는지 확인 (Next.js에서 서버 측 렌더링 방지용)
    if (typeof window !== 'undefined') {   // Local Storage에서 저장된 아이템 불러와 상태로 설정
      setItems(loadItems())
    }
  }, []) // 빈 배열이므로 최초 1회만 실행됨


  // formError 상태가 변경될 때마다 실행
  useEffect(() => {
    if (formError) {
      const timer = setTimeout(() => {
        setFormError('')  // 메시지 초기화 → 사라짐
      }, 2000) // 3초 후 사라짐

      return () => clearTimeout(timer)  // 컴포넌트 언마운트 시 타이머 정리
    }
  }, [formError])


  const hasRenderedOnce = useState(false)

  useEffect(() => {
    if (formError) {
      hasRenderedOnce.current = true
    }
  }, [formError])


  const [isReady, setIsReady] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true)
    }, 1000) // 렌더링 이후 바로 실행 (필요시 약간 딜레이 가능)

    return () => clearTimeout(timer)
  }, [])


  
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.url || !form.title) {
      setFormError('URL과 제목은 필수입니다.')
      return
    }
    if (items.some(item => item.url === form.url)) {
      setFormError('이미 등록된 URL입니다.')
      return
    }

    const updated = [...items, form]
    setItems(updated)
    saveItems(updated)
    setForm({ url: '', image: '', title: '' })
    setIsFormVisible(false)
    setFormError('')
    }

  // 입력 필드 바뀔 때마다 상태 업데이트
  const handleChange = (e) => {
    const { name, value } = e.target       // 입력 필드의 name, 입력된 값
    setForm({ ...form, [name]: value })   // 기존 값 유지, 바뀐 값만 반영
  }

  // 항목 삭제 처리 함수
  const handleDelete = (index) => {
    const updated = [...items]      // 기존 배열 복사
    updated.splice(index, 1)       // 해당 인덱스 항목 제거
    setItems(updated)             // 상태 업데이트
    saveItems(updated)           // Local Storage 업데이트
  }

  const fields = [
    { name: 'title', placeholder: '제목 (필수)' },
    { name: 'url', placeholder: 'URL (필수)' },
    { name: 'image', placeholder: '이미지 URL (선택)' },
  ]

  

const renderItemContent = (item, index) => {
  return (
    <div className="relative">
      {/* ✅ 삭제 버튼 애니메이션 */}
      <AnimatePresence>
        {deleteMode && (
          <motion.button
            key="delete-button"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.4 }}
            onClick={(e) => {
              e.preventDefault()
              handleDelete(index)
            }}
            className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600 z-10"
          >
            삭제
          </motion.button>
        )}
      </AnimatePresence>

        {/* 이미지 및 제목 영역 */}
        <div className="w-full h-[200px] rounded overflow-hidden relative">
          {item.image ? (
            <img
              src={item.image}
              alt="사용자 이미지"
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full bg-gray-200 flex items-center justify-center">
              <button
                onClick={(e) => {
                  e.preventDefault();           // 링크 이동 방지
                  setImageModalOpen(true);     // 모달 열기
                }}
                className="px-4 py-2 bg-slate-400 text-white text-sm rounded hover:bg-slate-600"
              >
                이미지 추가
              </button>
            </div>
          )}
        </div>
        <div className="p-3">
          <div className="text-xl text-slate-500 truncate">{item.title}</div>
        </div>
      </div>
    )
  }


  return (
    <main>

    {/* 최상단에 FixedTopBar 배치 */}
    <FixedTopBar
      search={search}
      onSearchChange={setSearch}
      isFormVisible={isFormVisible}
      toggleForm={() => setIsFormVisible(prev => !prev)}
      deleteMode={deleteMode}
      toggleDeleteMode={() => setDeleteMode(prev => !prev)}
    />

      {/* ✅ 겹치는 폼 */}
      <AnimatePresence mode="wait">
        {isFormVisible && (
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8 }}
            className="
              fixed top-28 left-[calc(50%+1.5rem)] -translate-x-1/2 z-50
              w-[calc(100vw-10.5rem)] max-w-[400px] min-w-[280px]
              bg-white border border-gray-300 rounded-lg shadow-lg
              flex flex-col gap-2 px-4 py-4
            "
          >
            {fields.map(({ name, placeholder }) => (
              <input
                key={name}
                type="text"
                name={name}
                value={form[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className="w-full p-2 border rounded"
              />
            ))}
            <button
              type="submit"
              className="w-full bg-slate-400 text-white py-2 rounded hover:bg-slate-600"
            >
              추가하기
            </button>
          </motion.form>

        )}
      </AnimatePresence>


      {/* 경고 메세지 */}
      <AnimatePresence>
        {formError && (
          <motion.div
            key="form-error"
            initial={hasRenderedOnce.current ? { opacity: 0, scale: 0 } : false}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.6 }}
            className="fixed top-18 left-1/2 transform -translate-x-[40%] z-50
                      w-[55%] max-w-xl bg-red-100 text-red-700 px-6 py-3 rounded shadow text-center text-sm font-semibold"
          >
            {formError}
          </motion.div>
        )}
      </AnimatePresence>


      {/* 이미지 추가 모달 창 */}
      {imageModalOpen && (
      <div className="fixed inset-0 flex items-center justify-center z-50">
        {/* 배경 박스 (모달보다 약간 큰 반투명 박스) */}
        <div className="absolute w-[360px] h-[220px] bg-gray-100 bg-opacity-80 rounded-lg shadow-inner"></div>

        {/* 모달 창 (실제 입력 영역) */}
        <div className="relative bg-white p-5 rounded min-w-[150px] w-[300px] shadow-lg border z-10">
          <h2 className="text-lg font-semibold mb-3">이미지 URL 입력</h2>
          
          <input
            name="image"
            placeholder="이미지 URL (선택)"
            value={form.image}
            onChange={(e) => setForm({ ...form, image: e.target.value })}
            className="w-full border px-3 py-2 rounded mb-4"
          />

          <div className="flex justify-end space-x-2">
            <button
              onClick={() => {
                if (!form.image.trim()) {
                  alert('이미지 URL을 입력하세요.')
                  return
                }
                setImageModalOpen(false)
              }}
              className="px-3 py-1 bg-slate-400 text-white rounded hover:bg-slate-600"
            >
              추가하기
            </button>

            <button
              onClick={() => setImageModalOpen(false)}
              className="px-3 py-1 bg-gray-300 rounded"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    )}

      
      <div className="flex">
        <Sidebar />
        <main className="ml-48 flex-1 p-6">
          {/* 기존 Masonry, form 등 UI 코드 */}
        </main>
      </div>
      
  
    {/* Masonry Grid */} 
      <div className="relative pl-20 pt-16 pr-12">
        <Sidebar />
        <ScrollCircle />
        <motion.div
          layout
          transition={{ layout: { duration: 0.4, ease: "easeInOut" } }}
        >
          <div className="w-full max-w-screen px-4">
            <Masonry
              breakpointCols={{ default: 4, 1200: 3, 960: 2, 650: 1 }}
              className="flex w-auto"
              columnClassName="masonry-column"
            >
              {filteredItems.map((item, i) => (
                <motion.a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ y: -20, opacity: 0 }}
                  animate={isReady ? { y: 0, opacity: 1 } : { y: -20, opacity: 0 }}
                  exit={{ y: 0, opacity: 0 }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="block mb-5 bg-slate-100 rounded"
                >
                  {renderItemContent(item, i)}
                </motion.a>
              ))}
            </Masonry>
          </div>
        </motion.div>
      </div>
    </main>
  )
}