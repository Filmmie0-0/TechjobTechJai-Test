import { Outlet } from "react-router-dom";
import LeaderNavbar from "../Menu/LeaderNavbar";

const leaderlayout = ({ onLogout }) => {
    return (
        <div className="d-flex mx-auto " style={{ width: '100%', height: '100vh' }}>
            {/* <AppHeader /> */}
            <LeaderNavbar onLogout={onLogout}/>
            <Outlet />
            {/* <AppFooter /> */}
        </div>
    );
}

export default leaderlayout;