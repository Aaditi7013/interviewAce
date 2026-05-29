import { useState, useMemo, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { allQuestions, categories, difficulties } from '../data/index.js';
import SearchBar from '../components/SearchBar';
import QuestionCard from '../components/QuestionCard';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const ITEMS_PER_PAGE = 10;

export default function Questions() {
  const { user, getFavorites, toggleFavorite } = useAuth();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [page, setPage] = useState(1);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (user) setFavorites(getFavorites());
  }, [user, getFavorites]);

  const filtered = useMemo(() => {
    return allQuestions.filter((q) => {
      const matchSearch =
        !search ||
        q.question.toLowerCase().includes(search.toLowerCase()) ||
        q.answer.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'All' || q.category === category;
      const matchDifficulty = difficulty === 'All' || q.difficulty === difficulty;
      return matchSearch && matchCategory && matchDifficulty;
    });
  }, [search, category, difficulty]);

  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE) || 1;
  const paginated = filtered.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE);

  useEffect(() => setPage(1), [search, category, difficulty]);

  const handleToggleFavorite = (question) => {
    if (!user) return;
    const updated = toggleFavorite(question);
    setFavorites(updated);
  };

  const content = (
    <>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
          Interview <span className="gradient-text">Questions</span>
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-400">
          {allQuestions.length} questions across {categories.length - 1} categories
        </p>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Search questions or answers..." className="mb-6" />

      <div className="mb-6 flex flex-wrap gap-4">
        <div className="flex flex-wrap gap-2">
          <span className="self-center text-sm font-medium text-slate-600 dark:text-slate-400">Category:</span>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
                category === cat
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'bg-white text-slate-600 hover:bg-indigo-50 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <span className="self-center text-sm font-medium text-slate-600 dark:text-slate-400">Difficulty:</span>
        {difficulties.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDifficulty(d)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
              difficulty === d
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-white text-slate-600 hover:bg-purple-50 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <p className="mb-4 text-sm text-slate-500">
        Showing {paginated.length} of {filtered.length} questions
        {!user && ' — Login to bookmark favorites'}
      </p>

      <div className="space-y-4">
        {paginated.map((q) => (
          <QuestionCard
            key={q.id}
            question={q}
            isFavorite={favorites.some((f) => f.id === q.id)}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="glass-card p-12 text-center text-slate-500">No questions match your filters.</div>
      )}

      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button
            type="button"
            disabled={page === 1}
            onClick={() => setPage((p) => p - 1)}
            className="rounded-lg border px-4 py-2 text-sm disabled:opacity-40 dark:border-slate-600"
          >
            Previous
          </button>
          <span className="px-4 text-sm text-slate-600 dark:text-slate-400">
            Page {page} of {totalPages}
          </span>
          <button
            type="button"
            disabled={page === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="rounded-lg border px-4 py-2 text-sm disabled:opacity-40 dark:border-slate-600"
          >
            Next
          </button>
        </div>
      )}
    </>
  );

  if (user) {
    return (
      <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
        <Navbar variant="dashboard" />
        <Sidebar collapsed={false} onToggle={() => {}} />
        <div className="lg:pl-64">
          <div className="page-container animate-fade-in pb-20 lg:pb-6">{content}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
      <Navbar />
      <div className="page-container py-8">{content}</div>
    </div>
  );
}
