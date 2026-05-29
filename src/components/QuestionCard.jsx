import { useState } from 'react';
import { FiChevronDown, FiChevronUp, FiBookmark } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const difficultyColors = {
  Easy: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-300',
  Medium: 'bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300',
  Hard: 'bg-rose-100 text-rose-700 dark:bg-rose-900/40 dark:text-rose-300',
};

/** Accordion question card with bookmark */
export default function QuestionCard({ question, isFavorite, onToggleFavorite }) {
  const [expanded, setExpanded] = useState(false);
  const { markQuestionPracticed } = useAuth();

  const handleExpand = () => {
    const next = !expanded;
    setExpanded(next);
    if (next) markQuestionPracticed(question.id);
  };

  return (
    <div className="glass-card overflow-hidden transition-all duration-300 hover:shadow-lg">
      <div className="p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="flex flex-1 flex-wrap gap-2">
            <span
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold ${difficultyColors[question.difficulty]}`}
            >
              {question.difficulty}
            </span>
            <span className="rounded-lg bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-300">
              {question.category}
            </span>
          </div>
          <button
            type="button"
            onClick={() => onToggleFavorite(question)}
            aria-label={isFavorite ? 'Remove bookmark' : 'Bookmark question'}
            className={`rounded-lg p-2 transition-all hover:scale-110 ${
              isFavorite
                ? 'text-amber-500'
                : 'text-slate-400 hover:text-amber-500'
            }`}
          >
            <FiBookmark className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        <h3 className="mt-3 text-lg font-semibold text-slate-900 dark:text-white">
          {question.question}
        </h3>

        <button
          type="button"
          onClick={handleExpand}
          className="mt-4 flex items-center gap-2 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
        >
          {expanded ? (
            <>
              <FiChevronUp className="h-4 w-4" /> Hide Answer
            </>
          ) : (
            <>
              <FiChevronDown className="h-4 w-4" /> Show Answer
            </>
          )}
        </button>

        {expanded && (
          <div className="animate-fade-in mt-4 rounded-xl border border-indigo-100 bg-indigo-50/50 p-4 dark:border-indigo-900/50 dark:bg-indigo-950/30">
            <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {question.answer}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
