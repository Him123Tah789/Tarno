import { useState, useRef } from 'react';
import {
  User,
  Globe,
  Sun,
  Moon,
  Gift,
  Download,
  Upload,
  Trash2,
  CheckCircle2,
  Database,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import {
  exportAllData,
  importAllData,
  clearAllSkyboundData,
} from '../utils/storage';
import DashboardCard from '../components/DashboardCard';

export default function Settings() {
  const { language, setLanguage, t } = useLanguage();
  const { profile, updateProfile, theme, setTheme, openBirthdayModal } = useApp();

  const [form, setForm] = useState({
    name: profile.name || 'Tarno',
    callsign: profile.callsign || 'Future Captain',
    grade: profile.grade || 'Class 10',
    dreamAircraft: profile.dreamAircraft || 'Boeing 787 Dreamliner',
    homeAirport: profile.homeAirport || 'OSL',
  });

  const [savedNotice, setSavedNotice] = useState(false);
  const [backupNotice, setBackupNotice] = useState({ type: '', text: '' });
  const fileInputRef = useRef(null);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile({
      name: form.name.trim() || 'Tarno',
      callsign: form.callsign.trim() || 'Future Captain',
      grade: form.grade.trim() || 'Class 10',
      dreamAircraft: form.dreamAircraft.trim(),
      homeAirport: (form.homeAirport.trim() || 'OSL').toUpperCase().slice(0, 4),
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleExport = () => {
    const json = exportAllData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `skybound-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setBackupNotice({ type: 'success', text: t('settings.exportSuccess') });
    setTimeout(() => setBackupNotice({ type: '', text: '' }), 3000);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importAllData(String(reader.result));
        setBackupNotice({ type: 'success', text: t('settings.importSuccess') });
        setTimeout(() => window.location.reload(), 900);
      } catch {
        setBackupNotice({ type: 'error', text: t('settings.importError') });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (!window.confirm(t('settings.resetConfirm'))) return;
    clearAllSkyboundData();
    window.location.reload();
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-[#101D32] dark:text-white">
          {t('settings.title')}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t('settings.subtitle')}
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Personal Profile */}
        <DashboardCard
          title={t('settings.profileTitle')}
          subtitle={t('settings.profileSub')}
          icon={User}
          className="lg:col-span-7"
        >
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('settings.nameLabel')}
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('settings.callsignLabel')}
                </label>
                <input
                  type="text"
                  value={form.callsign}
                  onChange={(e) => setForm((f) => ({ ...f, callsign: e.target.value }))}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('settings.gradeLabel')}
                </label>
                <input
                  type="text"
                  value={form.grade}
                  onChange={(e) => setForm((f) => ({ ...f, grade: e.target.value }))}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('settings.homeAirportLabel')}
                </label>
                <input
                  type="text"
                  maxLength={4}
                  value={form.homeAirport}
                  onChange={(e) => setForm((f) => ({ ...f, homeAirport: e.target.value.toUpperCase() }))}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm uppercase text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#173B65] dark:text-[#C5DCF3]">
                  {t('settings.dreamAircraftLabel')}
                </label>
                <input
                  type="text"
                  value={form.dreamAircraft}
                  onChange={(e) => setForm((f) => ({ ...f, dreamAircraft: e.target.value }))}
                  className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2.5 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="submit"
                className="rounded-xl bg-[#3989D9] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#2E78C4]"
              >
                {t('settings.saveProfileBtn')}
              </button>
              {savedNotice && (
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-4 w-4" />
                  {t('settings.profileSaved')}
                </span>
              )}
            </div>
          </form>
        </DashboardCard>

        {/* Right column: Language + Appearance + Birthday */}
        <div className="space-y-6 lg:col-span-5">
          {/* Language */}
          <DashboardCard
            title={t('settings.languageTitle')}
            subtitle={t('settings.languageSub')}
            icon={Globe}
          >
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              <button
                type="button"
                onClick={() => setLanguage('en')}
                className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition ${
                  language === 'en'
                    ? 'border-[#3989D9] bg-[#E9F3FC] dark:bg-[#173B65]/60'
                    : 'border-[#DCE8F5] bg-[#F7FAFE] hover:bg-[#E9F3FC]/60 dark:border-[#1E3354] dark:bg-[#0B1424]'
                }`}
              >
                <div>
                  <div className="font-display text-sm font-semibold text-[#101D32] dark:text-white">
                    {t('settings.englishTitle')} (EN)
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t('settings.englishDesc')}
                  </div>
                </div>
                {language === 'en' && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#3989D9]" />}
              </button>

              <button
                type="button"
                onClick={() => setLanguage('nb')}
                className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition ${
                  language === 'nb'
                    ? 'border-[#3989D9] bg-[#E9F3FC] dark:bg-[#173B65]/60'
                    : 'border-[#DCE8F5] bg-[#F7FAFE] hover:bg-[#E9F3FC]/60 dark:border-[#1E3354] dark:bg-[#0B1424]'
                }`}
              >
                <div>
                  <div className="font-display text-sm font-semibold text-[#101D32] dark:text-white">
                    {t('settings.norwegianTitle')} (NB)
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t('settings.norwegianDesc')}
                  </div>
                </div>
                {language === 'nb' && <CheckCircle2 className="h-5 w-5 shrink-0 text-[#3989D9]" />}
              </button>
            </div>
          </DashboardCard>

          {/* Theme */}
          <DashboardCard
            title={t('settings.appearanceTitle')}
            subtitle={t('settings.appearanceSub')}
            icon={theme === 'dark' ? Moon : Sun}
          >
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setTheme('light')}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                  theme === 'light'
                    ? 'border-[#3989D9] bg-[#E9F3FC]'
                    : 'border-[#DCE8F5] bg-[#F7FAFE] dark:border-[#1E3354] dark:bg-[#0B1424]'
                }`}
              >
                <Sun className="mb-2 h-5 w-5 text-amber-500" />
                <div className="font-display text-sm font-semibold text-[#101D32] dark:text-white">
                  {t('settings.lightMode')}
                </div>
                <div className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                  {t('settings.lightModeDesc')}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTheme('dark')}
                className={`flex flex-col items-start rounded-xl border p-3.5 text-left transition ${
                  theme === 'dark'
                    ? 'border-[#3989D9] bg-[#173B65] text-white'
                    : 'border-[#DCE8F5] bg-[#F7FAFE] dark:border-[#1E3354] dark:bg-[#0B1424]'
                }`}
              >
                <Moon className="mb-2 h-5 w-5 text-[#7AB8F5]" />
                <div
                  className={`font-display text-sm font-semibold ${
                    theme === 'dark' ? 'text-white' : 'text-[#101D32]'
                  }`}
                >
                  {t('settings.darkMode')}
                </div>
                <div
                  className={`mt-0.5 text-[11px] ${
                    theme === 'dark' ? 'text-[#C5DCF3]' : 'text-slate-500'
                  }`}
                >
                  {t('settings.darkModeDesc')}
                </div>
              </button>
            </div>
          </DashboardCard>
        </div>
      </div>

      {/* Birthday Experience + Local Backup */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <DashboardCard
          title={t('settings.birthdayTitle')}
          subtitle={t('settings.birthdaySub')}
          icon={Gift}
        >
          <button
            type="button"
            onClick={openBirthdayModal}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#173B65] to-[#3989D9] px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:opacity-95"
          >
            <Gift className="h-4 w-4" />
            <span>{t('settings.replayBirthdayBtn')}</span>
          </button>
        </DashboardCard>

        <DashboardCard
          title={t('settings.dataTitle')}
          subtitle={t('settings.dataSub')}
          icon={Database}
        >
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-2 rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2 text-xs font-semibold text-[#173B65] hover:bg-[#E9F3FC] dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-[#E9F3FC]"
            >
              <Download className="h-4 w-4" />
              <span>{t('settings.exportBtn')}</span>
            </button>

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-2 rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2 text-xs font-semibold text-[#173B65] hover:bg-[#E9F3FC] dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-[#E9F3FC]"
            >
              <Upload className="h-4 w-4" />
              <span>{t('settings.importBtn')}</span>
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json"
              onChange={handleImport}
              className="hidden"
            />

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300"
            >
              <Trash2 className="h-4 w-4" />
              <span>{t('settings.resetBtn')}</span>
            </button>
          </div>
          {backupNotice.text && (
            <p
              className={`mt-3 text-xs font-semibold ${
                backupNotice.type === 'error'
                  ? 'text-rose-600 dark:text-rose-400'
                  : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {backupNotice.text}
            </p>
          )}
        </DashboardCard>
      </div>
    </div>
  );
}
