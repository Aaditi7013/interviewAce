import { useState } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import {
  FiHome,
  FiHelpCircle,
  FiClipboard,
  FiBookmark,
  FiFileText,
  FiUser,
  FiSettings,
} from 'react-icons/fi';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const mobileNav = [
  { to: '/dashboard', icon: FiHome, label: 'Home' },
  { to: '/questions', icon: FiHelpCircle, label: 'Q&A' },
  { to: '/quiz', icon: FiClipboard, label: 'Quiz' },
  { to: '/favorites', icon: FiBookmark, label: 'Saved' },
  { to: '/profile', icon: FiUser, label: 'Profile' },
];

/** Layout wrapper for authenticated dashboard pages */
export default function DashboardLayout() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar variant="dashboard" />
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />

      <main
        className={`min-h-[calc(100vh-4rem)] pb-20 pt-6 transition-all duration-300 lg:pb-6 ${
          collapsed ? 'lg:pl-20' : 'lg:pl-64'
        }`}
      >
        <Outlet />
      </main>

      {/* Mobile bottom nav */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t border-slate-200 bg-white/95 px-2 py-2 backdrop-blur-xl lg:hidden dark:border-slate-800 dark:bg-slate-900/95">
        {mobileNav.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-xs ${
                isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-500'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            <span>{label}</span>
          </NavLink>
        ))}
        <NavLink
          to="/notes"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-xs ${
              isActive ? 'text-indigo-600' : 'text-slate-500'
            }`
          }
        >
          <FiFileText className="h-5 w-5" />
          <span>Notes</span>
        </NavLink>
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `flex flex-col items-center gap-0.5 rounded-lg px-3 py-1 text-xs ${
              isActive ? 'text-indigo-600' : 'text-slate-500'
            }`
          }
        >
          <FiSettings className="h-5 w-5" />
          <span>More</span>
        </NavLink>
      </nav>
    </div>
  );
}
