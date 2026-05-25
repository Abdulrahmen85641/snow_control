import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Heart, DollarSign, Target, Clock, Users, BookOpen, Home,
  ChevronLeft, ChevronRight, LogOut, Menu, X, Settings,
} from 'lucide-react';
import type { CategoryId } from '@/types';
import { useAuth } from '@/contexts/AuthContext';
import { useIsMobile } from '@/hooks/use-mobile';

const ICON_MAP: Record<string, React.ElementType> = {
  'layout-dashboard': LayoutDashboard,
  heart: Heart,
  'dollar-sign': DollarSign,
  target: Target,
  clock: Clock,
  users: Users,
  'book-open': BookOpen,
  home: Home,
};

const TABS: { id: CategoryId; label: string; icon: string }[] = [
  { id: 'overview', label: 'Dashboard', icon: 'layout-dashboard' },
  { id: 'health', label: 'Health', icon: 'heart' },
  { id: 'finance', label: 'Finance', icon: 'dollar-sign' },
  { id: 'growth', label: 'Growth', icon: 'target' },
  { id: 'time', label: 'Time', icon: 'clock' },
  { id: 'relationships', label: 'Relations', icon: 'users' },
  { id: 'learning', label: 'Learning', icon: 'book-open' },
  { id: 'environment', label: 'Home', icon: 'home' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const isMobile = useIsMobile();

  const currentPath = location.pathname.replace('/', '') || 'overview';

  // Close mobile menu on navigation
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Close mobile menu on escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  const getIcon = (iconName: string) => {
    const Icon = ICON_MAP[iconName] || LayoutDashboard;
    return Icon;
  };

  const handleNavigate = (tabId: CategoryId) => {
    navigate(tabId === 'overview' ? '/' : `/${tabId}`);
  };

  const displayName = user?.displayName || 'User';
  const initials = user?.initials || 'U';

  // Mobile Header Bar
  if (isMobile) {
    return (
      <>
        {/* Fixed mobile header */}
        <div className="fixed top-0 left-0 right-0 h-14 bg-white/90 backdrop-blur-md border-b border-[#F0F0F0] z-[100] flex items-center justify-between px-4">
          <button
            onClick={() => setMobileOpen(true)}
            className="p-2 rounded-lg hover:bg-[#F5F5F5] transition-colors text-[#121212]"
            aria-label="Open menu"
          >
            <Menu size={22} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-[#006D62] flex items-center justify-center">
              <span
                className="text-white text-sm font-bold leading-none"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                V
              </span>
            </div>
            <span className="text-sm font-bold tracking-[0.12em] text-[#121212]">VERVE</span>
          </div>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#006D62] to-[#8DB0A4] flex items-center justify-center">
            <span className="text-white text-[10px] font-bold">{initials}</span>
          </div>
        </div>

        {/* Mobile drawer overlay */}
        <AnimatePresence>
          {mobileOpen && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="fixed inset-0 bg-black/40 z-[200]"
                onClick={() => setMobileOpen(false)}
              />
              <motion.aside
                initial={{ x: '-100%' }}
                animate={{ x: 0 }}
                exit={{ x: '-100%' }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                className="fixed left-0 top-0 bottom-0 w-[280px] bg-white z-[300] flex flex-col shadow-2xl"
              >
                {/* Drawer header */}
                <div className="flex items-center justify-between px-5 h-16 border-b border-[#F0F0F0]">
                  <div className="flex items-center gap-3">
                    <div className="w-7 h-7 rounded-full bg-[#006D62] flex items-center justify-center">
                      <span
                        className="text-white text-sm font-bold leading-none"
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        V
                      </span>
                    </div>
                    <span className="text-sm font-bold tracking-[0.12em] text-[#121212]">VERVE</span>
                  </div>
                  <button
                    onClick={() => setMobileOpen(false)}
                    className="p-2 rounded-lg hover:bg-[#F5F5F5] transition-colors text-[#6B6B6B]"
                    aria-label="Close menu"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* User profile card */}
                <div className="px-4 py-4 border-b border-[#F0F0F0]">
                  <div className="flex items-center gap-3 p-3 bg-[#F8FAF9] rounded-xl">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#006D62] to-[#8DB0A4] flex items-center justify-center flex-shrink-0">
                      <span className="text-white text-sm font-bold">{initials}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-[#121212] truncate">{displayName}</p>
                      <p className="text-[10px] text-[#6B6B6B]">@{user?.username || 'user'}</p>
                    </div>
                  </div>
                </div>

                {/* Nav tabs */}
                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                  {TABS.map((tab) => {
                    const isActive = currentPath === tab.id;
                    const Icon = getIcon(tab.icon);
                    return (
                      <button
                        key={tab.id}
                        onClick={() => handleNavigate(tab.id)}
                        className={`
                          relative w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium
                          transition-all duration-200 ease-out
                          ${isActive
                            ? 'bg-[#E6F2EF] text-[#006D62]'
                            : 'text-[#6B6B6B] hover:bg-[#F5F5F5]'
                          }
                        `}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="mobile-active-indicator"
                            className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#006D62] rounded-r-full"
                            transition={{ duration: 0.2 }}
                          />
                        )}
                        <Icon size={20} strokeWidth={1.5} className="flex-shrink-0" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>

                {/* Bottom */}
                <div className="px-3 pb-4 space-y-2 border-t border-[#F0F0F0] pt-3">
                  <button
                    onClick={logout}
                    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#FF6B5B] hover:bg-[#FFF0EE] transition-colors text-sm font-medium"
                  >
                    <LogOut size={18} />
                    <span>Sign Out</span>
                  </button>
                </div>
              </motion.aside>
            </>
          )}
        </AnimatePresence>
      </>
    );
  }

  // Desktop sidebar
  return (
    <motion.aside
      animate={{ width: collapsed ? 64 : 200 }}
      transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
      className="fixed left-0 top-0 h-screen bg-white border-r border-[#F0F0F0] z-[100] flex flex-col shadow-[0_0_20px_rgba(0,0,0,0.04)]"
    >
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 h-16 flex-shrink-0">
        <div className="w-7 h-7 rounded-full bg-[#006D62] flex items-center justify-center flex-shrink-0">
          <span
            className="text-white text-sm font-bold leading-none"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            V
          </span>
        </div>
        <motion.span
          animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : 'auto' }}
          transition={{ duration: 0.15 }}
          className="text-sm font-bold tracking-[0.12em] text-[#121212] overflow-hidden whitespace-nowrap"
        >
          VERVE
        </motion.span>
      </div>

      {/* Nav Tabs */}
      <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
        {TABS.map((tab) => {
          const isActive = currentPath === tab.id;
          const Icon = getIcon(tab.icon);
          return (
            <button
              key={tab.id}
              onClick={() => handleNavigate(tab.id)}
              title={collapsed ? tab.label : undefined}
              className={`
                relative w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium
                transition-all duration-200 ease-out group
                ${isActive
                  ? 'bg-[#E6F2EF] text-[#006D62]'
                  : 'text-[#6B6B6B] hover:bg-[#F5F5F5]'
                }
              `}
            >
              {isActive && (
                <motion.div
                  layoutId="active-indicator"
                  className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#006D62] rounded-r-full"
                  transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
                />
              )}
              <Icon size={20} strokeWidth={1.5} className="flex-shrink-0" />
              <motion.span
                animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : 'auto' }}
                transition={{ duration: 0.15 }}
                className="overflow-hidden whitespace-nowrap"
              >
                {tab.label}
              </motion.span>
            </button>
          );
        })}
      </nav>

      {/* Bottom Section */}
      <div className="px-3 pb-4 space-y-2 flex-shrink-0">
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-[#6B6B6B] hover:bg-[#F5F5F5] transition-colors duration-150"
        >
          {collapsed ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
          {!collapsed && (
            <span className="text-xs font-medium">Collapse</span>
          )}
        </button>

        {/* User profile */}
        <div className="flex items-center gap-3 px-3 py-2 group relative">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#006D62] to-[#8DB0A4] flex items-center justify-center flex-shrink-0">
            <span className="text-white text-xs font-bold">{initials}</span>
          </div>
          <motion.div
            animate={{ opacity: collapsed ? 0 : 1, width: collapsed ? 0 : 'auto' }}
            transition={{ duration: 0.15 }}
            className="overflow-hidden whitespace-nowrap flex-1 min-w-0"
          >
            <p className="text-xs font-medium text-[#121212] truncate">{displayName}</p>
            <p className="text-[10px] text-[#6B6B6B]">@{user?.username || 'user'}</p>
          </motion.div>
        </div>

        {/* Settings & Logout */}
        {!collapsed && (
          <div className="flex gap-1">
            <button
              onClick={logout}
              className="flex-1 flex items-center justify-center gap-1.5 px-2 py-1.5 rounded-lg text-[#FF6B5B] hover:bg-[#FFF0EE] transition-colors text-[10px] font-medium"
            >
              <LogOut size={12} />
              Sign Out
            </button>
          </div>
        )}
        {collapsed && (
          <button
            onClick={logout}
            title="Sign Out"
            className="w-full flex items-center justify-center py-2 rounded-lg text-[#FF6B5B] hover:bg-[#FFF0EE] transition-colors"
          >
            <LogOut size={16} />
          </button>
        )}
      </div>
    </motion.aside>
  );
}
