import { createContext, useContext, useState, useEffect, useCallback } from 'react';

const AuthContext = createContext(null);

const USERS_KEY = 'interviewace_users';
const CURRENT_USER_KEY = 'interviewace_current_user';
const REMEMBER_KEY = 'interviewace_remember';
const PROGRESS_KEY = 'interviewace_progress';
const FAVORITES_KEY = 'interviewace_favorites';
const NOTES_KEY = 'interviewace_notes';
const QUIZ_SCORES_KEY = 'interviewace_quiz_scores';

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem(CURRENT_USER_KEY);
    if (saved) {
      try {
        setUser(JSON.parse(saved));
      } catch {
        localStorage.removeItem(CURRENT_USER_KEY);
      }
    }
    setLoading(false);
  }, []);

  const getUsers = () => {
    try {
      return JSON.parse(localStorage.getItem(USERS_KEY) || '[]');
    } catch {
      return [];
    }
  };

  const saveUsers = (users) => {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  };

  const register = useCallback(({ name, email, password }) => {
    const users = getUsers();
    const exists = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) return { success: false, message: 'Email already registered' };

    const newUser = {
      id: `user_${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      createdAt: new Date().toISOString(),
    };
    users.push(newUser);
    saveUsers(users);
    return { success: true, message: 'Registration successful! Please login.' };
  }, []);

  const login = useCallback(({ email, password, remember }) => {
    const users = getUsers();
    const found = users.find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password
    );
    if (!found) return { success: false, message: 'Invalid email or password' };

    const { password: _, ...safeUser } = found;
    setUser(safeUser);
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(safeUser));
    if (remember) {
      localStorage.setItem(REMEMBER_KEY, email.trim().toLowerCase());
    } else {
      localStorage.removeItem(REMEMBER_KEY);
    }
    return { success: true };
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem(CURRENT_USER_KEY);
  }, []);

  const getProgress = useCallback(() => {
    if (!user) return { practiced: 0, quizScores: [], favorites: [], notes: [] };
    try {
      const all = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
      return all[user.id] || { practiced: 0, viewedQuestions: [] };
    } catch {
      return { practiced: 0, viewedQuestions: [] };
    }
  }, [user]);

  const updateProgress = useCallback(
    (updates) => {
      if (!user) return;
      const all = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
      const current = all[user.id] || { practiced: 0, viewedQuestions: [] };
      all[user.id] = { ...current, ...updates };
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
    },
    [user]
  );

  const markQuestionPracticed = useCallback(
    (questionId) => {
      if (!user) return;
      const all = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
      const current = all[user.id] || { practiced: 0, viewedQuestions: [] };
      const viewed = current.viewedQuestions || [];
      if (!viewed.includes(questionId)) {
        viewed.push(questionId);
        all[user.id] = { practiced: viewed.length, viewedQuestions: viewed };
        localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
      }
    },
    [user]
  );

  const getFavorites = useCallback(() => {
    if (!user) return [];
    try {
      const all = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '{}');
      return all[user.id] || [];
    } catch {
      return [];
    }
  }, [user]);

  const toggleFavorite = useCallback(
    (question) => {
      if (!user) return [];
      const all = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '{}');
      const favs = all[user.id] || [];
      const idx = favs.findIndex((f) => f.id === question.id);
      let updated;
      if (idx >= 0) {
        updated = favs.filter((f) => f.id !== question.id);
      } else {
        updated = [...favs, question];
      }
      all[user.id] = updated;
      localStorage.setItem(FAVORITES_KEY, JSON.stringify(all));
      return updated;
    },
    [user]
  );

  const getNotes = useCallback(() => {
    if (!user) return [];
    try {
      const all = JSON.parse(localStorage.getItem(NOTES_KEY) || '{}');
      return all[user.id] || [];
    } catch {
      return [];
    }
  }, [user]);

  const saveNotes = useCallback(
    (notes) => {
      if (!user) return;
      const all = JSON.parse(localStorage.getItem(NOTES_KEY) || '{}');
      all[user.id] = notes;
      localStorage.setItem(NOTES_KEY, JSON.stringify(all));
    },
    [user]
  );

  const getQuizScores = useCallback(() => {
    if (!user) return [];
    try {
      const all = JSON.parse(localStorage.getItem(QUIZ_SCORES_KEY) || '{}');
      return all[user.id] || [];
    } catch {
      return [];
    }
  }, [user]);

  const saveQuizScore = useCallback(
    (scoreData) => {
      if (!user) return;
      const all = JSON.parse(localStorage.getItem(QUIZ_SCORES_KEY) || '{}');
      const scores = all[user.id] || [];
      scores.unshift({ ...scoreData, date: new Date().toISOString() });
      all[user.id] = scores.slice(0, 50);
      localStorage.setItem(QUIZ_SCORES_KEY, JSON.stringify(all));
    },
    [user]
  );

  const resetAppData = useCallback(() => {
    if (!user) return;
    const keys = [PROGRESS_KEY, FAVORITES_KEY, NOTES_KEY, QUIZ_SCORES_KEY];
    keys.forEach((key) => {
      const all = JSON.parse(localStorage.getItem(key) || '{}');
      delete all[user.id];
      localStorage.setItem(key, JSON.stringify(all));
    });
  }, [user]);

  const value = {
    user,
    loading,
    register,
    login,
    logout,
    getProgress,
    updateProgress,
    markQuestionPracticed,
    getFavorites,
    toggleFavorite,
    getNotes,
    saveNotes,
    getQuizScores,
    saveQuizScore,
    resetAppData,
    getRememberedEmail: () => localStorage.getItem(REMEMBER_KEY) || '',
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}

export default AuthContext;
