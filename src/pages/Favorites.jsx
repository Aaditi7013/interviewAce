import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '../context/AuthContext';
import SearchBar from '../components/SearchBar';
import QuestionCard from '../components/QuestionCard';

const filterCategories = ['All', 'React', 'Java', 'JavaScript', 'DBMS', 'HTML/CSS', 'Aptitude'];

export default function Favorites() {
  const { getFavorites, toggleFavorite } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  useEffect(() => {
    setFavorites(getFavorites());
  }, [getFavorites]);

  const filtered = useMemo(() => {
    return favorites.filter((q) => {
      const matchSearch =
        !search || q.question.toLowerCase().includes(search.toLowerCase());
      const matchCategory = category === 'All' || q.category === category;
      return matchSearch && matchCategory;
    });
  }, [favorites, search, category]);

  const handleToggle = (question) => {
    const updated = toggleFavorite(question);
    setFavorites(updated);
  };

  return (
    <div className="page-container animate-fade-in">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
        My <span className="gradient-text">Favorites</span>
      </h1>
      <p className="mt-2 text-slate-600 dark:text-slate-400">{favorites.length} bookmarked questions</p>

      <SearchBar value={search} onChange={setSearch} placeholder="Search favorites..." className="my-6" />

      <div className="mb-6 flex flex-wrap gap-2">
        {filterCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
              category === cat
                ? 'bg-indigo-600 text-white'
                : 'bg-white text-slate-600 dark:bg-slate-800 dark:text-slate-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="glass-card p-12 text-center">
          <p className="text-slate-500">No favorites yet. Bookmark questions while practicing!</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((q) => (
            <QuestionCard
              key={q.id}
              question={q}
              isFavorite
              onToggleFavorite={handleToggle}
            />
          ))}
        </div>
      )}
    </div>
  );
}
