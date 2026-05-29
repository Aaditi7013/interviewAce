import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { FiMenu, FiX, FiUser } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import ThemeToggle from './ThemeToggle';

const publicLinks = [
  { to: '/', label: 'Home' },
  { to: '/questions', label: 'Questions' },
];

const authLinks = [
  { to: '/dashboard', label: 'Dashboard' },
  { to: '/questions', label: 'Questions' },
  { to: '/quiz', label: 'Quiz' },
];

/** Sticky top navigation */
export default function Navbar({ variant = 'public' }) {
  const [open, setOpen] = useState(false);
  const { user } = useAuth();
  const navigate = useNavigate();
  const links = user ? authLinks : publicLinks;

  const linkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors ${
      isActive
        ? 'text-indigo-600 dark:text-indigo-400'
        : 'text-slate-600 hover:text-indigo-600 dark:text-slate-300 dark:hover:text-indigo-400'
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-800/80 dark:bg-slate-900/80">
      <div className="page-container flex h-16 items-center justify-between">
        <Link to="/" className="text-xl font-bold gradient-text">
          InterviewAce
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          {user ? (
            <button
              type="button"
              onClick={() => navigate('/profile')}
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md transition-transform hover:scale-105"
              aria-label="Profile"
            >
              <FiUser className="h-5 w-5" />
            </button>
          ) : (
            <div className="hidden gap-2 sm:flex">
              <Link to="/login" className="rounded-xl px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800">
                Login
              </Link>
              <Link to="/register" className="btn-primary !px-4 !py-2 text-sm">
                Register
              </Link>
            </div>
          )}
          <button
            type="button"
            className="rounded-lg p-2 text-slate-700 md:hidden dark:text-slate-200"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
          >
            {open ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-3">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={linkClass} onClick={() => setOpen(false)}>
                {l.label}
              </NavLink>
            ))}
            {!user && (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="text-sm font-medium text-slate-600">Login</Link>
                <Link to="/register" onClick={() => setOpen(false)} className="btn-primary text-center">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
