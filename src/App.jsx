import React, { useState } from 'react'
import './App.css'

// นำเข้าไฟล์ Components ที่เราแยกไว้
import Navbar from './components/Navbar'
import Home from './components/Home'
import Login from './components/Login'

function App() {
  // สร้าง State ควบคุมหน้าจอไว้ที่ไฟล์หลัก
  const [currentPage, setCurrentPage] = useState('home')

  return (
    <div className="app-container">
      
      {/* ส่งฟังก์ชัน setCurrentPage เข้าไปใน Navbar */}
      <Navbar setCurrentPage={setCurrentPage} />

      <main className="content-area">
        {/* แสดงผลหน้าต่างๆ ตามค่าของ currentPage */}
        {currentPage === 'home' && <Home />}
        {currentPage === 'login' && <Login />}
      </main>

    </div>
  )
}

export default App