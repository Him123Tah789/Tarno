import { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import {
  STORAGE_KEYS,
  loadFromStorage,
  saveToStorage,
  getTodayKey,
  generateId,
} from '../utils/storage';
import { defaultPilotMilestones } from '../data/aviationContent';

const DEFAULT_PROFILE = {
  name: 'Tarno',
  callsign: 'Future Captain',
  grade: 'Class 10',
  dreamAircraft: 'Boeing 787 Dreamliner',
  homeAirport: 'OSL',
};

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [profile, setProfile] = useState(() => {
    const saved = loadFromStorage(STORAGE_KEYS.PROFILE, {});
    const merged = { ...DEFAULT_PROFILE, ...saved };
    if (typeof merged.name === 'string' && merged.name.trim().toLowerCase() === 'tornno') {
      merged.name = 'Tarno';
    }
    return merged;
  });

  const [theme, setTheme] = useState(() => {
    const saved = loadFromStorage(STORAGE_KEYS.THEME, 'dark');
    return saved === 'light' ? 'light' : 'dark';
  });

  const [birthdaySeen, setBirthdaySeen] = useState(() =>
    Boolean(loadFromStorage(STORAGE_KEYS.BIRTHDAY_SEEN, false))
  );

  const [showBirthdayModal, setShowBirthdayModal] = useState(() => {
    return !loadFromStorage(STORAGE_KEYS.BIRTHDAY_SEEN, false);
  });

  const [routines, setRoutines] = useState(() => loadFromStorage(STORAGE_KEYS.ROUTINES, []));
  const [tasks, setTasks] = useState(() => loadFromStorage(STORAGE_KEYS.TASKS, []));
  const [notes, setNotes] = useState(() => loadFromStorage(STORAGE_KEYS.NOTES, []));
  const [subjects, setSubjects] = useState(() => loadFromStorage(STORAGE_KEYS.SUBJECTS, []));
  const [goals, setGoals] = useState(() => loadFromStorage(STORAGE_KEYS.GOALS, []));
  const [milestones, setMilestones] = useState(() => {
    const saved = loadFromStorage(STORAGE_KEYS.MILESTONES, null);
    return Array.isArray(saved) && saved.length > 0 ? saved : defaultPilotMilestones;
  });
  const [journal, setJournal] = useState(() => loadFromStorage(STORAGE_KEYS.JOURNAL, []));

  // Sync to localStorage
  useEffect(() => {
    saveToStorage(STORAGE_KEYS.PROFILE, profile);
  }, [profile]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.THEME, theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.BIRTHDAY_SEEN, birthdaySeen);
  }, [birthdaySeen]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.ROUTINES, routines);
  }, [routines]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.TASKS, tasks);
  }, [tasks]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.NOTES, notes);
  }, [notes]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.SUBJECTS, subjects);
  }, [subjects]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.GOALS, goals);
  }, [goals]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.MILESTONES, milestones);
  }, [milestones]);

  useEffect(() => {
    saveToStorage(STORAGE_KEYS.JOURNAL, journal);
  }, [journal]);

  // Birthday modal controls
  const dismissBirthdayModal = useCallback(() => {
    setBirthdaySeen(true);
    setShowBirthdayModal(false);
  }, []);

  const openBirthdayModal = useCallback(() => {
    setShowBirthdayModal(true);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const updateProfile = useCallback((patch) => {
    setProfile((prev) => ({ ...prev, ...patch }));
  }, []);

  // Routine CRUD
  const addRoutine = useCallback((data) => {
    const item = {
      id: generateId(),
      title: data.title.trim(),
      startTime: data.startTime,
      endTime: data.endTime,
      category: data.category || 'study',
      completedDates: [],
      createdAt: new Date().toISOString(),
    };
    setRoutines((prev) => [...prev, item]);
    return item;
  }, []);

  const updateRoutine = useCallback((id, patch) => {
    setRoutines((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }, []);

  const deleteRoutine = useCallback((id) => {
    setRoutines((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const toggleRoutineToday = useCallback((id) => {
    const today = getTodayKey();
    setRoutines((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const dates = Array.isArray(r.completedDates) ? r.completedDates : [];
        const hasToday = dates.includes(today);
        return {
          ...r,
          completedDates: hasToday ? dates.filter((d) => d !== today) : [...dates, today],
        };
      })
    );
  }, []);

  // Task CRUD
  const addTask = useCallback((data) => {
    const task = {
      id: generateId(),
      title: data.title.trim(),
      description: (data.description || '').trim(),
      priority: data.priority || 'medium',
      category: data.category || 'school',
      deadline: data.deadline || '',
      completed: false,
      completedAt: null,
      createdAt: new Date().toISOString(),
    };
    setTasks((prev) => [task, ...prev]);
    return task;
  }, []);

  const updateTask = useCallback((id, patch) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        const nextCompleted = !t.completed;
        return {
          ...t,
          completed: nextCompleted,
          completedAt: nextCompleted ? new Date().toISOString() : null,
        };
      })
    );
  }, []);

  // Notes CRUD
  const addNote = useCallback((data = {}) => {
    const now = new Date().toISOString();
    const note = {
      id: generateId(),
      title: data.title || '',
      content: data.content || '',
      category: data.category || 'school_notes',
      pinned: Boolean(data.pinned),
      createdAt: now,
      updatedAt: now,
    };
    setNotes((prev) => [note, ...prev]);
    return note;
  }, []);

  const updateNote = useCallback((id, patch) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, ...patch, updatedAt: new Date().toISOString() } : n
      )
    );
  }, []);

  const deleteNote = useCallback((id) => {
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  const togglePinNote = useCallback((id) => {
    setNotes((prev) =>
      prev.map((n) =>
        n.id === id ? { ...n, pinned: !n.pinned, updatedAt: new Date().toISOString() } : n
      )
    );
  }, []);

  // Study Tracker CRUD
  const addSubject = useCallback((name, color = '#3989D9') => {
    const subject = {
      id: generateId(),
      name: name.trim(),
      color,
      chapters: [],
      sessions: [],
      createdAt: new Date().toISOString(),
    };
    setSubjects((prev) => [...prev, subject]);
    return subject;
  }, []);

  const deleteSubject = useCallback((subjectId) => {
    setSubjects((prev) => prev.filter((s) => s.id !== subjectId));
  }, []);

  const addChapter = useCallback((subjectId, title) => {
    const chapter = {
      id: generateId(),
      title: title.trim(),
      completed: false,
      createdAt: new Date().toISOString(),
    };
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId ? { ...s, chapters: [...(s.chapters || []), chapter] } : s
      )
    );
    return chapter;
  }, []);

  const toggleChapter = useCallback((subjectId, chapterId) => {
    setSubjects((prev) =>
      prev.map((s) => {
        if (s.id !== subjectId) return s;
        return {
          ...s,
          chapters: (s.chapters || []).map((c) =>
            c.id === chapterId ? { ...c, completed: !c.completed } : c
          ),
        };
      })
    );
  }, []);

  const deleteChapter = useCallback((subjectId, chapterId) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? { ...s, chapters: (s.chapters || []).filter((c) => c.id !== chapterId) }
          : s
      )
    );
  }, []);

  const logStudySession = useCallback((subjectId, minutes, note = '') => {
    const session = {
      id: generateId(),
      minutes: Math.max(1, Math.min(600, Math.round(Number(minutes) || 0))),
      note: note.trim(),
      date: getTodayKey(),
      createdAt: new Date().toISOString(),
    };
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? { ...s, sessions: [session, ...(s.sessions || [])] }
          : s
      )
    );
    return session;
  }, []);

  const deleteStudySession = useCallback((subjectId, sessionId) => {
    setSubjects((prev) =>
      prev.map((s) =>
        s.id === subjectId
          ? { ...s, sessions: (s.sessions || []).filter((sess) => sess.id !== sessionId) }
          : s
      )
    );
  }, []);

  // Goals CRUD
  const addGoal = useCallback((data) => {
    const progress = Math.max(0, Math.min(100, Math.round(Number(data.progress) || 0)));
    const completed = progress >= 100;
    const goal = {
      id: generateId(),
      title: data.title.trim(),
      description: (data.description || '').trim(),
      deadline: data.deadline || '',
      progress,
      completed,
      completedAt: completed ? new Date().toISOString() : null,
      createdAt: new Date().toISOString(),
    };
    setGoals((prev) => [goal, ...prev]);
    return goal;
  }, []);

  const updateGoal = useCallback((id, patch) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== id) return g;
        const next = { ...g, ...patch };
        if (typeof patch.progress === 'number') {
          next.progress = Math.max(0, Math.min(100, Math.round(patch.progress)));
          if (next.progress === 100 && !g.completed) {
            next.completed = true;
            next.completedAt = new Date().toISOString();
          } else if (next.progress < 100 && g.completed && patch.completed === undefined) {
            next.completed = false;
            next.completedAt = null;
          }
        }
        return next;
      })
    );
  }, []);

  const toggleGoalComplete = useCallback((id) => {
    setGoals((prev) =>
      prev.map((g) => {
        if (g.id !== id) return g;
        const nextCompleted = !g.completed;
        return {
          ...g,
          completed: nextCompleted,
          progress: nextCompleted ? 100 : g.progress === 100 ? 75 : g.progress,
          completedAt: nextCompleted ? new Date().toISOString() : null,
        };
      })
    );
  }, []);

  const deleteGoal = useCallback((id) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  }, []);

  // Pilot Milestones CRUD
  const toggleMilestone = useCallback((id) => {
    setMilestones((prev) =>
      prev.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m))
    );
  }, []);

  const addMilestone = useCallback((title) => {
    const item = {
      id: generateId(),
      customTitle: title.trim(),
      customDesc: '',
      completed: false,
      isCustom: true,
    };
    setMilestones((prev) => [...prev, item]);
    return item;
  }, []);

  const deleteMilestone = useCallback((id) => {
    setMilestones((prev) => prev.filter((m) => m.id !== id));
  }, []);

  // Aviation Journal CRUD
  const addJournalEntry = useCallback((data) => {
    const entry = {
      id: generateId(),
      title: data.title.trim(),
      content: data.content.trim(),
      type: data.type || 'learned_today',
      date: getTodayKey(),
      createdAt: new Date().toISOString(),
    };
    setJournal((prev) => [entry, ...prev]);
    return entry;
  }, []);

  const updateJournalEntry = useCallback((id, patch) => {
    setJournal((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)));
  }, []);

  const deleteJournalEntry = useCallback((id) => {
    setJournal((prev) => prev.filter((e) => e.id !== id));
  }, []);

  // Computed real-time statistics
  const stats = useMemo(() => {
    const today = getTodayKey();

    const sortedRoutines = [...routines].sort((a, b) =>
      (a.startTime || '').localeCompare(b.startTime || '')
    );
    const todayRoutinesCompleted = sortedRoutines.filter(
      (r) => Array.isArray(r.completedDates) && r.completedDates.includes(today)
    ).length;

    const pendingTasks = tasks.filter((t) => !t.completed);
    const completedTasks = tasks.filter((t) => t.completed);
    const overdueTasks = pendingTasks.filter((t) => t.deadline && t.deadline < today);
    const dueTodayTasks = pendingTasks.filter((t) => t.deadline && t.deadline === today);

    const totalDailyItems = sortedRoutines.length + tasks.length;
    const completedDailyItems = todayRoutinesCompleted + completedTasks.length;
    const dailyProgress =
      totalDailyItems > 0 ? Math.round((completedDailyItems / totalDailyItems) * 100) : 0;

    let totalMinutes = 0;
    let totalChapters = 0;
    let completedChapters = 0;
    subjects.forEach((s) => {
      (s.sessions || []).forEach((sess) => {
        totalMinutes += Number(sess.minutes) || 0;
      });
      (s.chapters || []).forEach((ch) => {
        totalChapters += 1;
        if (ch.completed) completedChapters += 1;
      });
    });

    const totalStudyHours = Number((totalMinutes / 60).toFixed(1));
    const chapterProgress =
      totalChapters > 0 ? Math.round((completedChapters / totalChapters) * 100) : 0;

    const activeGoals = goals.filter((g) => !g.completed);
    const completedGoals = goals.filter((g) => g.completed);

    const unlockedBadges = {
      first_flight: completedTasks.length >= 1,
      daily_aviator: todayRoutinesCompleted >= 3,
      study_commander: totalMinutes >= 300,
      knowledge_explorer: completedChapters >= 5,
      future_captain: completedGoals.length >= 1,
    };

    return {
      today,
      sortedRoutines,
      todayRoutinesCompleted,
      totalRoutines: sortedRoutines.length,
      pendingTasks,
      completedTasks,
      overdueTasks,
      dueTodayTasks,
      totalDailyItems,
      completedDailyItems,
      dailyProgress,
      totalMinutes,
      totalStudyHours,
      totalChapters,
      completedChapters,
      chapterProgress,
      activeGoals,
      completedGoals,
      unlockedBadges,
    };
  }, [routines, tasks, subjects, goals]);

  const value = {
    profile,
    updateProfile,
    theme,
    setTheme,
    toggleTheme,
    birthdaySeen,
    showBirthdayModal,
    dismissBirthdayModal,
    openBirthdayModal,
    routines,
    addRoutine,
    updateRoutine,
    deleteRoutine,
    toggleRoutineToday,
    tasks,
    addTask,
    updateTask,
    deleteTask,
    toggleTask,
    notes,
    addNote,
    updateNote,
    deleteNote,
    togglePinNote,
    subjects,
    addSubject,
    deleteSubject,
    addChapter,
    toggleChapter,
    deleteChapter,
    logStudySession,
    deleteStudySession,
    goals,
    addGoal,
    updateGoal,
    toggleGoalComplete,
    deleteGoal,
    milestones,
    toggleMilestone,
    addMilestone,
    deleteMilestone,
    journal,
    addJournalEntry,
    updateJournalEntry,
    deleteJournalEntry,
    stats,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
