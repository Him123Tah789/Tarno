import { useState } from 'react';
import {
  Plus,
  Target,
  Award,
  CheckCircle2,
  RotateCcw,
  Pencil,
  Trash2,
  Calendar,
  Plane,
  Clock,
  GraduationCap,
  BookOpen,
  Trophy,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import DashboardCard from '../components/DashboardCard';
import { ProgressBar } from '../components/ProgressBar';

const BADGE_DEFS = [
  { key: 'first_flight', icon: Plane },
  { key: 'daily_aviator', icon: Clock },
  { key: 'study_commander', icon: GraduationCap },
  { key: 'knowledge_explorer', icon: BookOpen },
  { key: 'future_captain', icon: Trophy },
];

const EMPTY_FORM = {
  title: '',
  description: '',
  deadline: '',
  progress: 0,
};

export default function Goals() {
  const { t, formatDate } = useLanguage();
  const { goals, stats, addGoal, updateGoal, toggleGoalComplete, deleteGoal } = useApp();

  const [tab, setTab] = useState('active');
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const displayedGoals = goals.filter((g) => (tab === 'completed' ? g.completed : !g.completed));

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
    setFormOpen(true);
  };

  const openEdit = (goal) => {
    setEditingId(goal.id);
    setForm({
      title: goal.title,
      description: goal.description || '',
      deadline: goal.deadline || '',
      progress: goal.progress || 0,
    });
    setError('');
    setFormOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      setError(t('common.requiredField'));
      return;
    }
    if (editingId) {
      updateGoal(editingId, {
        title: form.title.trim(),
        description: form.description.trim(),
        deadline: form.deadline,
        progress: Number(form.progress) || 0,
      });
    } else {
      addGoal(form);
    }
    setFormOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
  };

  const handleDelete = (id) => {
    if (window.confirm(t('common.confirmDelete'))) {
      deleteGoal(id);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#101D32] dark:text-white">
            {t('goals.title')}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t('goals.subtitle')}
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3989D9] px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-[#2E78C4]"
        >
          <Plus className="h-4 w-4" />
          <span>{t('goals.newBtn')}</span>
        </button>
      </div>

      {/* Achievements Strip */}
      <DashboardCard
        title={t('goals.achievementsTitle')}
        subtitle={t('goals.achievementsSub')}
        icon={Award}
      >
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {BADGE_DEFS.map(({ key, icon: Icon }) => {
            const unlocked = Boolean(stats.unlockedBadges[key]);
            return (
              <div
                key={key}
                className={`rounded-2xl border p-4 transition ${
                  unlocked
                    ? 'border-[#3989D9]/50 bg-gradient-to-br from-[#E9F3FC] to-white dark:border-[#3989D9]/60 dark:from-[#173B65]/70 dark:to-[#101D32]'
                    : 'border-[#E6EFF8] bg-[#F7FAFE] opacity-70 dark:border-[#1E3354] dark:bg-[#0B1424]/50'
                }`}
              >
                <div
                  className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${
                    unlocked
                      ? 'bg-[#3989D9] text-white shadow-glow'
                      : 'bg-slate-200 text-slate-500 dark:bg-[#1E2F4A] dark:text-slate-400'
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-sm font-semibold text-[#101D32] dark:text-white">
                  {t(`goals.badges.${key}.title`)}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {t(`goals.badges.${key}.desc`)}
                </p>
                <span
                  className={`mt-2.5 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                    unlocked
                      ? 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                      : 'bg-slate-200/80 text-slate-600 dark:bg-[#1E2F4A] dark:text-slate-400'
                  }`}
                >
                  {unlocked ? t('goals.badgeUnlocked') : t('goals.badgeLocked')}
                </span>
              </div>
            );
          })}
        </div>
      </DashboardCard>

      {/* Form Card */}
      {formOpen && (
        <DashboardCard
          title={editingId ? t('goals.editTitle') : t('goals.newTitle')}
          icon={Target}
          action={
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 dark:hover:bg-[#172844]"
              aria-label={t('common.close')}
            >
              <X className="h-4 w-4" />
            </button>
          }
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="md:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('goals.formTitle')}
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder={t('goals.formTitlePlaceholder')}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                  autoFocus
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('goals.formDesc')} ({t('common.optional')})
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder={t('goals.formDescPlaceholder')}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('goals.formDeadline')} ({t('common.optional')})
                </label>
                <input
                  type="date"
                  value={form.deadline}
                  onChange={(e) => setForm((f) => ({ ...f, deadline: e.target.value }))}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 flex items-center justify-between text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  <span>{t('goals.formProgress')}</span>
                  <span className="text-[#3989D9]">{form.progress}%</span>
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={form.progress}
                  onChange={(e) => setForm((f) => ({ ...f, progress: Number(e.target.value) }))}
                  className="sky-slider mt-2 w-full bg-[#DCE8F5] dark:bg-[#1E3354]"
                />
              </div>
            </div>

            {error && <p className="text-xs font-medium text-rose-600 dark:text-rose-400">{error}</p>}

            <div className="flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-xl border border-[#DCE8F5] px-4 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-50 dark:border-[#1E3354] dark:text-slate-300 dark:hover:bg-[#172844]"
              >
                {t('common.cancel')}
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#3989D9] px-5 py-2 text-sm font-semibold text-white hover:bg-[#2E78C4]"
              >
                {editingId ? t('common.update') : t('common.create')}
              </button>
            </div>
          </form>
        </DashboardCard>
      )}

      {/* Active / Completed Tabs */}
      <div className="flex w-fit rounded-xl border border-[#DCE8F5] bg-white p-1 shadow-sm dark:border-[#1E3354] dark:bg-[#101D32]">
        <button
          type="button"
          onClick={() => setTab('active')}
          className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
            tab === 'active'
              ? 'bg-[#101D32] text-white dark:bg-[#3989D9]'
              : 'text-slate-600 hover:text-[#101D32] dark:text-slate-300'
          }`}
        >
          {t('common.active')} ({stats.activeGoals.length})
        </button>
        <button
          type="button"
          onClick={() => setTab('completed')}
          className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
            tab === 'completed'
              ? 'bg-[#101D32] text-white dark:bg-[#3989D9]'
              : 'text-slate-600 hover:text-[#101D32] dark:text-slate-300'
          }`}
        >
          {t('common.completed')} ({stats.completedGoals.length})
        </button>
      </div>

      {/* Goal Cards */}
      {displayedGoals.length === 0 ? (
        <DashboardCard className="py-12 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F3FC] text-[#3989D9] dark:bg-[#173B65]/50">
            <Target className="h-7 w-7" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[#101D32] dark:text-white">
            {tab === 'completed' ? t('goals.emptyCompletedTitle') : t('goals.emptyActiveTitle')}
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
            {tab === 'completed' ? t('goals.emptyCompletedSub') : t('goals.emptyActiveSub')}
          </p>
          {tab === 'active' && (
            <button
              type="button"
              onClick={openNew}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#3989D9] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2E78C4]"
            >
              <Plus className="h-4 w-4" />
              <span>{t('goals.newBtn')}</span>
            </button>
          )}
        </DashboardCard>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {displayedGoals.map((goal) => (
            <div
              key={goal.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DCE8F5] bg-white p-5 shadow-card transition hover:shadow-card-hover dark:border-[#1E3354] dark:bg-[#101D32]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold text-[#101D32] dark:text-white">
                    {goal.title}
                  </h3>
                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEdit(goal)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-[#E9F3FC] hover:text-[#173B65] dark:hover:bg-[#172844]"
                      aria-label={t('common.edit')}
                    >
                      <Pencil className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(goal.id)}
                      className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/15"
                      aria-label={t('common.delete')}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {goal.description && (
                  <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
                    {goal.description}
                  </p>
                )}

                {goal.deadline && (
                  <div className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                    <Calendar className="h-3.5 w-3.5 text-[#3989D9]" />
                    <span>
                      {t('goals.targetDate')}:{' '}
                      {formatDate(goal.deadline, { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                )}

                <div className="mt-4 space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span className="text-slate-500 dark:text-slate-400">
                      {t('goals.formProgress')}
                    </span>
                    <span className="text-[#3989D9]">{goal.progress}%</span>
                  </div>
                  <ProgressBar
                    value={goal.progress}
                    color={goal.completed ? '#10B981' : '#3989D9'}
                    size="md"
                  />
                  {!goal.completed && (
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={goal.progress}
                      onChange={(e) => updateGoal(goal.id, { progress: Number(e.target.value) })}
                      className="sky-slider w-full bg-[#E9F3FC] dark:bg-[#1E3354]"
                    />
                  )}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#EEF4FB] pt-3 dark:border-[#1E3354]">
                {!goal.completed ? (
                  <>
                    <button
                      type="button"
                      onClick={() => updateGoal(goal.id, { progress: Math.min(100, goal.progress + 10) })}
                      className="rounded-lg bg-[#E9F3FC] px-3 py-1.5 text-xs font-semibold text-[#173B65] hover:bg-[#3989D9] hover:text-white dark:bg-[#173B65] dark:text-[#C5DCF3]"
                    >
                      +10%
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleGoalComplete(goal.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-600"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{t('goals.markComplete')}</span>
                    </button>
                  </>
                ) : (
                  <>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
                      <CheckCircle2 className="h-4 w-4" />
                      {t('goals.completedOn')}:{' '}
                      {formatDate(goal.completedAt, { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleGoalComplete(goal.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#DCE8F5] px-2.5 py-1 text-xs font-semibold text-slate-600 hover:bg-[#F4F8FC] dark:border-[#1E3354] dark:text-slate-300"
                    >
                      <RotateCcw className="h-3 w-3" />
                      <span>{t('goals.reopen')}</span>
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
