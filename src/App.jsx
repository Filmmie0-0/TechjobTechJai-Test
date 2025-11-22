import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import LoginPage from "./Login/Login.jsx";
import UserDashboard from "./User/UserDashborad.jsx";
import UserLayout from "./layouts/LeaderLayout.jsx";
import UserCalendar from "./User/UserCalendar.jsx";
import UserNotification from "./User/UserNotification.jsx";
import UserWorkSheet from "./User/UserWorkSheet.jsx";

import AdminDashboard from "./Admin/AdminDashboard.jsx";
import AdminLayout from "./layouts/AdminLayout.jsx";
import AdminRecord from "./Admin/AdminRecord.jsx";
import AdminSetting from "./Admin/AdminSetting.jsx";
import AdminWork from "./Admin/AdminWork.jsx";
import AdminAccount from "./Admin/AdminAccount.jsx";

import ManagerDashboard from "./Manager/ManagerDashboard.jsx";
import ManagerLayout from "./layouts/ManagerLayout.jsx";
// import ManagerWork from "./Manager/ManagerWork.jsx";
// import ManagerRecord from "./Manager/ManagerRecord.jsx";
// import ManagerSetting from "./Manager/ManagerSetting.jsx";
// import ManagerAccount from "./Manager/ManagerAccount.jsx";

import LeaderDashboard from "./Leader/LeaderDashboard.jsx";
import LeaderLayout from "./layouts/LeaderLayout.jsx";
import LeaderWork from "./Leader/LeaderWork.jsx";
import LeaderReport from "./Leader/LeaderReport.jsx";
import LeaderSetting from "./Leader/LeaderSetting.jsx";
import LeaderList from "./Leader/LeaderList.jsx";

import "./App.css";

// ฟังก์ชันช่วยในการตัดสินใจว่าจะ Redirect ไปที่ใด
const getDashboardPath = (userType) => {
  switch (userType) {
    case 'admin':
      return '/admin';
    case 'manager':
      return '/manager';
    case 'leader':
      return '/leader';
    case 'user':
    default:
      return '/user';
  }
};

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userType, setUserType] = useState(null);

  // ฟังก์ชัน Login - บันทึก username และ userType
  const handleLogin = (username, type) => {
    setIsAuthenticated(true);
    setUserType(type);
    console.log('Login successful:', { username, type }); // ดู log เพื่อ debug
  };

  // ฟังก์ชัน Logout - รีเซ็ตทุกอย่างกลับไปเป็นค่าเริ่มต้น
  // *** นี่คือสาเหตุที่ logout ไม่ทำงาน เพราะไม่ได้ส่งไปให้ Layout ***
  const handleLogout = () => {
    console.log('Logging out...'); // ดู log เพื่อตรวจสอบว่าฟังก์ชันถูกเรียกหรือไม่
    setIsAuthenticated(false); // เปลี่ยนสถานะเป็นไม่ได้ login
    setUserType(null); // ลบข้อมูล userType
  };

  // ฟังก์ชันตรวจสอบสิทธิ์การเข้าถึง Dashboard
  const getDashboardElement = (Component, expectedUserType) => {
    return isAuthenticated && userType === expectedUserType ?
      <Component /> : <Navigate to="/login" replace />;
  };

  return (
    <Router>
      <Routes>
        {/* หน้า Login */}
        <Route
          path="/login/"
          element={
            isAuthenticated ?
              <Navigate to={getDashboardPath(userType)} replace />
              : <LoginPage onLogin={handleLogin} />
          }
        />

        {/* --- User Routes --- */}
        {/* *** ส่ง onLogout ไปให้ UserLayout *** */}
        <Route element={<UserLayout onLogout={handleLogout} />}>
          <Route path="/user" element={getDashboardElement(UserDashboard, 'user')} />
          <Route path="calendar" element={<UserCalendar />} />
          <Route path="notification" element={<UserNotification />} />
          <Route path="work-worksheet" element={<UserWorkSheet />} />
        </Route>

        {/* --- Admin Routes --- */}
        {/* *** ส่ง onLogout ไปให้ AdminLayout *** */}
        <Route element={<AdminLayout onLogout={handleLogout} />}>
          <Route path="/admin" element={getDashboardElement(AdminDashboard, 'admin')} />
          <Route path="work" element={<AdminWork />} />
          <Route path="record" element={<AdminRecord />} />
          <Route path="setting" element={<AdminSetting />} />
          <Route path="account" element={<AdminAccount />} />
        </Route>

        {/* --- Manager Routes --- */}
        {/* *** ส่ง onLogout ไปให้ ManagerLayout (สำคัญมาก!) *** */}
        <Route element={<ManagerLayout onLogout={handleLogout} />}>
          <Route path="/manager" element={getDashboardElement(ManagerDashboard, 'manager')} />
          {/* เปิด comment ถ้ามี component แล้ว */}
          {/* <Route path="manager-work" element={<ManagerWork />} /> */}
          {/* <Route path="manager-record" element={<ManagerRecord />} /> */}
          {/* <Route path="manager-account" element={<ManagerAccount />} /> */}
          {/* <Route path="manager-setting" element={<ManagerSetting />} /> */}
        </Route>

        {/* --- Leader Routes --- */}
        {/* *** ส่ง onLogout ไปให้ LeaderLayout *** */}
        <Route element={<LeaderLayout onLogout={handleLogout} />}>
          <Route path="/leader" element={getDashboardElement(LeaderDashboard, 'leader')} />
          <Route path="leader-work" element={<LeaderWork />} />
          <Route path="leader-report" element={<LeaderReport />} />
          <Route path="leader-list" element={<LeaderList />} />
          <Route path="leader-setting" element={<LeaderSetting />} />
        </Route>

        {/* --- Default Route --- */}
        <Route path="/" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
  );
}