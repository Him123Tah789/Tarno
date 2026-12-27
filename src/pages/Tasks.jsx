import { useState, useMemo } from 'react';
import {
  Plus,
  Search,
  CheckCircle2,
  Circle,
  Pencil,
  Trash2,
  Calendar,
  AlertCircle,
  X,
  CheckSquare,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import DashboardCard from '../components/DashboardCard';

const PRIORITIES = ['high', 'medium', 'low'];
const CATEGORIES = ['school', 'homework', 'study', 'personal', 'aviation', 'other'];

const PRIORITY_BADGE = {
  high: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30',
  medium:
    'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30',
  low: 'bg-[#E9F3FC] text-[#173B65] border-[#C5DCF3] dark:bg-[#3989D9]/20 dark:text-[#9AC7F2] dark:border-[#3989D9]/30',
};

const EMPTY_FORM = {
  title: '',
  description: '',
  priority: 'medium',
  category: 'school',
  deadline: '',
};

export default function Tasks() {
  const { t, formatDate } = useLanguage();
  const { tasks, stats, addTask, updateTask, deleteTask, toggleTask } = useApp();

  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [search, setSearch] = useState('');

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [error, setError] = useState('');

  const filteredTasks = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tasks.filter((task) => {
      if (statusFilter === 'pending' && task.completed) return false;
      if (statusFilter === 'completed' && !task.completed) return false;
      if (priorityFilter !== 'all' && task.priority !== priorityFilter) return false;
      if (categoryFilter !== 'all' && task.category !== categoryFilter) return false;
      if (
        q &&
        !task.title.toLowerCase().includes(q) &&
        !(task.description || '').toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });
  }, [tasks, statusFilter, priorityFilter, categoryFilter, search]);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
    setFormOpen(true);
  };

  const openEdit = (task) => {
    setEditingId(task.id);
    setForm({
      title: task.title,
      description: task.description || '',
      priority: task.priority || 'medium',
      category: task.category || 'school',
      deadline: task.deadline || '',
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
      updateTask(editingId, {
        title: form.title.trim(),
        description: form.description.trim(),
        priority: form.priority,
        category: form.category,
        deadline: form.deadline,
      });
    } else {
      addTask(form);
    }
    setFormOpen(false);
    setEditingId(null);
    setForm(EMPTY_FORM);
    setError('');
  };

  const handleDelete = (id) => {
    if (window.confirm(t('common.confirmDelete'))) {
      deleteTask(id);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#101D32] dark:text-white">
            {t('tasks.title')}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t('tasks.subtitle')}
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3989D9] px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-[#2E78C4]"
        >
          <Plus className="h-4 w-4" />
          <span>{t('tasks.addBtn')}</span>
        </button>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-3 gap-3 sm:gap-4">
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-4 shadow-card dark:border-[#1E3354] dark:bg-[#101D32]">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('tasks.statsPending')}
          </div>
          <div className="font-display mt-1 text-2xl font-bold text-[#101D32] dark:text-white">
            {stats.pendingTasks.length}
          </div>
        </div>
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-4 shadow-card dark:border-[#1E3354] dark:bg-[#101D32]">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('tasks.statsCompleted')}
          </div>
          <div className="font-display mt-1 text-2xl font-bold text-emerald-600 dark:text-emerald-400">
            {stats.completedTasks.length}
          </div>
        </div>
        <div className="rounded-2xl border border-[#DCE8F5] bg-white p-4 shadow-card dark:border-[#1E3354] dark:bg-[#101D32]">
          <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {t('tasks.statsOverdue')}
          </div>
          <div className="font-display mt-1 text-2xl font-bold text-rose-600 dark:text-rose-400">
            {stats.overdueTasks.length}
          </div>
        </div>
      </div>

      {/* Form Card */}
      {formOpen && (
        <DashboardCard
          title={editingId ? t('tasks.editTitle') : t('tasks.newTitle')}
          icon={CheckSquare}
          action={
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-[#172844]"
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
                  {t('tasks.formTitle')}
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  placeholder={t('tasks.formTitlePlaceholder')}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3989D9]/20 dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                  autoFocus
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('tasks.formDesc')} ({t('common.optional')})
                </label>
                <textarea
                  rows={2}
                  value={form.description}
                  onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                  placeholder={t('tasks.formDescPlaceholder')}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3989D9]/20 dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('tasks.formPriority')}
                </label>
                <select
                  value={form.priority}
                  onChange={(e) => setForm((f) => ({ ...f, priority: e.target.value }))}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                >
                  {PRIORITIES.map((p) => (
                    <option key={p} value={p}>
                      {t(`tasks.priorities.${p}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('tasks.formCategory')}
                </label>
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {t(`tasks.categories.${c}`)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('tasks.formDeadline')} ({t('common.optional')})
                </label>
                <input
                  type="date"
                  value={form.deadline}
                  onChange={(e) => setForm((f) => ({ ...f, deadline: e.target.value }))}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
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

      {/* Filter & Search Bar */}
      <DashboardCard>
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Status tabs */}
          <div className="flex w-fit rounded-xl bg-[#F4F8FC] p-1 dark:bg-[#0B1424]">
            {['all', 'pending', 'completed'].map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
                  statusFilter === st
                    ? 'bg-[#101D32] text-white dark:bg-[#3989D9]'
                    : 'text-slate-600 hover:text-[#101D32] dark:text-slate-300'
                }`}
              >
                {t(`common.${st}`)}
              </button>
            ))}
          </div>

          {/* Search & Dropdown filters */}
          <div className="flex flex-1 flex-wrap items-center gap-2 lg:justify-end">
            <div className="relative flex-1 min-w-[180px] max-w-xs">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('tasks.searchPlaceholder')}
                className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] py-2 pl-9 pr-3 text-xs text-[#101D32] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
              />
            </div>

            <select
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
              className="rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3 py-2 text-xs font-medium text-[#173B65] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-[#E9F3FC]"
            >
              <option value="all">{t('tasks.allPriorities')}</option>
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {t(`tasks.priorities.${p}`)}
                </option>
              ))}
            </select>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3 py-2 text-xs font-medium text-[#173B65] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-[#E9F3FC]"
            >
              <option value="all">{t('tasks.allCategories')}</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {t(`tasks.categories.${c}`)}
                </option>
              ))}
            </select>
          </div>
        </div>
      </DashboardCard>

      {/* Task List */}
      {tasks.length === 0 ? (
        <DashboardCard className="py-12 text-center">
          <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F3FC] text-[#3989D9] dark:bg-[#173B65]/50">
            <CheckSquare className="h-7 w-7" />
          </div>
          <h3 className="font-display text-lg font-semibold text-[#101D32] dark:text-white">
            {t('tasks.emptyTitle')}
          </h3>
          <p className="mx-auto mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
            {t('tasks.emptySubtitle')}
          </p>
          <button
            type="button"
            onClick={openNew}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#3989D9] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2E78C4]"
          >
            <Plus className="h-4 w-4" />
            <span>{t('tasks.addBtn')}</span>
          </button>
        </DashboardCard>
      ) : filteredTasks.length === 0 ? (
        <DashboardCard className="py-10 text-center text-sm text-slate-500 dark:text-slate-400">
          {t('common.noResults')}
        </DashboardCard>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => {
            const isOverdue = !task.completed && task.deadline && task.deadline < stats.today;
            const isDueToday = !task.completed && task.deadline && task.deadline === stats.today;

            return (
              <div
                key={task.id}
                className={`flex flex-col gap-3 rounded-2xl border p-4 shadow-card transition sm:flex-row sm:items-start ${
                  task.completed
                    ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-500/25 dark:bg-emerald-500/10'
                    : isOverdue
                    ? 'border-rose-200 bg-white dark:border-rose-500/40 dark:bg-[#101D32]'
                    : 'border-[#DCE8F5] bg-white hover:border-[#3989D9]/50 dark:border-[#1E3354] dark:bg-[#101D32]'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleTask(task.id)}
                  aria-label={task.completed ? t('routine.markUndone') : t('routine.markDone')}
                  className="mt-0.5 shrink-0 focus:outline-none"
                >
                  {task.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-slate-300 hover:text-[#3989D9] dark:text-slate-600" />
                  )}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`font-display text-base font-semibold ${
                        task.completed
                          ? 'text-slate-500 line-through dark:text-slate-400'
                          : 'text-[#101D32] dark:text-white'
                      }`}
                    >
                      {task.title}
                    </h3>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        PRIORITY_BADGE[task.priority] || PRIORITY_BADGE.medium
                      }`}
                    >
                      {t(`tasks.priorities.${task.priority || 'medium'}`)}
                    </span>
                    <span className="rounded-full bg-[#F4F8FC] px-2.5 py-0.5 text-[11px] font-medium text-slate-600 dark:bg-[#172844] dark:text-slate-300">
                      {t(`tasks.categories.${task.category || 'school'}`)}
                    </span>
                  </div>

                  {task.description && (
                    <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                      {task.description}
                    </p>
                  )}

                  {task.deadline && (
                    <div
                      className={`mt-2 inline-flex items-center gap-1.5 text-xs font-medium ${
                        isOverdue
                          ? 'text-rose-600 dark:text-rose-400'
                          : isDueToday
                          ? 'text-amber-600 dark:text-amber-400'
                          : 'text-slate-500 dark:text-slate-400'
                      }`}
                    >
                      {isOverdue ? (
                        <AlertCircle className="h-3.5 w-3.5" />
                      ) : (
                        <Calendar className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {formatDate(task.deadline, { day: 'numeric', month: 'short', year: 'numeric' })}
                        {isOverdue ? ` — ${t('common.overdue')}` : isDueToday ? ` — ${t('common.dueToday')}` : ''}
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex shrink-0 items-center justify-end gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(task)}
                    className="rounded-lg p-2 text-slate-500 hover:bg-[#E9F3FC] hover:text-[#173B65] dark:text-slate-400 dark:hover:bg-[#172844] dark:hover:text-white"
                    aria-label={t('common.edit')}
                  >
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(task.id)}
                    className="rounded-lg p-2 text-rose-500 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/15"
                    aria-label={t('common.delete')}
                  >
                    <Trash2 className="h-4 w-4" />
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
