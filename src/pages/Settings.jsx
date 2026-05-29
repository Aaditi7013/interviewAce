import { useState } from 'react';
import { FiSun, FiMoon, FiTrash2, FiAlertTriangle } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';

export default function Settings() {
  const { theme, setTheme } = useTheme();
  const { resetAppData } = useAuth();
  const [showConfirm, setShowConfirm] = useState(false);
  const [resetDone, setResetDone] = useState(false);

  const handleReset = () => {
    resetAppData();
    setResetDone(true);
    setShowConfirm(false);
    setTimeout(() => setResetDone(false), 3000);
  };

  return (
    <div className="page-container animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        <span className="gradient-text">Settings</span>
      </h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">Customize your InterviewAce experience</p>

      <div className="mt-8 max-w-2xl space-y-6">
        {/* Theme */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Appearance</h2>
          <p className="mt-1 text-sm text-slate-500">Choose your preferred theme</p>
          <div className="mt-4 flex gap-4">
            <button
              type="button"
              onClick={() => setTheme('light')}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl border-2 p-4 transition-all ${
                theme === 'light'
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : 'border-slate-200 dark:border-slate-600'
              }`}
            >
              <FiSun className="h-5 w-5" /> Light
            </button>
            <button
              type="button"
              onClick={() => setTheme('dark')}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl border-2 p-4 transition-all ${
                theme === 'dark'
                  ? 'border-indigo-500 bg-indigo-950/50 text-indigo-300'
                  : 'border-slate-200 dark:border-slate-600'
              }`}
            >
              <FiMoon className="h-5 w-5" /> Dark
            </button>
          </div>
        </div>

        {/* Reset data */}
        <div className="glass-card border-rose-200 p-6 dark:border-rose-900/50">
          <h2 className="flex items-center gap-2 text-lg font-semibold text-rose-700 dark:text-rose-400">
            <FiAlertTriangle /> Danger Zone
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Reset all your progress, favorites, notes, and quiz scores. This cannot be undone.
          </p>
          {resetDone && (
            <p className="mt-3 text-sm text-emerald-600">App data has been reset successfully.</p>
          )}
          {!showConfirm ? (
            <button
              type="button"
              onClick={() => setShowConfirm(true)}
              className="mt-4 flex items-center gap-2 rounded-xl border border-rose-300 px-4 py-2 text-sm font-medium text-rose-600 transition hover:bg-rose-50 dark:border-rose-800 dark:hover:bg-rose-900/20"
            >
              <FiTrash2 /> Reset App Data
            </button>
          ) : (
            <div className="mt-4 flex gap-3">
              <button type="button" onClick={handleReset} className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-medium text-white">
                Confirm Reset
              </button>
              <button type="button" onClick={() => setShowConfirm(false)} className="rounded-xl border px-4 py-2 text-sm dark:border-slate-600">
                Cancel
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
