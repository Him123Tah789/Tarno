export const STORAGE_KEYS = {
  PROFILE: 'skybound_profile',
  LANGUAGE: 'skybound_language',
  THEME: 'skybound_theme',
  BIRTHDAY_SEEN: 'skybound_birthday_seen',
  ROUTINES: 'skybound_routines',
  TASKS: 'skybound_tasks',
  NOTES: 'skybound_notes',
  SUBJECTS: 'skybound_subjects',
  GOALS: 'skybound_goals',
  MILESTONES: 'skybound_milestones',
  JOURNAL: 'skybound_journal',
  PUZZLE_STATS: 'skybound_puzzle_stats',
};

export function loadFromStorage(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function saveToStorage(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function removeFromStorage(key) {
  try {
    window.localStorage.removeItem(key);
  } catch {
    // ignore storage errors
  }
}

export function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function generateId() {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 9)}`;
}

export function exportAllData() {
  const data = {
    app: 'SKYBOUND',
    version: 1,
    exportedAt: new Date().toISOString(),
    payload: {},
  };
  Object.values(STORAGE_KEYS).forEach((key) => {
    const raw = window.localStorage.getItem(key);
    if (raw !== null) {
      try {
        data.payload[key] = JSON.parse(raw);
      } catch {
        data.payload[key] = raw;
      }
    }
  });
  return JSON.stringify(data, null, 2);
}

export function importAllData(jsonString) {
  const parsed = JSON.parse(jsonString);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Invalid backup file.');
  }
  const source = parsed.payload && typeof parsed.payload === 'object' ? parsed.payload : parsed;
  const validKeys = new Set(Object.values(STORAGE_KEYS));
  let count = 0;
  Object.entries(source).forEach(([key, value]) => {
    if (validKeys.has(key)) {
      saveToStorage(key, value);
      count += 1;
    }
  });
  if (count === 0) {
    throw new Error('No SKYBOUND data found in backup file.');
  }
  return count;
}

export function clearAllSkyboundData() {
  Object.values(STORAGE_KEYS).forEach((key) => removeFromStorage(key));
}
