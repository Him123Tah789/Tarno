import { useState } from 'react';
import {
  Plus,
  GraduationCap,
  CheckCircle2,
  Circle,
  Trash2,
  Clock,
  BookMarked,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { subjectPresets } from '../data/aviationContent';
import DashboardCard from '../components/DashboardCard';
import { ProgressBar } from '../components/ProgressBar';

const ACCENT_COLORS = ['#3989D9', '#173B65', '#0EA5E9', '#10B981', '#6366F1', '#EF4444', '#F59E0B'];

export default function StudyTracker() {
  const { language, t, formatDate } = useLanguage();
  const {
    subjects,
    stats,
    addSubject,
    deleteSubject,
    addChapter,
    toggleChapter,
    deleteChapter,
    logStudySession,
    deleteStudySession,
  } = useApp();

  const [subjectName, setSubjectName] = useState('');
  const [subjectColor, setSubjectColor] = useState('#3989D9');
  const [expandedId, setExpandedId] = useState(() => (subjects[0] ? subjects[0].id : null));

  const [chapterInputs, setChapterInputs] = useState({});
  const [sessionMinutes, setSessionMinutes] = useState({});
  const [sessionNotes, setSessionNotes] = useState({});
  const [sessionError, setSessionError] = useState({});

  const handleAddSubject = (e) => {
    e.preventDefault();
    if (!subjectName.trim()) return;
    const created = addSubject(subjectName, subjectColor);
    setSubjectName('');
    setExpandedId(created.id);
  };

  const handleQuickAdd = (preset) => {
    const label = preset.name[language] || preset.name.en;
    const exists = subjects.some((s) => s.name.toLowerCase() === label.toLowerCase());
    if (exists) return;
    const created = addSubject(label, preset.color);
    setExpandedId(created.id);
  };

  const handleAddChapter = (e, subjectId) => {
    e.preventDefault();
    const title = (chapterInputs[subjectId] || '').trim();
    if (!title) return;
    addChapter(subjectId, title);
    setChapterInputs((prev) => ({ ...prev, [subjectId]: '' }));
  };

  const handleLogSession = (e, subjectId) => {
    e.preventDefault();
    const mins = Number(sessionMinutes[subjectId]);
    if (!Number.isFinite(mins) || mins < 1 || mins > 600) {
      setSessionError((prev) => ({ ...prev, [subjectId]: t('study.validMinutesError') }));
      return;
    }
    logStudySession(subjectId, mins, sessionNotes[subjectId] || '');
    setSessionMinutes((prev) => ({ ...prev, [subjectId]: '' }));
    setSessionNotes((prev) => ({ ...prev, [subjectId]: '' }));
    setSessionError((prev) => ({ ...prev, [subjectId]: '' }));
  };

  const handleDeleteSubject = (id) => {
    if (!window.confirm(t('study.deleteSubjectConfirm'))) return;
    deleteSubject(id);
    if (expandedId === id) setExpandedId(null);
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-[#101D32] dark:text-white">
          {t('study.title')}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t('study.subtitle')}
        </p>
      </div>

      {/* Top Analytics */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-4 shadow-card dark:border-[#1E3354] dark:bg-[#101D32]">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('study.statsHours')}
          </div>
          <div className="font-display mt-1 text-2xl font-bold text-[#101D32] dark:text-white">
            {stats.totalStudyHours} {t('common.hours')}
          </div>
        </div>
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-4 shadow-card dark:border-[#1E3354] dark:bg-[#101D32]">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('study.statsChapters')}
          </div>
          <div className="font-display mt-1 text-2xl font-bold text-[#3989D9]">
            {stats.completedChapters} / {stats.totalChapters}
          </div>
        </div>
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-4 shadow-card dark:border-[#1E3354] dark:bg-[#101D32]">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('study.statsOverall')}
          </div>
          <div className="font-display mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {stats.chapterProgress}%
          </div>
        </div>
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-4 shadow-card dark:border-[#1E3354] dark:bg-[#101D32]">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('study.statsSubjects')}
          </div>
          <div className="font-display mt-1 text-2xl font-bold text-[#101D32] dark:text-white">
            {subjects.length}
          </div>
        </div>
      </div>

      {/* Add Subject Card */}
      <DashboardCard>
        <form onSubmit={handleAddSubject} className="flex flex-col gap-3 md:flex-row md:items-center">
          <input
            type="text"
            value={subjectName}
            onChange={(e) => setSubjectName(e.target.value)}
            placeholder={t('study.subjectNamePlaceholder')}
            className="flex-1 rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
          />
          <div className="flex items-center gap-1.5" aria-label={t('study.colorLabel')}>
            {ACCENT_COLORS.map((color) => (
              <button
                key={color}
                type="button"
                onClick={() => setSubjectColor(color)}
                className={`h-7 w-7 rounded-full transition ${
                  subjectColor === color ? 'ring-2 ring-[#101D32] ring-offset-2 dark:ring-white' : ''
                }`}
                style={{ backgroundColor: color }}
                aria-label={color}
              />
            ))}
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3989D9] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2E78C4]"
          >
            <Plus className="h-4 w-4" />
            <span>{t('study.addSubjectBtn')}</span>
          </button>
        </form>

        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('study.quickAddLabel')}
          </span>
          {subjectPresets.map((preset) => {
            const label = preset.name[language] || preset.name.en;
            const exists = subjects.some((s) => s.name.toLowerCase() === label.toLowerCase());
            return (
              <button
                key={preset.name.en}
                type="button"
                disabled={exists}
                onClick={() => handleQuickAdd(preset)}
                className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                  exists
                    ? 'cursor-default border-emerald-200 bg-emerald-50 text-emerald-700 opacity-75 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300'
                    : 'border-[#DCE8F5] bg-[#F7FAFE] text-[#173B65] hover:border-[#3989D9] hover:bg-[#E9F3FC] dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-[#C5DCF3]'
                }`}
              >
                {exists ? `✓ ${label}` : `+ ${label}`}
              </button>
            );
          })}
        </div>
      </DashboardCard>

      {/* Subject List */}
      {subjects.length === 0 ? (
        <DashboardCard className="py-12 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F3FC] text-[#3989D9] dark:bg-[#173B65]/50">
            <GraduationCap className="h-7 w-7" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[#101D32] dark:text-white">
            {t('study.emptyTitle')}
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
            {t('study.emptySubtitle')}
          </p>
        </DashboardCard>
      ) : (
        <div className="space-y-4">
          {subjects.map((sub) => {
            const chapters = sub.chapters || [];
            const sessions = sub.sessions || [];
            const doneCount = chapters.filter((c) => c.completed).length;
            const pct = chapters.length > 0 ? Math.round((doneCount / chapters.length) * 100) : 0;
            const totalMins = sessions.reduce((acc, s) => acc + (Number(s.minutes) || 0), 0);
            const hrs = (totalMins / 60).toFixed(1);
            const isExpanded = expandedId === sub.id;

            return (
              <div
                key={sub.id}
                className="overflow-hidden rounded-2xl border border-[#DCE8F5] bg-white shadow-card dark:border-[#1E3354] dark:bg-[#101D32]"
              >
                {/* Subject Header */}
                <button
                  type="button"
                  onClick={() => setExpandedId(isExpanded ? null : sub.id)}
                  className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-[#F7FAFE] dark:hover:bg-[#15253E]"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3.5">
                    <span
                      className="h-11 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: sub.color || '#3989D9' }}
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display truncate text-lg font-semibold text-[#101D32] dark:text-white">
                          {sub.name}
                        </h3>
                        <span className="rounded-full bg-[#E9F3FC] px-2.5 py-0.5 text-[11px] font-semibold text-[#173B65] dark:bg-[#173B65] dark:text-[#9AC7F2]">
                          {t('study.chaptersProgress', { done: doneCount, total: chapters.length })}
                        </span>
                        <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                          {t('study.hoursLogged', { hours: hrs })}
                        </span>
                      </div>
                      <div className="mt-2 max-w-md">
                        <ProgressBar value={pct} color={sub.color || '#3989D9'} size="sm" />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0">
                    <span className="font-display text-lg font-bold" style={{ color: sub.color || '#3989D9' }}>
                      {pct}%
                    </span>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-slate-400" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-slate-400" />
                    )}
                  </div>
                </button>

                {/* Expanded Panel */}
                {isExpanded && (
                  <div className="grid grid-cols-1 gap-6 border-t border-[#EEF4FB] bg-[#F7FAFE]/60 p-5 dark:border-[#1E3354] dark:bg-[#0B1424]/40 lg:grid-cols-12">
                    {/* Chapters */}
                    <div className="space-y-3 lg:col-span-7">
                      <div className="flex items-center gap-2 text-sm font-semibold text-[#101D32] dark:text-white">
                        <BookMarked className="h-4 w-4 text-[#3989D9]" />
                        <span>{t('study.chaptersTitle')}</span>
                      </div>

                      <form onSubmit={(e) => handleAddChapter(e, sub.id)} className="flex gap-2">
                        <input
                          type="text"
                          value={chapterInputs[sub.id] || ''}
                          onChange={(e) =>
                            setChapterInputs((prev) => ({ ...prev, [sub.id]: e.target.value }))
                          }
                          placeholder={t('study.addChapterPlaceholder')}
                          className="flex-1 rounded-xl border border-[#DCE8F5] bg-white px-3 py-2 text-xs text-[#101D32] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#101D32] dark:text-white"
                        />
                        <button
                          type="submit"
                          className="rounded-xl bg-[#101D32] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#173B65] dark:bg-[#3989D9]"
                        >
                          {t('study.addChapterBtn')}
                        </button>
                      </form>

                      {chapters.length === 0 ? (
                        <p className="py-3 text-xs text-slate-500 dark:text-slate-400">
                          {t('study.noChapters')}
                        </p>
                      ) : (
                        <ul className="space-y-2">
                          {chapters.map((ch) => (
                            <li
                              key={ch.id}
                              className="flex items-center justify-between gap-2 rounded-xl border border-[#DCE8F5] bg-white px-3 py-2.5 dark:border-[#1E3354] dark:bg-[#101D32]"
                            >
                              <button
                                type="button"
                                onClick={() => toggleChapter(sub.id, ch.id)}
                                className="flex min-w-0 flex-1 items-center gap-2.5 text-left"
                              >
                                {ch.completed ? (
                                  <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                                ) : (
                                  <Circle className="h-4 w-4 shrink-0 text-slate-300 dark:text-slate-600" />
                                )}
                                <span
                                  className={`truncate text-sm ${
                                    ch.completed
                                      ? 'text-slate-500 line-through dark:text-slate-400'
                                      : 'text-[#101D32] dark:text-[#E9F3FC]'
                                  }`}
                                >
                                  {ch.title}
                                </span>
                              </button>
                              <button
                                type="button"
                                onClick={() => deleteChapter(sub.id, ch.id)}
                                className="rounded p-1 text-slate-400 hover:text-rose-500"
                                aria-label={t('common.delete')}
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>

                    {/* Study Session Logger */}
                    <div className="space-y-3 lg:col-span-5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm font-semibold text-[#101D32] dark:text-white">
                          <Clock className="h-4 w-4 text-[#3989D9]" />
                          <span>{t('study.logSessionTitle')}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleDeleteSubject(sub.id)}
                          className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/15"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          <span>{t('common.delete')}</span>
                        </button>
                      </div>

                      <div className="rounded-xl border border-[#DCE8F5] bg-white p-3.5 dark:border-[#1E3354] dark:bg-[#101D32]">
                        <div className="mb-2.5 flex flex-wrap gap-1.5">
                          {[15, 30, 45, 60].map((m) => (
                            <button
                              key={m}
                              type="button"
                              onClick={() =>
                                setSessionMinutes((prev) => ({ ...prev, [sub.id]: String(m) }))
                              }
                              className="rounded-lg bg-[#E9F3FC] px-2.5 py-1 text-xs font-semibold text-[#173B65] hover:bg-[#3989D9] hover:text-white dark:bg-[#173B65] dark:text-[#C5DCF3]"
                            >
                              {m} {t('common.minutes')}
                            </button>
                          ))}
                        </div>

                        <form onSubmit={(e) => handleLogSession(e, sub.id)} className="space-y-2">
                          <input
                            type="number"
                            min="1"
                            max="600"
                            value={sessionMinutes[sub.id] || ''}
                            onChange={(e) =>
                              setSessionMinutes((prev) => ({ ...prev, [sub.id]: e.target.value }))
                            }
                            placeholder={t('study.durationLabel')}
                            className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3 py-2 text-xs text-[#101D32] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                          />
                          <input
                            type="text"
                            value={sessionNotes[sub.id] || ''}
                            onChange={(e) =>
                              setSessionNotes((prev) => ({ ...prev, [sub.id]: e.target.value }))
                            }
                            placeholder={t('study.sessionNotePlaceholder')}
                            className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3 py-2 text-xs text-[#101D32] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                          />
                          {sessionError[sub.id] && (
                            <p className="text-xs text-rose-500">{sessionError[sub.id]}</p>
                          )}
                          <button
                            type="submit"
                            className="w-full rounded-xl bg-[#3989D9] py-2 text-xs font-semibold text-white hover:bg-[#2E78C4]"
                          >
                            {t('study.logBtn')}
                          </button>
                        </form>
                      </div>

                      <div>
                        <h4 className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                          {t('study.recentSessions')}
                        </h4>
                        {sessions.length === 0 ? (
                          <p className="text-xs text-slate-400">{t('study.noSessions')}</p>
                        ) : (
                          <ul className="space-y-1.5 max-h-40 overflow-y-auto">
                            {sessions.slice(0, 8).map((sess) => (
                              <li
                                key={sess.id}
                                className="flex items-center justify-between gap-2 rounded-lg bg-white px-3 py-2 text-xs dark:bg-[#101D32]"
                              >
                                <div className="min-w-0 flex-1">
                                  <span className="font-semibold text-[#173B65] dark:text-[#7AB8F5]">
                                    {sess.minutes} {t('common.minutes')}
                                  </span>
                                  {sess.note && (
                                    <span className="ml-2 text-slate-600 dark:text-slate-300">
                                      • {sess.note}
                                    </span>
                                  )}
                                  <div className="text-[10px] text-slate-400">
                                    {formatDate(sess.date, { day: 'numeric', month: 'short' })}
                                  </div>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => deleteStudySession(sub.id, sess.id)}
                                  className="text-slate-400 hover:text-rose-500"
                                  aria-label={t('common.delete')}
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
