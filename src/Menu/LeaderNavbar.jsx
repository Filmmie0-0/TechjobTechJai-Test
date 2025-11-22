import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import "bootstrap-icons/font/bootstrap-icons.css";

const leaderNavbar = ({ onLogout }) => {
    const location = useLocation()
    const [activeMenu, setActiveMenu] = useState(location.pathname)
    const navigate = useNavigate()

    useEffect(() => {
        setActiveMenu(location.pathname)
    }, [location.pathname])

    const handleLogout = () => {
        // ถ้ามี onLogout function ส่งมาจาก parent component (App.jsx)
        if (onLogout) {
            onLogout() // เรียกใช้ฟังก์ชัน logout จาก App.jsx
        }

        // นำทางไปหน้า login (ใช้ navigate แทน Link เพราะเราต้องทำงานก่อน redirect)
        navigate('/login')
    }

    return (
        <div className="border-1" style={{ width: '14rem', backgroundColor: 'black', position: 'fixed', height: '100vh' }}>
            
            <div className="d-flex align-items-center justify-content-between border-1 m-3 border-light px-2 py-2 btn btn-outline-danger" style={{ borderRadius: '30px' }}
                onClick={handleLogout}>
                <div>
                    <span className='text-light ml-4'>Logout</span>
                </div>
                <div>
                    <button><i className="bi bi-box-arrow-right text-light"></i></button>
                </div>
            </div>

            <p className='mt-2 text-light mx-4'>Main Menu</p>
            <Link to="/leader">
                <button
                    className={`btn mb-2 w-100 ${activeMenu === '/cm' ? 'btn-light' : 'text-light'}`}
                    onClick={() => setActiveMenu('/leader')}
                >
                    หน้าหลัก
                </button>
            </Link>
            <Link to="/leader-list">
                <button
                    className={`btn mb-2 w-100 ${activeMenu === '/list' ? 'btn-light' : 'text-light'}`}
                    onClick={() => setActiveMenu('/leader-list')}
                >
                    รายชื่อ
                </button>
            </Link>
            <Link to="/leader-setting">
                <button
                    className={`btn mb-2 w-100 ${activeMenu === '/cmsetting' ? 'btn-light' : 'text-light'}`}
                    onClick={() => setActiveMenu('/leader-setting')}
                >
                    ตั้งค่า
                </button>
            </Link>
        </div>
    )
}

export default leaderNavbar