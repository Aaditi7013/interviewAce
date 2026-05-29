import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { FiBookOpen, FiClipboard, FiBookmark, FiFileText, FiArrowRight } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import ProgressCard from '../components/ProgressCard';

const quotes = [
  'Success is where preparation and opportunity meet. — Seneca',
  'The only way to do great work is to love what you do. — Steve Jobs',
  'Believe you can and you\'re halfway there. — Theodore Roosevelt',
  'It always seems impossible until it\'s done. — Nelson Mandela',
];

export default function Dashboard() {
  const { user, getProgress, getFavorites, getNotes, getQuizScores } = useAuth();
  const progress = getProgress();
  const favorites = getFavorites();
  const notes = getNotes();
  const quizScores = getQuizScores();

  const avgScore = useMemo(() => {
    if (!quizScores.length) return 0;
    const total = quizScores.reduce((sum, s) => sum + (s.percentage || 0), 0);
    return Math.round(total / quizScores.length);
  }, [quizScores]);

  const quote = quotes[new Date().getDate() % quotes.length];

  const recentActivity = useMemo(() => {
    const items = [];
    quizScores.slice(0, 3).forEach((s) => {
      items.push({ type: 'quiz', text: `Quiz: ${s.category} — ${s.percentage}%`, date: s.date });
    });
    if (progress.viewedQuestions?.length) {
      items.push({
        type: 'practice',
        text: `Practiced ${progress.practiced} questions`,
        date: new Date().toISOString(),
      });
    }
    return items.slice(0, 5);
  }, [quizScores, progress]);

  const chartData = quizScores.slice(0, 7).reverse();

  return (
    <div className="page-container animate-fade-in">
      <div className="glass-card mb-8 bg-gradient-to-r from-indigo-600 to-purple-600 p-8 text-white shadow-xl">
        <h1 className="text-2xl font-bold sm:text-3xl">
          Welcome back, {user?.name?.split(' ')[0] || 'Student'}! 👋
        </h1>
        <p className="mt-2 opacity-90">Keep pushing — your dream company is waiting.</p>
        <Link to="/questions" className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur transition hover:bg-white/30">
          Continue Practice <FiArrowRight />
        </Link>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <ProgressCard title="Questions Practiced" value={progress.practiced || 0} subtitle="Unique questions viewed" icon={FiBookOpen} color="indigo" />
        <ProgressCard title="Avg Quiz Score" value={`${avgScore}%`} subtitle={`${quizScores.length} quizzes taken`} icon={FiClipboard} color="green" />
        <ProgressCard title="Favorites" value={favorites.length} subtitle="Bookmarked questions" icon={FiBookmark} color="amber" />
        <ProgressCard title="Notes" value={notes.length} subtitle="Saved study notes" icon={FiFileText} color="rose" />
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {/* Progress chart */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Quiz Performance</h2>
          {chartData.length === 0 ? (
            <p className="mt-8 text-center text-sm text-slate-500">Take a quiz to see your progress chart</p>
          ) : (
            <div className="mt-6 flex h-48 items-end justify-between gap-2">
              {chartData.map((s, i) => (
                <div key={i} className="flex flex-1 flex-col items-center gap-2">
                  <div
                    className="w-full max-w-[40px] rounded-t-lg bg-gradient-to-t from-indigo-600 to-purple-500 transition-all"
                    style={{ height: `${Math.max(s.percentage || 0, 5)}%` }}
                  />
                  <span className="text-xs text-slate-500">{s.percentage}%</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent activity */}
        <div className="glass-card p-6">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Activity</h2>
          {recentActivity.length === 0 ? (
            <p className="mt-8 text-center text-sm text-slate-500">No activity yet. Start practicing!</p>
          ) : (
            <ul className="mt-4 space-y-3">
              {recentActivity.map((item, i) => (
                <li key={i} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3 dark:border-slate-700">
                  <div className={`h-2 w-2 rounded-full ${item.type === 'quiz' ? 'bg-indigo-500' : 'bg-emerald-500'}`} />
                  <span className="flex-1 text-sm text-slate-700 dark:text-slate-300">{item.text}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Motivational quote */}
      <div className="glass-card mt-8 border-l-4 border-indigo-500 p-6">
        <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">Daily Motivation</p>
        <p className="mt-2 text-lg italic text-slate-700 dark:text-slate-300">{quote}</p>
      </div>
    </div>
  );
}
