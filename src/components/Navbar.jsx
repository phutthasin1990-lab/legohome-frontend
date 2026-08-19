import React from 'react'

// รับ props ที่ชื่อ setCurrentPage มาจาก App.jsx เพื่อใช้เปลี่ยนหน้า
function Navbar({ setCurrentPage }) {
  return (
    <nav className="top-nav">
      <div className="nav-items">
        {/* เมื่อกดเมนู ให้เซ็ตหน้าปัจจุบันกลับไปที่ 'home' */}
        <a href="#home" onClick={() => setCurrentPage('home')}>ໂຄງສ້າງເວັບທີ່ທ່ານຕ້ອງການ</a>
        <a href="#about" onClick={() => setCurrentPage('home')}>ກ່ຽວກັບໂຄງສ້າງເວັບຕິດຕໍ່ພົວພັນ</a>
        <a href="#contact" onClick={() => setCurrentPage('home')}>ຕິດຕໍ່ບໍລິສັດ</a>
      </div>
      {/* เมื่อกดปุ่ม ให้เซ็ตหน้าปัจจุบันเป็น 'login' */}
      <button className="login-btn" onClick={() => setCurrentPage('login')}>
        ເຂົ້າສູ່ລະບົບ
      </button>
    </nav>
  )
}

export default Navbar