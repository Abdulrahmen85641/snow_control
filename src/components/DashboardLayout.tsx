import { Outlet } from 'react-router';
import Sidebar from './Sidebar';
import { useIsMobile } from '@/hooks/use-mobile';

export default function DashboardLayout() {
  const isMobile = useIsMobile();

  return (
    <div className="min-h-screen bg-white">
      <Sidebar />
      <main
        className="min-h-screen transition-all duration-300"
        style={{ marginLeft: isMobile ? 0 : 200 }}
      >
        {/* Mobile top padding to account for the mobile header bar */}
        {isMobile && <div className="h-14" />}
        <Outlet />
      </main>
    </div>
  );
}
