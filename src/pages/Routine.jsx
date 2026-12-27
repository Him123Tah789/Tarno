import { useState } from 'react';
import { Plus, Clock, CheckCircle2, Circle, Pencil, Trash2, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import DashboardCard from '../components/DashboardCard';
import { ProgressBar } from '../components/ProgressBar';

const CATEGORIES = ['school', 'study', 'health', 'aviation', 'personal'];

const CATEGORY_COLORS = {
  school: 'bg-sky-50 text-[#173B65] dark:bg-sky-500/15 dark:text-sky-300',
  study: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
  health: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  aviation: 'bg-blue-100 text-[#101D32] dark:bg-[#3989D9]/25 dark:text-[#9AC7F2]',
  personal: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
};

const EMPTY_FORM = {
  title: '',
  startTime: '08:00',
  endTime: '09:00',
  category: 'study',
};

export default function Routine() {
  const { t } = useLanguage();
  const { stats, addRoutine, updateRoutine, deleteRoutine, toggleRoutineToday } = useApp();

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const routinePct =
    stats.totalRoutines > 0
      ? Math.round((stats.todayRoutinesCompleted / stats.totalRoutines) * 100)
      : 0;

  const openNewForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
    setFormOpen(true);
  };

  const openEditForm = (item) => {
    setEditingId(item.id);
    setForm({
      title: item.title,
      startTime: item.startTime,
      endTime: item.endTime,
      category: item.category || 'study',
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
    if (form.endTime <= form.startTime) {
      setError(t('routine.timeError'));
      return;
    }
    if (editingId) {
      updateRoutine(editingId, {
        title: form.title.trim(),
        startTime: form.startTime,
        endTime: form.endTime,
        category: form.category,
      });
    } else {
      addRoutine(form);
    }
    setFormOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
  };

  const handleDelete = (id) => {
    if (window.confirm(t('common.confirmDelete'))) {
      deleteRoutine(id);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#101D32] dark:text-white">
            {t('routine.title')}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t('routine.subtitle')}
          </p>
        </div>
        <button
          type="button"
          onClick={openNewForm}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3989D9] px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-[#2E78C4]"
        >
          <Plus className="h-4 w-4" />
          <span>{t('routine.addBtn')}</span>
        </button>
      </div>

      {/* Daily Progress Card */}
      <DashboardCard>
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-base font-semibold text-[#101D32] dark:text-white">
              {t('routine.progressTitle')}
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {t('routine.progressSummary', {
                done: stats.todayRoutinesCompleted,
                total: stats.totalRoutines,
              })}
            </p>
          </div>
          <span className="font-display text-2xl font-bold text-[#3989D9]">{routinePct}%</span>
        </div>
        <ProgressBar value={routinePct} size="lg" className="mt-4" />
      </DashboardCard>

      {/* Add / Edit Inline Modal Card */}
      {formOpen && (
        <DashboardCard
          title={editingId ? t('routine.editTitle') : t('routine.newTitle')}
          icon={Clock}
          action={
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#172844] dark:hover:text-white"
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
                  {t('routine.formTitle')}
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder={t('routine.formTitlePlaceholder')}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3989D9]/20 dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                  autoFocus
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('routine.formStart')}
                </label>
                <input
                  type="time"
                  value={form.startTime}
                  onChange={(e) => setForm((f) => ({ ...f, startTime: e.target.value }))}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3989D9]/20 dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('routine.formEnd')}
                </label>
                <input
                  type="time"
                  value={form.endTime}
                  onChange={(e) => setForm((f) => ({ ...f, endTime: e.target.value }))}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3989D9]/20 dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('routine.formCategory')}
                </label>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setForm((f) => ({ ...f, category: cat }))}
                      className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                        form.category === cat
                          ? 'border-[#3989D9] bg-[#3989D9] text-white'
                          : 'border-[#DCE8F5] bg-[#F7FAFE] text-[#173B65] hover:bg-[#E9F3FC] dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-[#C5DCF3]'
                      }`}
                    >
                      {t(`routine.categories.${cat}`)}
                    </button>
                  ))}
                </div>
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
                {editingId ? t('common.update') : t('common.add')}
              </button>
            </div>
          </form>
        </DashboardCard>
      )}

      {/* Routine Timeline List */}
      {stats.sortedRoutines.length === 0 ? (
        <DashboardCard className="py-12 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F3FC] text-[#3989D9] dark:bg-[#173B65]/50">
            <Clock className="h-7 w-7" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[#101D32] dark:text-white">
            {t('routine.emptyTitle')}
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
            {t('routine.emptySubtitle')}
          </p>
          <button
            type="button"
            onClick={openNewForm}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#3989D9] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2E78C4]"
          >
            <Plus className="h-4 w-4" />
            <span>{t('routine.addBtn')}</span>
          </button>
        </DashboardCard>
      ) : (
        <div className="space-y-3">
          {stats.sortedRoutines.map((item) => {
            const done =
              Array.isArray(item.completedDates) && item.completedDates.includes(stats.today);
            return (
              <div
                key={item.id}
                className={`flex flex-col gap-3 rounded-2xl border p-4 shadow-card transition sm:flex-row sm:items-center ${
                  done
                    ? 'border-emerald-200 bg-emerald-50/70 dark:border-emerald-500/30 dark:bg-emerald-500/10'
                    : 'border-[#DCE8F5] bg-white hover:border-[#3989D9]/50 dark:border-[#1E3354] dark:bg-[#101D32]'
                }`}
              >
                <div className="flex flex-1 items-center gap-3.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => toggleRoutineToday(item.id)}
                    aria-label={done ? t('routine.markUndone') : t('routine.markDone')}
                    className="shrink-0 focus:outline-none"
                  >
                    {done ? (
                      <CheckCircle2 className="h-6 w-6 text-emerald-500" />
                    ) : (
                      <Circle className="h-6 w-6 text-slate-300 hover:text-[#3989D9] dark:text-slate-600" />
                    )}
                  </button>

                  <div className="shrink-0 rounded-xl bg-[#E9F3FC] px-3 py-1.5 text-center dark:bg-[#173B65]/60">
                    <div className="font-display text-xs font-bold text-[#101D32] dark:text-[#E9F3FC]">
                      {item.startTime}
                    </div>
                    <div className="text-[10px] font-medium text-slate-500 dark:text-[#9AC7F2]">
                      {item.endTime}
                    </div>
                  </div>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={`truncate font-display text-base font-semibold ${
                        done
                          ? 'text-slate-500 line-through dark:text-slate-400'
                          : 'text-[#101D32] dark:text-white'
                      }`}
                    >
                      {item.title}
                    </h3>
                    <span
                      className={`mt-1 inline-block rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        CATEGORY_COLORS[item.category] || CATEGORY_COLORS.study
                      }`}
                    >
                      {t(`routine.categories.${item.category || 'study'}`)}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-1.5 border-t border-[#EEF4FB] pt-2 dark:border-[#1E3354] sm:border-t-0 sm:pt-0">
                  <button
                    type="button"
                    onClick={() => openEditForm(item)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:bg-[#E9F3FC] hover:text-[#173B65] dark:text-slate-300 dark:hover:bg-[#172844]"
                  >
                    <Pencil className="h-3.5 w-3.5" />
                    <span className="sm:hidden">{t('common.edit')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/15"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span className="sm:hidden">{t('common.delete')}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
