import { useState, useMemo, useEffect, useRef } from 'react';
import { Plus, Search, Pin, Trash2, BookOpen, CheckCircle2, Clock } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';

const NOTE_CATEGORIES = [
  'mathematics',
  'physics',
  'chemistry',
  'english',
  'norwegian',
  'school_notes',
  'aviation_knowledge',
  'personal_thoughts',
  'other',
];

export default function Notes() {
  const { t, formatDate } = useLanguage();
  const { notes, addNote, updateNote, deleteNote, togglePinNote } = useApp();

  const [selectedId, setSelectedId] = useState(() => (notes[0] ? notes[0].id : null));
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const [draftTitle, setDraftTitle] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [draftCategory, setDraftCategory] = useState('school_notes');
  const [saveStatus, setSaveStatus] = useState('saved');

  const saveTimerRef = useRef(null);

  const sortedFilteredNotes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return [...notes]
      .filter((n) => {
        if (categoryFilter !== 'all' && n.category !== categoryFilter) return false;
        if (
          q &&
          !(n.title || '').toLowerCase().includes(q) &&
          !(n.content || '').toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
        return (b.updatedAt || '').localeCompare(a.updatedAt || '');
      });
  }, [notes, search, categoryFilter]);

  const activeNote = useMemo(
    () => notes.find((n) => n.id === selectedId) || null,
    [notes, selectedId]
  );

  // Sync draft when switching selected note
  useEffect(() => {
    if (activeNote) {
      setDraftTitle(activeNote.title || '');
      setDraftContent(activeNote.content || '');
      setDraftCategory(activeNote.category || 'school_notes');
      setSaveStatus('saved');
    }
  }, [activeNote?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  // Cleanup timer
  useEffect(() => {
    return () => {
      if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    };
  }, []);

  const scheduleSave = (id, patch) => {
    setSaveStatus('saving');
    if (saveTimerRef.current) clearTimeout(saveTimerRef.current);
    saveTimerRef.current = setTimeout(() => {
      updateNote(id, patch);
      setSaveStatus('saved');
    }, 300);
  };

  const handleNewNote = () => {
    const created = addNote({
      title: '',
      content: '',
      category: categoryFilter === 'all' ? 'school_notes' : categoryFilter,
    });
    setSelectedId(created.id);
    setDraftTitle('');
    setDraftContent('');
    setDraftCategory(created.category);
    setSaveStatus('saved');
  };

  const handleDeleteNote = (id) => {
    if (!window.confirm(t('notes.confirmDelete'))) return;
    deleteNote(id);
    if (selectedId === id) {
      const remaining = sortedFilteredNotes.filter((n) => n.id !== id);
      setSelectedId(remaining[0] ? remaining[0].id : null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold text-[#101D32] dark:text-white">
            {t('notes.title')}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t('notes.subtitle')}
          </p>
        </div>
        <button
          type="button"
          onClick={handleNewNote}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#3989D9] px-4 py-2.5 text-sm font-semibold text-white shadow-card transition hover:bg-[#2E78C4]"
        >
          <Plus className="h-4 w-4" />
          <span>{t('notes.newBtn')}</span>
        </button>
      </div>

      {/* Two-pane notebook */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Note list */}
        <aside className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE8F5] bg-white shadow-card dark:border-[#1E3354] dark:bg-[#101D32] lg:col-span-4 lg:h-[640px]">
          <div className="space-y-2.5 border-b border-[#EEF4FB] p-3.5 dark:border-[#1E3354]">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t('notes.searchPlaceholder')}
                className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] py-2 pl-9 pr-3 text-xs text-[#101D32] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-white"
              />
            </div>

            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3 py-2 text-xs font-medium text-[#173B65] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-[#E9F3FC]"
            >
              <option value="all">{t('common.all')}</option>
              {NOTE_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {t(`notes.categories.${c}`)}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 overflow-y-auto p-2.5 max-h-72 lg:max-h-none">
            {sortedFilteredNotes.length === 0 ? (
              <div className="px-4 py-10 text-center text-xs text-slate-500 dark:text-slate-400">
                {notes.length === 0 ? t('notes.emptyList') : t('common.noResults')}
              </div>
            ) : (
              <ul className="space-y-1.5">
                {sortedFilteredNotes.map((note) => {
                  const active = note.id === selectedId;
                  return (
                    <li key={note.id}>
                      <button
                        type="button"
                        onClick={() => setSelectedId(note.id)}
                        className={`w-full rounded-xl border p-3 text-left transition ${
                          active
                            ? 'border-[#3989D9] bg-[#E9F3FC] dark:bg-[#173B65]/60'
                            : 'border-transparent hover:bg-[#F4F8FC] dark:hover:bg-[#172844]/60'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="truncate font-display text-sm font-semibold text-[#101D32] dark:text-white">
                            {note.title || t('notes.untitled')}
                          </h3>
                          {note.pinned && (
                            <Pin className="h-3.5 w-3.5 shrink-0 fill-[#3989D9] text-[#3989D9]" />
                          )}
                        </div>
                        <p className="mt-1 line-clamp-2 text-xs text-slate-500 dark:text-slate-400">
                          {note.content || '—'}
                        </p>
                        <div className="mt-2 flex items-center justify-between text-[10px] font-medium text-slate-400">
                          <span className="rounded-full bg-white px-2 py-0.5 text-[#173B65] dark:bg-[#0B1424] dark:text-[#9AC7F2]">
                            {t(`notes.categories.${note.category || 'school_notes'}`)}
                          </span>
                          <span>
                            {formatDate(note.updatedAt, { day: 'numeric', month: 'short' })}
                          </span>
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </aside>

        {/* Right: Editor */}
        <section className="flex flex-col overflow-hidden rounded-2xl border border-[#DCE8F5] bg-white shadow-card dark:border-[#1E3354] dark:bg-[#101D32] lg:col-span-8 lg:h-[640px]">
          {!activeNote ? (
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-16 text-center">
              <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E9F3FC] text-[#3989D9] dark:bg-[#173B65]/50">
                <BookOpen className="h-7 w-7" />
              </div>
              <h2 className="font-display text-lg font-semibold text-[#101D32] dark:text-white">
                {t('notes.selectPromptTitle')}
              </h2>
              <p className="mt-1.5 max-w-sm text-sm text-slate-500 dark:text-slate-400">
                {t('notes.selectPromptSub')}
              </p>
              <button
                type="button"
                onClick={handleNewNote}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#3989D9] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#2E78C4]"
              >
                <Plus className="h-4 w-4" />
                <span>{t('notes.newBtn')}</span>
              </button>
            </div>
          ) : (
            <>
              {/* Toolbar */}
              <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[#EEF4FB] px-4 py-3 dark:border-[#1E3354]">
                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={draftCategory}
                    onChange={(e) => {
                      const val = e.target.value;
                      setDraftCategory(val);
                      updateNote(activeNote.id, { category: val });
                    }}
                    className="rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3 py-1.5 text-xs font-semibold text-[#173B65] focus:border-[#3989D9] focus:outline-none dark:border-[#1E3354] dark:bg-[#0B1424] dark:text-[#E9F3FC]"
                  >
                    {NOTE_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {t(`notes.categories.${c}`)}
                      </option>
                    ))}
                  </select>

                  <span
                    className={`inline-flex items-center gap-1 text-xs font-medium ${
                      saveStatus === 'saving'
                        ? 'text-amber-600 dark:text-amber-400'
                        : 'text-emerald-600 dark:text-emerald-400'
                    }`}
                  >
                    {saveStatus === 'saving' ? (
                      <Clock className="h-3.5 w-3.5" />
                    ) : (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    )}
                    <span>
                      {saveStatus === 'saving' ? t('common.saving') : t('common.saved')}
                    </span>
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => togglePinNote(activeNote.id)}
                    className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition ${
                      activeNote.pinned
                        ? 'bg-[#E9F3FC] text-[#3989D9] dark:bg-[#173B65] dark:text-[#7AB8F5]'
                        : 'text-slate-500 hover:bg-[#F4F8FC] dark:text-slate-400 dark:hover:bg-[#172844]'
                    }`}
                    title={activeNote.pinned ? t('notes.unpin') : t('notes.pin')}
                  >
                    <Pin className={`h-3.5 w-3.5 ${activeNote.pinned ? 'fill-current' : ''}`} />
                    <span className="hidden sm:inline">
                      {activeNote.pinned ? t('notes.pinned') : t('notes.pin')}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteNote(activeNote.id)}
                    className="rounded-lg p-1.5 text-rose-500 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-500/15"
                    aria-label={t('common.delete')}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Writing surface */}
              <div className="flex flex-1 flex-col p-5">
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDraftTitle(val);
                    scheduleSave(activeNote.id, {
                      title: val,
                      content: draftContent,
                      category: draftCategory,
                    });
                  }}
                  placeholder={t('notes.titlePlaceholder')}
                  className="font-display mb-3 w-full border-none bg-transparent text-xl font-bold text-[#101D32] placeholder:text-slate-300 focus:outline-none dark:text-white dark:placeholder:text-slate-600 sm:text-2xl"
                />
                <textarea
                  value={draftContent}
                  onChange={(e) => {
                    const val = e.target.value;
                    setDraftContent(val);
                    scheduleSave(activeNote.id, {
                      title: draftTitle,
                      content: val,
                      category: draftCategory,
                    });
                  }}
                  placeholder={t('notes.contentPlaceholder')}
                  className="min-h-[300px] flex-1 resize-none border-none bg-transparent text-sm leading-relaxed text-slate-700 placeholder:text-slate-400 focus:outline-none dark:text-slate-200 dark:placeholder:text-slate-500"
                />
              </div>

              {/* Footer metadata */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EEF4FB] bg-[#F7FAFE] px-5 py-2.5 text-[11px] text-slate-500 dark:border-[#1E3354] dark:bg-[#0B1424]/70 dark:text-slate-400">
                <span>{t('notes.autoSaveHint')}</span>
                <div className="flex items-center gap-3">
                  <span>
                    {t('notes.createdAt')}:{' '}
                    {formatDate(activeNote.createdAt, { day: 'numeric', month: 'short', year: 'numeric' })}
                  </span>
                  <span>
                    {t('notes.updatedAt')}:{' '}
                    {formatDate(activeNote.updatedAt, {
                      day: 'numeric',
                      month: 'short',
                      hour: '2-digit',
                      minute: '2-digit',
                    })}
                  </span>
                </div>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  );
}
