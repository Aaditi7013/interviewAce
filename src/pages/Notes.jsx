import { useState, useEffect } from 'react';
import { FiPlus, FiTrash2, FiEdit2, FiSave } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import SearchBar from '../components/SearchBar';

const noteColors = [
  'bg-amber-100 border-amber-200 dark:bg-amber-900/30 dark:border-amber-800',
  'bg-pink-100 border-pink-200 dark:bg-pink-900/30 dark:border-pink-800',
  'bg-cyan-100 border-cyan-200 dark:bg-cyan-900/30 dark:border-cyan-800',
  'bg-lime-100 border-lime-200 dark:bg-lime-900/30 dark:border-lime-800',
  'bg-violet-100 border-violet-200 dark:bg-violet-900/30 dark:border-violet-800',
];

export default function Notes() {
  const { getNotes, saveNotes } = useAuth();
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState('');

  useEffect(() => {
    setNotes(getNotes());
  }, [getNotes]);

  const persist = (updated) => {
    setNotes(updated);
    saveNotes(updated);
  };

  const addNote = () => {
    const newNote = {
      id: `note_${Date.now()}`,
      title: 'New Note',
      content: '',
      colorIndex: Math.floor(Math.random() * noteColors.length),
      updatedAt: new Date().toISOString(),
    };
    persist([newNote, ...notes]);
    setEditingId(newNote.id);
    setEditContent('');
  };

  const deleteNote = (id) => {
    persist(notes.filter((n) => n.id !== id));
    if (editingId === id) setEditingId(null);
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setEditContent(note.content);
  };

  const saveEdit = (note) => {
    const updated = notes.map((n) =>
      n.id === note.id
        ? { ...n, content: editContent, updatedAt: new Date().toISOString() }
        : n
    );
    persist(updated);
    setEditingId(null);
  };

  const updateTitle = (id, title) => {
    persist(notes.map((n) => (n.id === id ? { ...n, title, updatedAt: new Date().toISOString() } : n)));
  };

  const filtered = notes.filter(
    (n) =>
      !search ||
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page-container animate-fade-in">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 dark:text-white">
            Study <span className="gradient-text">Notes</span>
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">Auto-saved to your account</p>
        </div>
        <button type="button" onClick={addNote} className="btn-primary">
          <FiPlus /> Add Note
        </button>
      </div>

      <SearchBar value={search} onChange={setSearch} placeholder="Search notes..." className="mb-6" />

      {filtered.length === 0 ? (
        <div className="glass-card p-12 text-center text-slate-500">
          {notes.length === 0 ? 'No notes yet. Click "Add Note" to create one.' : 'No notes match your search.'}
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((note) => (
            <div
              key={note.id}
              className={`rounded-2xl border-2 p-5 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${noteColors[note.colorIndex % noteColors.length]}`}
              style={{ transform: `rotate(${(note.id.charCodeAt(note.id.length - 1) % 5) - 2}deg)` }}
            >
              <input
                value={note.title}
                onChange={(e) => updateTitle(note.id, e.target.value)}
                className="w-full border-none bg-transparent text-lg font-bold text-slate-900 outline-none dark:text-white"
              />
              {editingId === note.id ? (
                <>
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="mt-3 min-h-[120px] w-full resize-none rounded-lg border border-slate-200/50 bg-white/50 p-3 text-sm dark:border-slate-600 dark:bg-slate-900/50 dark:text-slate-200"
                    placeholder="Write your notes..."
                    autoFocus
                  />
                  <button
                    type="button"
                    onClick={() => saveEdit(note)}
                    className="mt-2 flex items-center gap-1 text-sm font-medium text-indigo-600"
                  >
                    <FiSave /> Save
                  </button>
                </>
              ) : (
                <p className="mt-3 min-h-[80px] whitespace-pre-wrap text-sm text-slate-700 dark:text-slate-300">
                  {note.content || 'Click edit to add content...'}
                </p>
              )}
              <div className="mt-4 flex justify-end gap-2">
                {editingId !== note.id && (
                  <button type="button" onClick={() => startEdit(note)} className="rounded-lg p-2 text-slate-600 hover:bg-white/50">
                    <FiEdit2 className="h-4 w-4" />
                  </button>
                )}
                <button type="button" onClick={() => deleteNote(note.id)} className="rounded-lg p-2 text-rose-600 hover:bg-white/50">
                  <FiTrash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
