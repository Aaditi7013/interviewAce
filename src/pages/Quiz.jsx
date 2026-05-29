import { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiClock, FiChevronLeft, FiChevronRight } from 'react-icons/fi';
import quizQuestions from '../data/quizQuestions.js';
import QuizCard from '../components/QuizCard';

const QUIZ_DURATION = 600; // 10 minutes in seconds
const QUESTIONS_PER_QUIZ = 10;

function shuffle(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function Quiz() {
  const navigate = useNavigate();
  const [phase, setPhase] = useState('setup'); // setup | active
  const [category, setCategory] = useState('React');
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(QUIZ_DURATION);

  const finishQuiz = useCallback(() => {
    let correct = 0;
    questions.forEach((q, i) => {
      if (answers[i] === q.correctIndex) correct++;
    });
    const wrong = questions.length - correct;
    const percentage = Math.round((correct / questions.length) * 100);
    navigate('/quiz/results', {
      state: { correct, wrong, total: questions.length, percentage, category, answers, questions },
    });
  }, [questions, answers, category, navigate]);

  useEffect(() => {
    if (phase !== 'active') return;
    if (timeLeft <= 0) {
      finishQuiz();
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [phase, timeLeft, finishQuiz]);

  const startQuiz = () => {
    let pool = quizQuestions;
    if (category === 'React') pool = quizQuestions.filter((q) => q.category === 'React');
    else if (category === 'Java') pool = quizQuestions.filter((q) => q.category === 'Java');
    const selected = shuffle(pool).slice(0, QUESTIONS_PER_QUIZ);
    setQuestions(selected);
    setAnswers({});
    setCurrentIndex(0);
    setTimeLeft(QUIZ_DURATION);
    setPhase('active');
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const current = questions[currentIndex];
  const progress = questions.length ? ((currentIndex + 1) / questions.length) * 100 : 0;

  if (phase === 'setup') {
    return (
      <div className="page-container animate-fade-in">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Mock <span className="gradient-text">Quiz</span>
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          10 random MCQs • 10 minute timer • Instant results
        </p>

        <div className="glass-card mt-8 max-w-lg p-8">
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Select Category</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {['React', 'Java', 'Mixed'].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`rounded-xl px-5 py-2.5 font-medium transition-all ${
                  category === cat
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'border border-slate-200 bg-white text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <button type="button" onClick={startQuiz} className="btn-primary mt-8 w-full">
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="rounded-lg bg-indigo-100 px-3 py-1 text-sm font-medium text-indigo-700 dark:bg-indigo-900/50 dark:text-indigo-300">
            {category}
          </span>
          <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
            Question {currentIndex + 1} of {questions.length}
          </h2>
        </div>
        <div className={`flex items-center gap-2 rounded-xl px-4 py-2 font-mono text-lg font-bold ${timeLeft < 60 ? 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300' : 'bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-white'}`}>
          <FiClock /> {formatTime(timeLeft)}
        </div>
      </div>

      <div className="mb-6 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div className="h-full rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 transition-all duration-300" style={{ width: `${progress}%` }} />
      </div>

      {current && (
        <>
          <p className="mb-6 text-lg font-medium text-slate-800 dark:text-slate-200">{current.question}</p>
          <div className="space-y-3">
            {current.options.map((opt, i) => (
              <QuizCard
                key={i}
                option={opt}
                index={i}
                selected={answers[currentIndex] === i}
                onSelect={(idx) => setAnswers((prev) => ({ ...prev, [currentIndex]: idx }))}
              />
            ))}
          </div>
        </>
      )}

      <div className="mt-8 flex justify-between">
        <button
          type="button"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex((i) => i - 1)}
          className="flex items-center gap-2 rounded-xl border px-4 py-2 disabled:opacity-40 dark:border-slate-600"
        >
          <FiChevronLeft /> Previous
        </button>
        {currentIndex < questions.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentIndex((i) => i + 1)}
            className="btn-primary"
          >
            Next <FiChevronRight />
          </button>
        ) : (
          <button type="button" onClick={finishQuiz} className="btn-primary">
            Submit Quiz
          </button>
        )}
      </div>
    </div>
  );
}
