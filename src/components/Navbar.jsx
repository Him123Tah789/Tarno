import { useState, useRef, useEffect, useMemo } from 'react';
import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  AlertCircle,
  Clock,
  CheckCircle2,
  Gift,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { NAV_ITEMS } from './Sidebar';

export default function Navbar({ activePage, onNavigate, onOpenMenu }) {
  const { language, setLanguage, t, formatDate } = useLanguage();
  const { profile, theme, toggleTheme, openBirthdayModal, tasks, notes, subjects, goals, stats } = useApp();

  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const searchRef = useRef(null);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target)) {
        setSearchOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(e.target)) {
        setNotifOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const results = [];

    tasks.forEach((item) => {
      if (
        item.title.toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q)
      ) {
        results.push({ id: `t-${item.id}`, type: 'task', title: item.title, page: 'tasks' });
      }
    });

    notes.forEach((item) => {
      if (
        (item.title || '').toLowerCase().includes(q) ||
        (item.content || '').toLowerCase().includes(q)
      ) {
        results.push({
          id: `n-${item.id}`,
          type: 'note',
          title: item.title || t('notes.untitled'),
          page: 'notes',
        });
      }
    });

    subjects.forEach((item) => {
      if (item.name.toLowerCase().includes(q)) {
        results.push({ id: `s-${item.id}`, type: 'subject', title: item.name, page: 'study' });
      }
    });

    goals.forEach((item) => {
      if (
        item.title.toLowerCase().includes(q) ||
        (item.description || '').toLowerCase().includes(q)
      ) {
        results.push({ id: `g-${item.id}`, type: 'goal', title: item.title, page: 'goals' });
      }
    });

    return results.slice(0, 8);
  }, [query, tasks, notes, subjects, goals, t]);

  const remainingRoutines = Math.max(0, stats.totalRoutines - stats.todayRoutinesCompleted);
  const alertCount =
    stats.overdueTasks.length + stats.dueTodayTasks.length + (remainingRoutines > 0 ? 1 : 0);

  const activeNav = NAV_ITEMS.find((item) => item.id === activePage) || NAV_ITEMS[0];

  return (
    <header className="sticky top-0 z-30 border-b border-[#DCE8F5] bg-white/90 backdrop-blur-md dark:border-[#1E3354] dark:bg-[#0B1526]/90">
      <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Left: Menu button + clean page title & date */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label={t('nav.menuOpen')}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DCE8F5] bg-[#F4F8FC] text-[#173B65] transition hover:bg-[#E9F3FC] dark:border-[#1E3354] dark:bg-[#101D32] dark:text-[#E9F3FC] lg:hidden"
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <h2 className="font-display truncate text-base font-semibold text-[#101D32] dark:text-white sm:text-lg">
              {t(activeNav.labelKey)}
            </h2>
            <p className="hidden truncate text-[11px] font-medium text-slate-500 dark:text-[#9AC7F2]/80 sm:block">
              {formatDate(new Date(), { weekday: 'long', day: 'numeric', month: 'long' })}
            </p>
          </div>
        </div>

        {/* Right: Compact search, alerts, theme, language, real portrait avatar */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Expandable slim search */}
          <div ref={searchRef} className="relative hidden md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={query}
              onFocus={() => setSearchOpen(true)}
              onChange={(e) => {
                setQuery(e.target.value);
                setSearchOpen(true);
              }}
              placeholder={t('navbar.searchPlaceholder')}
              className="w-44 rounded-xl border border-[#DCE8F5] bg-[#F4F8FC] py-1.5 pl-9 pr-7 text-xs text-[#101D32] placeholder:text-slate-400 transition-all duration-200 focus:w-64 focus:border-[#3989D9] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#3989D9]/20 dark:border-[#1E3354] dark:bg-[#091221] dark:text-[#E9F3FC] dark:focus:bg-[#101D32] lg:w-52 lg:focus:w-72"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                aria-label="Clear search"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}

            {searchOpen && query.trim().length > 0 && (
              <div className="absolute right-0 top-full mt-2 w-72 overflow-hidden rounded-2xl border border-[#DCE8F5] bg-white shadow-card-hover dark:border-[#1E3354] dark:bg-[#0E192D]">
                {searchResults.length === 0 ? (
                  <p className="px-4 py-3 text-xs text-slate-500 dark:text-slate-400">
                    {t('navbar.noSearchResults')}
                  </p>
                ) : (
                  <ul className="divide-y divide-[#EEF4FB] dark:divide-[#1E3354]">
                    {searchResults.map((res) => (
                      <li key={res.id}>
                        <button
                          type="button"
                          onClick={() => {
                            onNavigate(res.page);
                            setSearchOpen(false);
                            setQuery('');
                          }}
                          className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-xs transition hover:bg-[#E9F3FC]/60 dark:hover:bg-[#173B65]/40"
                        >
                          <span className="truncate font-medium text-[#101D32] dark:text-[#E9F3FC]">
                            {res.title}
                          </span>
                          <span className="shrink-0 rounded-full bg-[#E9F3FC] px-2 py-0.5 text-[10px] font-semibold text-[#173B65] dark:bg-[#173B65] dark:text-[#9AC7F2]">
                            {t(`navbar.searchTypes.${res.type}`)}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>

          {/* Notifications popover */}
          <div ref={notifRef} className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label={t('navbar.notifications')}
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE8F5] bg-[#F4F8FC] text-[#173B65] transition hover:bg-[#E9F3FC] dark:border-[#1E3354] dark:bg-[#101D32] dark:text-[#E9F3FC] dark:hover:bg-[#172844]"
            >
              <Bell className="h-[18px] w-[18px]" />
              {alertCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#E8BA5A] px-1 text-[10px] font-bold text-[#091221]">
                  {alertCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 top-full mt-2 w-72 overflow-hidden rounded-2xl border border-[#DCE8F5] bg-white p-3 shadow-card-hover dark:border-[#1E3354] dark:bg-[#0E192D]">
                <div className="mb-2 flex items-center justify-between px-1">
                  <span className="font-display text-sm font-semibold text-[#101D32] dark:text-[#E9F3FC]">
                    {t('navbar.notifications')}
                  </span>
                </div>
                {alertCount === 0 ? (
                  <div className="flex items-center gap-2.5 rounded-xl bg-[#E9F3FC]/60 p-3 text-xs text-[#173B65] dark:bg-[#173B65]/40 dark:text-[#C5DCF3]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500" />
                    <span>{t('navbar.allClear')}</span>
                  </div>
                ) : (
                  <div className="space-y-2">
                    {stats.overdueTasks.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate('tasks');
                          setNotifOpen(false);
                        }}
                        className="flex w-full items-center gap-2.5 rounded-xl bg-rose-50 p-2.5 text-left text-xs text-rose-700 transition hover:bg-rose-100 dark:bg-rose-500/15 dark:text-rose-300"
                      >
                        <AlertCircle className="h-4 w-4 shrink-0" />
                        <span>
                          <strong>{stats.overdueTasks.length}</strong> {t('navbar.overdueLabel')}
                        </span>
                      </button>
                    )}
                    {stats.dueTodayTasks.length > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate('tasks');
                          setNotifOpen(false);
                        }}
                        className="flex w-full items-center gap-2.5 rounded-xl bg-amber-50 p-2.5 text-left text-xs text-amber-800 transition hover:bg-amber-100 dark:bg-amber-500/15 dark:text-amber-300"
                      >
                        <Clock className="h-4 w-4 shrink-0" />
                        <span>
                          <strong>{stats.dueTodayTasks.length}</strong> {t('navbar.dueTodayLabel')}
                        </span>
                      </button>
                    )}
                    {remainingRoutines > 0 && (
                      <button
                        type="button"
                        onClick={() => {
                          onNavigate('routine');
                          setNotifOpen(false);
                        }}
                        className="flex w-full items-center gap-2.5 rounded-xl bg-[#E9F3FC] p-2.5 text-left text-xs text-[#173B65] transition hover:bg-[#dcebfb] dark:bg-[#173B65]/50 dark:text-[#C5DCF3]"
                      >
                        <Clock className="h-4 w-4 shrink-0 text-[#3989D9]" />
                        <span>
                          <strong>{remainingRoutines}</strong> {t('navbar.routineLeftLabel')}
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 1-Click Birthday Present button */}
          <button
            type="button"
            onClick={openBirthdayModal}
            aria-label={t('brand.birthdayBtn')}
            title={t('brand.birthdayBtn')}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E8BA5A]/45 bg-[#E8BA5A]/15 text-[#B78926] transition hover:bg-[#E8BA5A]/25 dark:border-[#E8BA5A]/50 dark:bg-[#E8BA5A]/15 dark:text-[#E8BA5A]"
          >
            <Gift className="h-[18px] w-[18px]" />
          </button>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? t('navbar.switchToLight') : t('navbar.switchToDark')}
            title={theme === 'dark' ? t('navbar.switchToLight') : t('navbar.switchToDark')}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#DCE8F5] bg-[#F4F8FC] text-[#173B65] transition hover:bg-[#E9F3FC] dark:border-[#1E3354] dark:bg-[#101D32] dark:text-[#E8BA5A] dark:hover:bg-[#172844]"
          >
            {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          </button>

          {/* Language Switcher EN / NB */}
          <div
            className="flex items-center rounded-xl border border-[#DCE8F5] bg-[#F4F8FC] p-0.5 dark:border-[#1E3354] dark:bg-[#101D32]"
            role="group"
            aria-label={t('navbar.languageLabel')}
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                language === 'en'
                  ? 'bg-[#101D32] text-white shadow-sm dark:bg-[#E8BA5A] dark:text-[#091221]'
                  : 'text-slate-600 hover:text-[#101D32] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('nb')}
              className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                language === 'nb'
                  ? 'bg-[#101D32] text-white shadow-sm dark:bg-[#E8BA5A] dark:text-[#091221]'
                  : 'text-slate-600 hover:text-[#101D32] dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              NB
            </button>
          </div>

          {/* Tarno's real portrait avatar */}
          <button
            type="button"
            onClick={() => onNavigate('settings')}
            aria-label={t('nav.settings')}
            title={profile.name || 'Tarno'}
            className={`h-9 w-9 overflow-hidden rounded-full border-2 transition ${
              activePage === 'settings'
                ? 'border-[#E8BA5A] shadow-gold-glow'
                : 'border-[#DCE8F5] hover:border-[#E8BA5A] dark:border-[#E8BA5A]/50'
            }`}
          >
            <img
              src="/images/tarno/tarno-suit.jpg"
              alt={profile.name || 'Tarno'}
              style={{ objectPosition: 'center 16%' }}
              className="h-full w-full object-cover"
            />
          </button>
        </div>
      </div>
    </header>
  );
}
