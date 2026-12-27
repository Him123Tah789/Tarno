import {
  LayoutDashboard,
  Clock,
  CheckSquare,
  BookOpen,
  GraduationCap,
  Target,
  Compass,
  Gamepad2,
  Gift,
  Settings,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { SkyboundLogo } from './AviationArt';
import { ProgressBar } from './ProgressBar';

export const NAV_ITEMS = [
  { id: 'dashboard', labelKey: 'nav.dashboard', icon: LayoutDashboard },
  { id: 'routine', labelKey: 'nav.routine', icon: Clock },
  { id: 'tasks', labelKey: 'nav.tasks', icon: CheckSquare },
  { id: 'notes', labelKey: 'nav.notes', icon: BookOpen },
  { id: 'study', labelKey: 'nav.study', icon: GraduationCap },
  { id: 'goals', labelKey: 'nav.goals', icon: Target },
  { id: 'pilot-journey', labelKey: 'nav.pilotJourney', icon: Compass },
  { id: 'puzzles', labelKey: 'nav.puzzles', icon: Gamepad2 },
  { id: 'settings', labelKey: 'nav.settings', icon: Settings },
];

export default function Sidebar({ activePage, onNavigate, isOpen, onClose }) {
  const { t } = useLanguage();
  const { profile, stats, openBirthdayModal } = useApp();

  const handleSelect = (pageId) => {
    onNavigate(pageId);
    onClose();
  };

  return (
    <>
      {/* Mobile / Tablet backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#060D18]/70 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-[264px] flex-col border-r border-white/5 bg-gradient-to-b from-[#0B1526] via-[#0F1E36] to-[#13294B] text-white shadow-2xl transition-transform duration-300 ease-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand header with Captain's 4 Gold Stripes */}
        <div className="flex items-center justify-between px-5 pb-5 pt-6">
          <button
            type="button"
            onClick={() => handleSelect('dashboard')}
            className="flex items-center gap-3 text-left focus:outline-none"
          >
            <SkyboundLogo className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-display text-lg font-bold tracking-wider text-white">
                  {t('brand.name')}
                </span>
                <span className="flex items-center gap-[2px]" aria-hidden="true">
                  <span className="h-2.5 w-[2px] rounded-full bg-[#E8BA5A]" />
                  <span className="h-2.5 w-[2px] rounded-full bg-[#E8BA5A]" />
                  <span className="h-2.5 w-[2px] rounded-full bg-[#E8BA5A]" />
                  <span className="h-2.5 w-[2px] rounded-full bg-[#E8BA5A]" />
                </span>
              </div>
              <div className="truncate text-[11px] font-medium text-[#9AC7F2]">
                {t('brand.tagline')}
              </div>
            </div>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('nav.menuClose')}
            className="rounded-lg p-1.5 text-[#9AC7F2] hover:bg-white/10 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2" aria-label="Main navigation">
          {NAV_ITEMS.map(({ id, labelKey, icon: Icon }) => {
            const active = activePage === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleSelect(id)}
                className={`group flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-150 ${
                  active
                    ? 'border border-[#E8BA5A]/30 bg-gradient-to-r from-[#3989D9] to-[#2664A8] text-white shadow-glow'
                    : 'border border-transparent text-[#C5DCF3] hover:bg-white/8 hover:text-white'
                }`}
              >
                <Icon
                  className={`h-[18px] w-[18px] shrink-0 transition-transform duration-150 ${
                    active ? 'text-white' : 'text-[#7AB8F5] group-hover:scale-105 group-hover:text-white'
                  }`}
                />
                <span className="truncate">{t(labelKey)}</span>
                {id === 'tasks' && stats.pendingTasks.length > 0 && (
                  <span
                    className={`ml-auto rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      active ? 'bg-white/20 text-white' : 'bg-[#3989D9]/30 text-[#E9F3FC]'
                    }`}
                  >
                    {stats.pendingTasks.length}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Captain Tarno Profile Card */}
        <div className="space-y-2.5 p-4">
          <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5 backdrop-blur-sm">
            <div className="mb-3 flex items-center gap-3">
              <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl border-2 border-[#E8BA5A]/70">
                <img
                  src="/images/tarno/tarno-suit.jpg"
                  alt={profile.name || 'Tarno'}
                  style={{ objectPosition: 'center 16%' }}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <div className="font-display truncate text-sm font-semibold text-white">
                  {profile.name || 'Tarno'}
                </div>
                <div className="flex items-center justify-between text-[11px] text-[#9AC7F2]">
                  <span className="truncate">{profile.grade}</span>
                  <span className="font-semibold text-[#E8BA5A]">{stats.dailyProgress}%</span>
                </div>
              </div>
            </div>
            <ProgressBar
              value={stats.dailyProgress}
              color="#E8BA5A"
              size="sm"
              className="opacity-95"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              openBirthdayModal();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#E8BA5A]/45 bg-[#E8BA5A]/15 px-3 py-2.5 text-xs font-semibold text-[#E8BA5A] shadow-gold-glow transition hover:bg-[#E8BA5A]/25"
          >
            <Gift className="h-4 w-4" />
            <span>{t('brand.birthdayBtn')}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
