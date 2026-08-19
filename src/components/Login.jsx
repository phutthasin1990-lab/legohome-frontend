import React, { useState } from 'react'

function Login() {
  const [isLogin, setIsLogin] = useState(true)

  // 1. สร้าง State เพื่อเก็บค่าที่ผู้ใช้พิมพ์ในช่องต่างๆ
  const [username, setUsername] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')

  // 2. ฟังก์ชันนี้จะทำงานเมื่อผู้ใช้กดปุ่ม "เข้าสู่ระบบ" หรือ "สร้างบัญชีใหม่"
  const handleSubmit = async (e) => {
    e.preventDefault() // ป้องกันไม่ให้หน้าเว็บรีเฟรชเมื่อกดปุ่ม Submit

    // แก้ไข URL ของ API ให้ชี้ไปที่เซิร์ฟเวอร์ Railway ของคุณ
    const endpoint = isLogin ? 'https://api.legohome.pro/login' : 'https://api.legohome.pro/register'
    
    // จัดเตรียมข้อมูลที่จะส่งไปให้ API
    const payload = {
      username: username,
      password: password,
      // ส่งเบอร์โทรไปด้วยเฉพาะตอนลงทะเบียน
      ...( !isLogin && { phone: phone } ) 
    }

    try {
      // 3. ใช้คำสั่ง fetch เพื่อยิงข้อมูลไปหา API Backend
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      })

      const data = await response.json()

      // ตรวจสอบผลลัพธ์จาก Backend
      if (response.ok) {
        alert(data.message) // แสดงข้อความสำเร็จ (เช่น "ลงทะเบียนสำเร็จ!")
        if (!isLogin) {
          // ถ้าสมัครสำเร็จ ให้สลับกลับมาหน้า Login อัตโนมัติและเคลียร์ช่องเบอร์โทร
          setIsLogin(true)
          setPhone('')
        }
      } else {
        alert('เกิดข้อผิดพลาด: ' + data.message) // แสดงข้อความแจ้งเตือนเมื่อผิดพลาด
      }

    } catch (error) {
      console.error('Error:', error)
      alert('ไม่สามารถเชื่อมต่อกับเซิร์ฟเวอร์ API ได้ โปรดตรวจสอบการเชื่อมต่ออินเทอร์เน็ต')
    }
  }

  return (
    <div className="form-container">
      <h2>{isLogin ? 'ເຂົ້າສູ່ລະບົບ' : 'ລົງທະບຽນ'}</h2>
      
      {/* เพิ่ม onSubmit เข้าไปใน form เพื่อเรียกใช้ฟังก์ชัน handleSubmit */}
      <form onSubmit={handleSubmit}>
        
        <input 
          type="text" 
          placeholder="ຊື່ຜູ້ໃຊ້ (Username)" 
          required 
          value={username}
          onChange={(e) => setUsername(e.target.value)} // ดึงข้อความมาเก็บใน state
        />
        
        {!isLogin && (
          <input 
            type="text" 
            placeholder="ເບີໂທລະສັບ (Phone)" 
            required 
            value={phone}
            onChange={(e) => setPhone(e.target.value)} // ดึงข้อความมาเก็บใน state
          />
        )}
        
        <input 
          type="password" 
          placeholder="ລະຫັດຜ່ານ (Password)" 
          required 
          value={password}
          onChange={(e) => setPassword(e.target.value)} // ดึงข้อความมาเก็บใน state
        />
        
        <button type="submit" className="submit-btn">
          {isLogin ? 'ເຂົ້າສູ່ລະບົບ' : 'ສ້າງບັນຊີໃໝ່'}
        </button>
      </form>

      <p className="toggle-text">
        {isLogin ? 'ຍັງບໍ່ມີບັນຊີບໍ່? ' : 'ມີບັນຊີແລ້ວບໍ່? '}
        <span onClick={() => setIsLogin(!isLogin)}>
          {isLogin ? 'ລົງທະບຽນທີ່ນີ້' : 'ເຂົ້າສູ່ລະບົບທີ່ນີ້'}
        </span>
      </p>
    </div>
  )
}

export default Login