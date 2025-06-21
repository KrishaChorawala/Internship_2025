import Sidebar1 from './Sidebar1'; // Sidebar component
import { Outlet } from 'react-router-dom';

function DashboardLayout() {
  return (
    <div className="dashboard-container">
      <Sidebar1 />
      <div className="dashboard-content">
        <Outlet />
      </div>
    </div>
  );
}
export default DashboardLayout;