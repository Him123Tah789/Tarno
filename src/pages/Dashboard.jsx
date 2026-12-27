import { useState, useEffect } from 'react';
import {
  CheckCircle2,
  Circle,
  Clock,
  CheckSquare,
  GraduationCap,
  Target,
  Plus,
  ArrowRight,
  RefreshCw,
  Sparkles,
  AlertCircle,
  Gamepad2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { aviationQuotes } from '../data/aviationContent';
import DashboardCard from '../components/DashboardCard';
import { ProgressBar, ProgressRing } from '../components/ProgressBar';
import { HeroPlaneIllustration } from '../components/AviationArt';
import PhotoGallery from '../components/PhotoGallery';

export default function Dashboard({ onNavigate }) {
  const { language, t, formatDate } = useLanguage();
  const { profile, subjects, stats, toggleRoutineToday, toggleTask } = useApp();

  const [now, setNow] = useState(() => new Date());
  const [quoteIdx, setQuoteIdx] = useState(() => {
    const dayOfYear = Math.floor(
      (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
    );
    return dayOfYear % aviationQuotes.length;
  });

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);

  const hour = now.getHours();
  const greetingKey =
    hour < 12 ? 'dashboard.morning' : hour < 18 ? 'dashboard.afternoon' : 'dashboard.evening';
  const greeting = t(greetingKey);

  const timeString = new Intl.DateTimeFormat(language === 'nb' ? 'nb-NO' : 'en-GB', {
    hour: '2-digit',
    minute: '2-digit',
  }).format(now);

  const currentQuote = aviationQuotes[quoteIdx % aviationQuotes.length];

  const handleNextQuote = () => {
    setQuoteIdx((prev) => (prev + 1) % aviationQuotes.length);
  };

  const priorityStyles = {
    high: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
    medium: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
    low: 'bg-sky-50 text-[#173B65] dark:bg-[#3989D9]/20 dark:text-[#9AC7F2]',
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Aviation Hero Greeting Banner — Tarno's Personal Flight Deck */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E8BA5A]/25 bg-gradient-to-br from-[#0B1526] via-[#101D32] to-[#173B65] p-6 text-white shadow-card sm:p-8">
        <div className="pointer-events-none absolute -right-4 -top-2 hidden opacity-85 md:block">
          <HeroPlaneIllustration className="h-44 w-72" />
        </div>
        <div className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-[#E8BA5A]/10 blur-3xl" />

        <div className="relative z-10 flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            {/* Tarno's framed Captain Portrait */}
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border-2 border-[#E8BA5A]/80 shadow-gold-glow sm:h-24 sm:w-24">
              <img
                src="/images/tarno/tarno-suit.jpg"
                alt={profile.name || 'Tarno'}
                style={{ objectPosition: 'center 16%' }}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="max-w-xl">
              <div className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#E8BA5A]/30 bg-white/[0.07] px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#E9F3FC]">
                <span className="flex items-center gap-[2px]" aria-hidden="true">
                  <span className="h-2.5 w-[2px] rounded-full bg-[#E8BA5A]" />
                  <span className="h-2.5 w-[2px] rounded-full bg-[#E8BA5A]" />
                  <span className="h-2.5 w-[2px] rounded-full bg-[#E8BA5A]" />
                  <span className="h-2.5 w-[2px] rounded-full bg-[#E8BA5A]" />
                </span>
                <span>
                  {formatDate(now, { weekday: 'short', day: 'numeric', month: 'short' })} • {timeString}
                </span>
              </div>
              <h1 className="font-display text-2xl font-bold leading-snug tracking-tight sm:text-3xl">
                {t('dashboard.greetingTitle', { greeting, name: profile.name || 'Tarno' })}
              </h1>
              <p className="mt-1.5 text-sm leading-relaxed text-[#DCEBFA]">
                {t('dashboard.heroSubtitle')}
              </p>
              <div className="mt-4 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={() => onNavigate('tasks')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3989D9] px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-[#2F7BC7]"
                >
                  <Plus className="h-4 w-4" />
                  <span>{t('dashboard.quickAddTask')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('study')}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E8BA5A]/35 bg-white/10 px-4 py-2 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                >
                  <GraduationCap className="h-4 w-4 text-[#E8BA5A]" />
                  <span>{t('dashboard.quickLogStudy')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('puzzles')}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#E8BA5A]/55 bg-[#E8BA5A]/15 px-4 py-2 text-sm font-semibold text-[#E8BA5A] backdrop-blur-sm transition hover:bg-[#E8BA5A]/25"
                >
                  <Gamepad2 className="h-4 w-4" />
                  <span>{t('dashboard.quickPlayPuzzles')}</span>
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 self-start rounded-2xl border border-white/12 bg-[#091221]/55 p-4 backdrop-blur-md md:self-center">
            <ProgressRing value={stats.dailyProgress} size={82} strokeWidth={8} color="#E8BA5A" />
            <div>
              <div className="text-[11px] font-semibold uppercase tracking-wider text-[#E8BA5A]">
                {t('dashboard.stats.dailyProgress')}
              </div>
              <div className="mt-1 text-sm font-medium text-white">
                {stats.totalDailyItems > 0
                  ? t('dashboard.stats.dailyProgressSub', {
                      done: stats.completedDailyItems,
                      total: stats.totalDailyItems,
                    })
                  : t('dashboard.stats.dailyProgressEmpty')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 KPI Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate('routine')}
          className="rounded-2xl border border-[#DCE8F5] bg-white p-5 text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover dark:border-[#1E3354] dark:bg-[#101D32]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('dashboard.stats.dailyProgress')}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#E9F3FC] text-[#3989D9] dark:bg-[#173B65]/60">
              <Clock className="h-[18px] w-[18px]" />
            </span>
          </div>
          <div className="font-display mt-3 text-2xl font-bold text-[#101D32] dark:text-white">
            {stats.dailyProgress}%
          </div>
          <div className="mt-2">
            <ProgressBar value={stats.dailyProgress} size="sm" />
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {stats.totalDailyItems > 0
              ? t('dashboard.stats.dailyProgressSub', {
                  done: stats.completedDailyItems,
                  total: stats.totalDailyItems,
                })
              : t('dashboard.stats.dailyProgressEmpty')}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('tasks')}
          className="rounded-2xl border border-[#DCE8F5] bg-white p-5 text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover dark:border-[#1E3354] dark:bg-[#101D32]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('dashboard.stats.pendingTasks')}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/15 dark:text-amber-300">
              <CheckSquare className="h-[18px] w-[18px]" />
            </span>
          </div>
          <div className="font-display mt-3 text-2xl font-bold text-[#101D32] dark:text-white">
            {stats.pendingTasks.length}
          </div>
          <p
            className={`mt-2 inline-flex items-center gap-1 text-xs font-medium ${
              stats.overdueTasks.length > 0
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-emerald-600 dark:text-emerald-400'
            }`}
          >
            {stats.overdueTasks.length > 0 ? (
              <>
                <AlertCircle className="h-3.5 w-3.5" />
                {t('dashboard.stats.pendingTasksSub', { overdue: stats.overdueTasks.length })}
              </>
            ) : (
              t('dashboard.stats.pendingTasksClear')
            )}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('study')}
          className="rounded-2xl border border-[#DCE8F5] bg-white p-5 text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover dark:border-[#1E3354] dark:bg-[#101D32]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('dashboard.stats.studyHours')}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
              <GraduationCap className="h-[18px] w-[18px]" />
            </span>
          </div>
          <div className="font-display mt-3 text-2xl font-bold text-[#101D32] dark:text-white">
            {stats.totalStudyHours} {t('common.hours')}
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {stats.totalChapters > 0
              ? t('dashboard.stats.studyHoursSub', {
                  done: stats.completedChapters,
                  total: stats.totalChapters,
                })
              : t('dashboard.stats.studyHoursEmpty')}
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('goals')}
          className="rounded-2xl border border-[#DCE8F5] bg-white p-5 text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-card-hover dark:border-[#1E3354] dark:bg-[#101D32]"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('dashboard.stats.activeGoals')}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-300">
              <Target className="h-[18px] w-[18px]" />
            </span>
          </div>
          <div className="font-display mt-3 text-2xl font-bold text-[#101D32] dark:text-white">
            {stats.activeGoals.length}
          </div>
          <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
            {t('dashboard.stats.activeGoalsSub', { done: stats.completedGoals.length })}
          </p>
        </button>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Today's Routine */}
        <DashboardCard
          title={t('dashboard.todayRoutine')}
          icon={Clock}
          className="lg:col-span-6"
          action={
            <button
              type="button"
              onClick={() => onNavigate('routine')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#3989D9] hover:text-[#173B65] dark:hover:text-[#9AC7F2]"
            >
              <span>{t('common.viewAll')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          }
        >
          {stats.sortedRoutines.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#C5DCF3] bg-[#F7FAFE] px-4 py-8 text-center dark:border-[#1E3354] dark:bg-[#0B1424]/50">
              <Clock className="mb-2 h-8 w-8 text-[#3989D9]/70" />
              <p className="max-w-xs text-sm text-slate-500 dark:text-slate-400">
                {t('dashboard.todayRoutineEmpty')}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('routine')}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#E9F3FC] px-3.5 py-2 text-xs font-semibold text-[#173B65] transition hover:bg-[#3989D9] hover:text-white dark:bg-[#173B65] dark:text-[#E9F3FC]"
              >
                <Plus className="h-3.5 w-3.5" />
                {t('dashboard.addFirstRoutine')}
              </button>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {stats.sortedRoutines.slice(0, 6).map((item) => {
                const done =
                  Array.isArray(item.completedDates) && item.completedDates.includes(stats.today);
                return (
                  <li
                    key={item.id}
                    className={`flex items-center gap-3 rounded-xl border px-3.5 py-3 transition ${
                      done
                        ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-500/25 dark:bg-emerald-500/10'
                        : 'border-[#E6EFF8] bg-[#F7FAFE] hover:border-[#3989D9]/40 dark:border-[#1E3354] dark:bg-[#0B1424]/60'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => toggleRoutineToday(item.id)}
                      className="shrink-0 text-[#3989D9] focus:outline-none"
                      aria-label={done ? t('routine.markUndone') : t('routine.markDone')}
                    >
                      {done ? (
                        <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                      ) : (
                        <Circle className="h-5 w-5 text-slate-400 hover:text-[#3989D9]" />
                      )}
                    </button>
                    <div className="min-w-0 flex-1">
                      <p
                        className={`truncate text-sm font-medium ${
                          done
                            ? 'text-slate-500 line-through dark:text-slate-400'
                            : 'text-[#101D32] dark:text-[#E9F3FC]'
                        }`}
                      >
                        {item.title}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {item.startTime} – {item.endTime}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-[#173B65] dark:bg-[#172844] dark:text-[#9AC7F2]">
                      {t(`routine.categories.${item.category || 'study'}`)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </DashboardCard>

        {/* Pending Tasks */}
        <DashboardCard
          title={t('dashboard.pendingTasksTitle')}
          icon={CheckSquare}
          className="lg:col-span-6"
          action={
            <button
              type="button"
              onClick={() => onNavigate('tasks')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#3989D9] hover:text-[#173B65] dark:hover:text-[#9AC7F2]"
            >
              <span>{t('common.viewAll')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          }
        >
          {stats.pendingTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#C5DCF3] bg-[#F7FAFE] px-4 py-8 text-center dark:border-[#1E3354] dark:bg-[#0B1424]/50">
              <CheckCircle2 className="mb-2 h-8 w-8 text-emerald-500/80" />
              <p className="max-w-xs text-sm text-slate-500 dark:text-slate-400">
                {t('dashboard.pendingTasksEmpty')}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('tasks')}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#E9F3FC] px-3.5 py-2 text-xs font-semibold text-[#173B65] transition hover:bg-[#3989D9] hover:text-white dark:bg-[#173B65] dark:text-[#E9F3FC]"
              >
                <Plus className="h-3.5 w-3.5" />
                {t('dashboard.addFirstTask')}
              </button>
            </div>
          ) : (
            <ul className="space-y-2.5">
              {stats.pendingTasks.slice(0, 6).map((task) => {
                const isOverdue = task.deadline && task.deadline < stats.today;
                return (
                  <li
                    key={task.id}
                    className="flex items-center gap-3 rounded-xl border border-[#E6EFF8] bg-[#F7FAFE] px-3.5 py-3 transition hover:border-[#3989D9]/40 dark:border-[#1E3354] dark:bg-[#0B1424]/60"
                  >
                    <button
                      type="button"
                      onClick={() => toggleTask(task.id)}
                      className="shrink-0 text-slate-400 hover:text-[#3989D9]"
                      aria-label={t('routine.markDone')}
                    >
                      <Circle className="h-5 w-5" />
                    </button>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-[#101D32] dark:text-[#E9F3FC]">
                        {task.title}
                      </p>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>{t(`tasks.categories.${task.category || 'school'}`)}</span>
                        {task.deadline && (
                          <span className={isOverdue ? 'font-semibold text-rose-600 dark:text-rose-400' : ''}>
                            • {formatDate(task.deadline, { day: 'numeric', month: 'short' })}
                            {isOverdue ? ` (${t('common.overdue')})` : ''}
                          </span>
                        )}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        priorityStyles[task.priority] || priorityStyles.medium
                      }`}
                    >
                      {t(`tasks.priorities.${task.priority || 'medium'}`)}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}
        </DashboardCard>

        {/* Study Overview */}
        <DashboardCard
          title={t('dashboard.studyOverview')}
          icon={GraduationCap}
          className="lg:col-span-7"
          action={
            <button
              type="button"
              onClick={() => onNavigate('study')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#3989D9] hover:text-[#173B65] dark:hover:text-[#9AC7F2]"
            >
              <span>{t('common.viewAll')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          }
        >
          {subjects.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#C5DCF3] bg-[#F7FAFE] px-4 py-8 text-center dark:border-[#1E3354] dark:bg-[#0B1424]/50">
              <GraduationCap className="mb-2 h-8 w-8 text-[#3989D9]/70" />
              <p className="max-w-sm text-sm text-slate-500 dark:text-slate-400">
                {t('dashboard.studyOverviewEmpty')}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('study')}
                className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#E9F3FC] px-3.5 py-2 text-xs font-semibold text-[#173B65] transition hover:bg-[#3989D9] hover:text-white dark:bg-[#173B65] dark:text-[#E9F3FC]"
              >
                <Plus className="h-3.5 w-3.5" />
                {t('dashboard.addFirstSubject')}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#E9F3FC]/70 p-3.5 dark:bg-[#173B65]/40">
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t('dashboard.totalHoursLabel')}
                  </div>
                  <div className="font-display mt-1 text-xl font-bold text-[#101D32] dark:text-white">
                    {stats.totalStudyHours} {t('common.hours')}
                  </div>
                </div>
                <div className="rounded-xl bg-[#E9F3FC]/70 p-3.5 dark:bg-[#173B65]/40">
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-300">
                    {t('dashboard.chaptersLabel')}
                  </div>
                  <div className="font-display mt-1 text-xl font-bold text-[#101D32] dark:text-white">
                    {stats.completedChapters} / {stats.totalChapters}
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                {subjects.slice(0, 5).map((sub) => {
                  const total = (sub.chapters || []).length;
                  const done = (sub.chapters || []).filter((c) => c.completed).length;
                  const pct = total > 0 ? Math.round((done / total) * 100) : 0;
                  const mins = (sub.sessions || []).reduce((acc, s) => acc + (Number(s.minutes) || 0), 0);
                  return (
                    <div key={sub.id} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[#101D32] dark:text-[#E9F3FC]">
                          {sub.name}
                        </span>
                        <span className="text-slate-500 dark:text-slate-400">
                          {done}/{total} • {(mins / 60).toFixed(1)} {t('common.hours')} ({pct}%)
                        </span>
                      </div>
                      <ProgressBar value={pct} color={sub.color || '#3989D9'} size="sm" />
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </DashboardCard>

        {/* Motivational Aviation Quote */}
        <DashboardCard
          title={t('dashboard.quoteTitle')}
          icon={Sparkles}
          className="flex flex-col justify-between bg-gradient-to-br from-[#E9F3FC] to-white dark:from-[#132541] dark:to-[#101D32] lg:col-span-5"
          action={
            <button
              type="button"
              onClick={handleNextQuote}
              className="inline-flex items-center gap-1.5 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-[#173B65] shadow-sm transition hover:bg-[#3989D9] hover:text-white dark:bg-[#173B65] dark:text-[#E9F3FC]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>{t('dashboard.nextQuote')}</span>
            </button>
          }
        >
          <div className="flex flex-1 flex-col justify-center py-2">
            <blockquote className="font-display text-lg font-medium leading-relaxed text-[#101D32] dark:text-[#E9F3FC]">
              “{currentQuote[language] || currentQuote.en}”
            </blockquote>
            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-[#3989D9]">
              — {currentQuote.author}
            </p>
          </div>
          <div className="mt-4 flex items-center justify-between border-t border-[#D6E6F6] pt-3 text-xs text-slate-500 dark:border-[#1E3354] dark:text-slate-400">
            <span>{profile.dreamAircraft}</span>
            <button
              type="button"
              onClick={() => onNavigate('pilot-journey')}
              className="font-semibold text-[#3989D9] hover:underline"
            >
              {t('nav.pilotJourney')} →
            </button>
          </div>
        </DashboardCard>
      </div>

      {/* Captain's Moments Photo Strip */}
      <PhotoGallery compact />
    </div>
  );
}
