import { NavLink } from 'react-router-dom';
import {
  FiHome,
  FiHelpCircle,
  FiClipboard,
  FiBookmark,
  FiFileText,
  FiUser,
  FiSettings,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi';

const navItems = [
  { to: '/dashboard', icon: FiHome, label: 'Dashboard' },
  { to: '/questions', icon: FiHelpCircle, label: 'Questions' },
  { to: '/quiz', icon: FiClipboard, label: 'Quiz' },
  { to: '/favorites', icon: FiBookmark, label: 'Favorites' },
  { to: '/notes', icon: FiFileText, label: 'Notes' },
  { to: '/profile', icon: FiUser, label: 'Profile' },
  { to: '/settings', icon: FiSettings, label: 'Settings' },
];

/** Collapsible dashboard sidebar */
export default function Sidebar({ collapsed, onToggle }) {
  return (
    <aside
      className={`fixed left-0 top-16 z-40 hidden h-[calc(100vh-4rem)] flex-col border-r border-slate-200 bg-white/90 backdrop-blur-xl transition-all duration-300 dark:border-slate-800 dark:bg-slate-900/90 lg:flex ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      <div className="flex flex-1 flex-col gap-1 p-3">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            title={collapsed ? label : undefined}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg shadow-indigo-500/25'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`
            }
          >
            <Icon className="h-5 w-5 shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </div>
      <button
        type="button"
        onClick={onToggle}
        className="m-3 flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-600 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
        aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
      >
        {collapsed ? <FiChevronRight className="h-5 w-5" /> : <FiChevronLeft className="h-5 w-5" />}
      </button>
    </aside>
  );
}
