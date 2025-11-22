import { Outlet } from 'react-router-dom';
import ManagerNavbar from "../Menu/ManagerNavbar"



const AdminLayout = ({ onLogout }) => {

  return (
    <div className="d-flex mx-auto " style={{ width: '100%', height: '100vh' }}>
      {/* <AppHeader /> */}
      <ManagerNavbar onLogout={onLogout} />
      <Outlet />
      {/* <AppFooter /> */}
    </div>
  );
}

export default AdminLayout;
