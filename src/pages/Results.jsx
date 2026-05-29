import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FiCheckCircle, FiXCircle, FiAward } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

function getFeedback(percentage) {
  if (percentage >= 90) return { msg: 'Outstanding! You are interview-ready! 🏆', color: 'text-emerald-600' };
  if (percentage >= 70) return { msg: 'Great job! Keep practicing to reach excellence.', color: 'text-indigo-600' };
  if (percentage >= 50) return { msg: 'Good effort! Review weak areas and try again.', color: 'text-amber-600' };
  return { msg: 'Keep learning! Every attempt makes you stronger.', color: 'text-rose-600' };
}

export default function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const { saveQuizScore } = useAuth();
  const data = location.state;

  useEffect(() => {
    if (!data) {
      navigate('/quiz', { replace: true });
      return;
    }
    saveQuizScore({
      category: data.category,
      correct: data.correct,
      wrong: data.wrong,
      total: data.total,
      percentage: data.percentage,
    });
  }, [data, navigate, saveQuizScore]);

  if (!data) return null;

  const feedback = getFeedback(data.percentage);

  return (
    <div className="page-container animate-fade-in">
      <div className="mx-auto max-w-2xl">
        <div className="glass-card p-8 text-center">
          <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 text-white">
            <FiAward className="h-10 w-10" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Quiz Complete!</h1>
          <p className={`mt-3 text-lg font-medium ${feedback.color}`}>{feedback.msg}</p>

          <div className="mt-8 text-6xl font-extrabold gradient-text">{data.percentage}%</div>
          <p className="mt-2 text-slate-600 dark:text-slate-400">{data.category} Quiz</p>

          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800">
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{data.total}</p>
              <p className="text-xs text-slate-500">Total</p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-4 dark:bg-emerald-900/30">
              <FiCheckCircle className="mx-auto h-6 w-6 text-emerald-600" />
              <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-300">{data.correct}</p>
              <p className="text-xs text-slate-500">Correct</p>
            </div>
            <div className="rounded-xl bg-rose-50 p-4 dark:bg-rose-900/30">
              <FiXCircle className="mx-auto h-6 w-6 text-rose-600" />
              <p className="text-2xl font-bold text-rose-700 dark:text-rose-300">{data.wrong}</p>
              <p className="text-xs text-slate-500">Wrong</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/quiz" className="btn-primary">Take Another Quiz</Link>
            <Link to="/dashboard" className="btn-secondary">Back to Dashboard</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
