import React from 'react';
import { Outlet } from 'react-router-dom';
import AppNavbar from '../Menu/AppNavbar';
function AppLayout({ onLogout }) {

  return (
    <div>
      <AppNavbar onLogout={onLogout} />
      <Outlet />
    </div>
  );
}

export default AppLayout;
