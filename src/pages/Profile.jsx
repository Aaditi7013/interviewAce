import { useNavigate } from 'react-router-dom';
import { FiMail, FiCalendar, FiLogOut, FiBookOpen, FiClipboard, FiBookmark } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import ThemeToggle from '../components/ThemeToggle';

export default function Profile() {
  const { user, logout, getProgress, getFavorites, getQuizScores } = useAuth();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const progress = getProgress();
  const favorites = getFavorites();
  const quizScores = getQuizScores();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="page-container animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        My <span className="gradient-text">Profile</span>
      </h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        <div className="glass-card p-8 lg:col-span-1">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-3xl font-bold text-white">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
          <h2 className="mt-4 text-center text-xl font-bold text-slate-900 dark:text-white">{user?.name}</h2>
          <div className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
            <p className="flex items-center gap-2"><FiMail /> {user?.email}</p>
            <p className="flex items-center gap-2">
              <FiCalendar /> Joined {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'Recently'}
            </p>
          </div>
          <div className="mt-6 flex items-center justify-between">
            <span className="text-sm text-slate-600 dark:text-slate-400">Theme: {theme}</span>
            <ThemeToggle />
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 py-3 font-medium text-rose-600 transition hover:bg-rose-50 dark:border-rose-900 dark:hover:bg-rose-900/20"
          >
            <FiLogOut /> Logout
          </button>
        </div>

        <div className="space-y-6 lg:col-span-2">
          <div className="glass-card p-6">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Progress Summary</h3>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-indigo-50 p-4 dark:bg-indigo-900/30">
                <FiBookOpen className="h-6 w-6 text-indigo-600" />
                <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{progress.practiced || 0}</p>
                <p className="text-xs text-slate-500">Questions Practiced</p>
              </div>
              <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-900/30">
                <FiClipboard className="h-6 w-6 text-emerald-600" />
                <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{quizScores.length}</p>
                <p className="text-xs text-slate-500">Quizzes Attempted</p>
              </div>
              <div className="rounded-xl bg-amber-50 p-4 dark:bg-amber-900/30">
                <FiBookmark className="h-6 w-6 text-amber-600" />
                <p className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">{favorites.length}</p>
                <p className="text-xs text-slate-500">Total Favorites</p>
              </div>
            </div>
          </div>

          {quizScores.length > 0 && (
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Quiz Scores</h3>
              <ul className="mt-4 space-y-2">
                {quizScores.slice(0, 5).map((s, i) => (
                  <li key={i} className="flex justify-between rounded-lg border border-slate-100 p-3 dark:border-slate-700">
                    <span className="text-sm text-slate-700 dark:text-slate-300">{s.category} Quiz</span>
                    <span className="font-semibold text-indigo-600">{s.percentage}%</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
