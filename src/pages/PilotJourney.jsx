import { useState } from 'react';
import {
  Compass,
  Plane,
  Sparkles,
  RefreshCw,
  CheckCircle2,
  Circle,
  Plus,
  Trash2,
  BookOpen,
  Gift,
  ChevronDown,
  ChevronUp,
  Pencil,
  X,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { aviationFacts, aviationKnowledgeCards } from '../data/aviationContent';
import DashboardCard from '../components/DashboardCard';
import { ProgressBar } from '../components/ProgressBar';
import { HeroPlaneIllustration } from '../components/AviationArt';
import PhotoGallery from '../components/PhotoGallery';

const JOURNAL_TYPES = ['learned_today', 'discovery', 'future_plan', 'reflection'];

export default function PilotJourney() {
  const { language, t, formatDate } = useLanguage();
  const {
    profile,
    milestones,
    toggleMilestone,
    addMilestone,
    deleteMilestone,
    journal,
    addJournalEntry,
    updateJournalEntry,
    deleteJournalEntry,
    openBirthdayModal,
  } = useApp();

  const [factIdx, setFactIdx] = useState(0);
  const [newMilestone, setNewMilestone] = useState('');
  const [openCards, setOpenCards] = useState({});

  const [journalFormOpen, setJournalFormOpen] = useState(false);
  const [editingEntryId, setEditingEntryId] = useState(null);
  const [entryForm, setEntryForm] = useState({
    title: '',
    content: '',
    type: 'learned_today',
  });
  const [entryError, setEntryError] = useState('');

  const completedMilestones = milestones.filter((m) => m.completed).length;
  const milestonePct =
    milestones.length > 0 ? Math.round((completedMilestones / milestones.length) * 100) : 0;

  const currentFact = aviationFacts[factIdx % aviationFacts.length];

  const handleAddMilestone = (e) => {
    e.preventDefault();
    if (!newMilestone.trim()) return;
    addMilestone(newMilestone);
    setNewMilestone('');
  };

  const toggleCard = (id) => {
    setOpenCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const openNewEntry = () => {
    setEditingEntryId(null);
    setEntryForm({ title: '', content: '', type: 'learned_today' });
    setEntryError('');
    setJournalFormOpen(true);
  };

  const openEditEntry = (entry) => {
    setEditingEntryId(entry.id);
    setEntryForm({
      title: entry.title,
      content: entry.content,
      type: entry.type || 'learned_today',
    });
    setEntryError('');
    setJournalFormOpen(true);
  };

  const handleSaveEntry = (e) => {
    e.preventDefault();
    if (!entryForm.title.trim() || !entryForm.content.trim()) {
      setEntryError(t('common.requiredField'));
      return;
    }
    if (editingEntryId) {
      updateJournalEntry(editingEntryId, {
        title: entryForm.title.trim(),
        content: entryForm.content.trim(),
        type: entryForm.type,
      });
    } else {
      addJournalEntry(entryForm);
    }
    setJournalFormOpen(false);
    setEditingEntryId(null);
    setEntryForm({ title: '', content: '', type: 'learned_today' });
    setEntryError('');
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-[#101D32] dark:text-white">
          {t('pilotJourney.title')}
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          {t('pilotJourney.subtitle')}
        </p>
      </div>

      {/* My Dream Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E8BA5A]/25 bg-gradient-to-br from-[#0B1526] via-[#101D32] to-[#173B65] p-6 text-white shadow-card sm:p-8">
        <div className="pointer-events-none absolute -right-4 bottom-0 hidden opacity-90 md:block">
          <HeroPlaneIllustration className="h-44 w-72" />
        </div>
        <div className="relative z-10 max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-[#E9F3FC]">
            <Plane className="h-3.5 w-3.5 -rotate-45 text-[#7AB8F5]" />
            <span>{t('pilotJourney.dreamBadge')}</span>
          </div>
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            {t('pilotJourney.dreamTitle', { name: profile.name || 'Tarno' })}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#E4F0FC] sm:text-base">
            {t('pilotJourney.dreamBody')}
          </p>
          <p className="mt-3 text-xs text-[#C5DCF3]/90">{t('pilotJourney.disclaimer')}</p>
          <button
            type="button"
            onClick={openBirthdayModal}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/25"
          >
            <Gift className="h-4 w-4 text-[#7AB8F5]" />
            <span>{t('pilotJourney.readLetterBtn')}</span>
          </button>
        </div>
      </section>

      {/* Aviation Fact of the Day */}
      <DashboardCard
        title={t('pilotJourney.factTitle')}
        icon={Sparkles}
        className="bg-gradient-to-r from-[#E9F3FC] to-white dark:from-[#132541] dark:to-[#101D32]"
        action={
          <button
            type="button"
            onClick={() => setFactIdx((prev) => (prev + 1) % aviationFacts.length)}
            className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-[#173B65] shadow-sm hover:bg-[#3989D9] hover:text-white dark:bg-[#173B65] dark:text-[#E9F3FC]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>{t('pilotJourney.nextFact')}</span>
          </button>
        }
      >
        <p className="text-sm leading-relaxed text-[#101D32] dark:text-[#E9F3FC]">
          {currentFact[language] || currentFact.en}
        </p>
      </DashboardCard>

      {/* Tarno's Photo Gallery */}
      <PhotoGallery />

      {/* Pilot Career Roadmap */}
      <DashboardCard
        title={t('pilotJourney.roadmapTitle')}
        subtitle={t('pilotJourney.roadmapSubtitle')}
        icon={Compass}
        action={
          <span className="rounded-full bg-[#E9F3FC] px-3 py-1 text-xs font-semibold text-[#173B65] dark:bg-[#173B65] dark:text-[#9AC7F2]">
            {t('pilotJourney.roadmapProgress', {
              done: completedMilestones,
              total: milestones.length,
            })}
          </span>
        }
      >
        <ProgressBar value={milestonePct} size="md" className="mb-5" />

        <div className="space-y-2.5">
          {milestones.map((ms) => {
            const title = ms.isCustom ? ms.customTitle : t(`pilotJourney.milestones.${ms.key}.title`);
            const desc = ms.isCustom ? ms.customDesc : t(`pilotJourney.milestones.${ms.key}.desc`);
            return (
              <div
                key={ms.id}
                className={`flex items-start gap-3 rounded-xl border p-3.5 transition ${
                  ms.completed
                    ? 'border-emerald-200 bg-emerald-50/60 dark:border-emerald-500/25 dark:bg-emerald-500/10'
                    : 'border-[#E6EFF8] bg-[#F7FAFE] dark:border-[#1E3354] dark:bg-[#0B1424]/50'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleMilestone(ms.id)}
                  className="mt-0.5 shrink-0 focus:outline-none"
                  aria-label={title}
                >
                  {ms.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                  ) : (
                    <Circle className="h-5 w-5 text-slate-300 hover:text-[#3989D9] dark:text-slate-600" />
                  )}
                </button>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3
                      className={`font-display text-sm font-semibold ${
                        ms.completed
                          ? 'text-slate-500 line-through dark:text-slate-400'
                          : 'text-[#101D32] dark:text-white'
                      }`}
                    >
                      {title}
                    </h3>
                    {ms.isCustom && (
                      <span className="rounded-full bg-[#E9F3FC] px-2 py-0.5 text-[10px] font-semibold text-[#173B65] dark:bg-[#173B65] dark:text-[#9AC7F2]">
                        {t('pilotJourney.customBadge')}
                      </span>
                    )}
                  </div>
                  {desc && (
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{desc}</p>
                  )}
                </div>
                {ms.isCustom && (
                  <button
                    type="button"
                    onClick={() => deleteMilestone(ms.id)}
                    className="rounded p-1 text-slate-400 hover:text-rose-500"
                    aria-label={t('common.delete')}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <form onSubmit={handleAddMilestone} className="mt-4 flex flex-col gap-2 sm:flex-row">
          <input
            type="text"
            value={newMilestone}
            onChange={(e) => setNewMilestone(e.target.value)}
            placeholder={t('pilotJourney.addMilestonePlaceholder')}
            className="flex-1 rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2 text-sm text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#101D32] px-4 py-2 text-sm font-semibold text-white hover:bg-[#173B65] dark:bg-[#3989D9]"
          >
            <Plus className="h-4 w-4" />
            <span>{t('pilotJourney.addMilestoneBtn')}</span>
          </button>
        </form>
      </DashboardCard>

      {/* Aircraft & Aviation Knowledge */}
      <div>
        <h2 className="font-display text-lg font-bold text-[#101D32] dark:text-white">
          {t('pilotJourney.knowledgeTitle')}
        </h2>
        <p className="mb-4 text-xs text-slate-500 dark:text-slate-400">
          {t('pilotJourney.knowledgeSubtitle')}
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {aviationKnowledgeCards.map((card) => {
            const expanded = Boolean(openCards[card.id]);
            const bullets = card.details[language] || card.details.en;
            return (
              <div
                key={card.id}
                className="flex flex-col rounded-2xl border border-[#DCE8F5] bg-white p-5 shadow-card transition hover:shadow-card-hover dark:border-[#1E3354] dark:bg-[#101D32]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                    style={{ backgroundColor: card.color }}
                  >
                    {card.badge[language] || card.badge.en}
                  </span>
                  <Plane className="h-4 w-4 -rotate-45 text-slate-300 dark:text-slate-600" />
                </div>
                <h3 className="font-display text-base font-semibold text-[#101D32] dark:text-white">
                  {card.title[language] || card.title.en}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {card.summary[language] || card.summary.en}
                </p>

                {expanded && (
                  <ul className="mt-3 space-y-1.5 rounded-xl bg-[#F4F8FC] p-3 text-xs text-[#173B65] dark:bg-[#0B1424] dark:text-[#C5DCF3]">
                    {bullets.map((line, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-[#3989D9]">•</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <button
                  type="button"
                  onClick={() => toggleCard(card.id)}
                  className="mt-4 inline-flex items-center gap-1 self-start text-xs font-semibold text-[#3989D9] hover:text-[#173B65] dark:hover:text-[#9AC7F2]"
                >
                  <span>{expanded ? t('pilotJourney.showLess') : t('pilotJourney.learnMore')}</span>
                  {expanded ? (
                    <ChevronUp className="h-3.5 w-3.5" />
                  ) : (
                    <ChevronDown className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Personal Aviation Journal */}
      <DashboardCard
        title={t('pilotJourney.journalTitle')}
        subtitle={t('pilotJourney.journalSubtitle')}
        icon={BookOpen}
        action={
          <button
            type="button"
            onClick={openNewEntry}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#3989D9] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#2E78C4]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>{t('pilotJourney.newEntryBtn')}</span>
          </button>
        }
      >
        {journalFormOpen && (
          <form
            onSubmit={handleSaveEntry}
            className="mb-5 space-y-3 rounded-2xl border border-[#DCE8F5] bg-[#F7FAFE] p-4 dark:border-[#1E3354] dark:bg-[#0B1424]"
          >
            <div className="flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {JOURNAL_TYPES.map((tp) => (
                  <button
                    key={tp}
                    type="button"
                    onClick={() => setEntryForm((f) => ({ ...f, type: tp }))}
                    className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
                      entryForm.type === tp
                        ? 'bg-[#3989D9] text-white'
                        : 'bg-white text-[#173B65] hover:bg-[#E9F3FC] dark:bg-[#101D32] dark:text-[#C5DCF3]'
                    }`}
                  >
                    {t(`pilotJourney.journalTypes.${tp}`)}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setJournalFormOpen(false)}
                className="rounded p-1 text-slate-400 hover:text-slate-600"
                aria-label={t('common.close')}
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <input
              type="text"
              value={entryForm.title}
              onChange={(e) => setEntryForm((f) => ({ ...f, title: e.target.value }))}
              placeholder={t('pilotJourney.journalTitlePlaceholder')}
              className="w-full rounded-xl border border-[#DCE8F5] bg-white px-3.5 py-2 text-sm text-[#101D32] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#101D32] dark:text-white"
            />
            <textarea
              rows={3}
              value={entryForm.content}
              onChange={(e) => setEntryForm((f) => ({ ...f, content: e.target.value }))}
              placeholder={t('pilotJourney.journalContentPlaceholder')}
              className="w-full rounded-xl border border-[#DCE8F5] bg-white px-3.5 py-2 text-sm text-[#101D32] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#101D32] dark:text-white"
            />
            {entryError && <p className="text-xs text-rose-500">{entryError}</p>}
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setJournalFormOpen(false)}
                className="rounded-xl border border-[#DCE8F5] px-3.5 py-1.5 text-xs font-semibold text-slate-600 dark:border-[#1E3354] dark:text-slate-300"
              >
                {t('common.cancel')}
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#3989D9] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#2E78C4]"
              >
                {t('common.save')}
              </button>
            </div>
          </form>
        )}

        {journal.length === 0 ? (
          <p className="py-6 text-center text-sm text-slate-500 dark:text-slate-400">
            {t('pilotJourney.journalEmpty')}
          </p>
        ) : (
          <div className="space-y-3">
            {journal.map((entry) => (
              <div
                key={entry.id}
                className="rounded-xl border border-[#E6EFF8] bg-[#F7FAFE] p-4 dark:border-[#1E3354] dark:bg-[#0B1424]/60"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#E9F3FC] px-2.5 py-0.5 text-[10px] font-semibold text-[#173B65] dark:bg-[#173B65] dark:text-[#9AC7F2]">
                        {t(`pilotJourney.journalTypes.${entry.type || 'learned_today'}`)}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {formatDate(entry.date, { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                    </div>
                    <h4 className="font-display mt-1.5 text-base font-semibold text-[#101D32] dark:text-white">
                      {entry.title}
                    </h4>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => openEditEntry(entry)}
                      className="rounded-lg p-1.5 text-slate-400 hover:bg-white hover:text-[#173B65] dark:hover:bg-[#172844]"
                      aria-label={t('common.edit')}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (window.confirm(t('common.confirmDelete'))) deleteJournalEntry(entry.id);
                      }}
                      className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-500/15"
                      aria-label={t('common.delete')}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <p className="mt-2 whitespace-pre-line text-sm text-slate-600 dark:text-slate-300">
                  {entry.content}
                </p>
              </div>
            ))}
          </div>
        )}
      </DashboardCard>
    </div>
  );
}
