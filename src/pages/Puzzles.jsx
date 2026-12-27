import { useState, useEffect, useCallback, useMemo } from 'react';
import {
  Gamepad2,
  Grid3X3,
  Radio,
  Radar,
  Shuffle,
  Eye,
  EyeOff,
  Hash,
  Trophy,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
  RotateCcw,
  Plane,
  Compass,
  Gauge,
  Wind,
  Cloud,
  Navigation,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  tarnoPhotos,
  natoAlphabet,
  callsignWords,
  cockpitQuizQuestions,
} from '../data/aviationContent';
import { STORAGE_KEYS, loadFromStorage, saveToStorage } from '../utils/storage';
import DashboardCard from '../components/DashboardCard';
import { ProgressBar } from '../components/ProgressBar';

/* ---------- Helpers ---------- */
function formatTimer(seconds) {
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  return `${m}:${s}`;
}

function getNeighbors(index, size) {
  const row = Math.floor(index / size);
  const col = index % size;
  const list = [];
  if (row > 0) list.push(index - size);
  if (row < size - 1) list.push(index + size);
  if (col > 0) list.push(index - 1);
  if (col < size - 1) list.push(index + 1);
  return list;
}

function isBoardSolved(tiles) {
  return tiles.every((val, idx) => val === idx);
}

function createShuffledBoard(size) {
  const total = size * size;
  const tiles = Array.from({ length: total }, (_, i) => i);
  let emptyIdx = total - 1;
  let lastIdx = -1;
  const steps = size === 3 ? 80 : 180;

  for (let i = 0; i < steps; i += 1) {
    const neighbors = getNeighbors(emptyIdx, size).filter((n) => n !== lastIdx);
    const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
    tiles[emptyIdx] = tiles[pick];
    tiles[pick] = total - 1;
    lastIdx = emptyIdx;
    emptyIdx = pick;
  }

  // Ensure it never starts already solved
  if (isBoardSolved(tiles)) {
    const neighbors = getNeighbors(emptyIdx, size);
    const pick = neighbors[0];
    tiles[emptyIdx] = tiles[pick];
    tiles[pick] = total - 1;
  }

  return tiles;
}

const MEMORY_ICON_DEFS = [
  { id: 'plane', icon: Plane, color: '#3989D9' },
  { id: 'compass', icon: Compass, color: '#E8BA5A' },
  { id: 'radar', icon: Radar, color: '#10B981' },
  { id: 'gauge', icon: Gauge, color: '#6366F1' },
  { id: 'wind', icon: Wind, color: '#0EA5E9' },
  { id: 'cloud', icon: Cloud, color: '#9AC7F2' },
  { id: 'navigation', icon: Navigation, color: '#F59E0B' },
  { id: 'trophy', icon: Trophy, color: '#EC4899' },
];

function createMemoryDeck(pairCount) {
  const chosen = MEMORY_ICON_DEFS.slice(0, pairCount);
  const deck = [];
  chosen.forEach((def) => {
    deck.push({ uid: `${def.id}-a`, pairId: def.id, icon: def.icon, color: def.color });
    deck.push({ uid: `${def.id}-b`, pairId: def.id, icon: def.icon, color: def.color });
  });
  for (let i = deck.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const tmp = deck[i];
    deck[i] = deck[j];
    deck[j] = tmp;
  }
  return deck;
}

/* ---------- Game 1: Sliding Photo Puzzle ---------- */
function SlidingPhotoPuzzle({ puzzleStats, onUpdateBest }) {
  const { language, t } = useLanguage();
  const [photoId, setPhotoId] = useState(tarnoPhotos[0].id);
  const [size, setSize] = useState(3);
  const [tiles, setTiles] = useState(() => createShuffledBoard(3));
  const [moves, setMoves] = useState(0);
  const [seconds, setSeconds] = useState(0);
  const [started, setStarted] = useState(false);
  const [solved, setSolved] = useState(false);
  const [peek, setPeek] = useState(false);
  const [showNumbers, setShowNumbers] = useState(false);

  const selectedPhoto = useMemo(
    () => tarnoPhotos.find((p) => p.id === photoId) || tarnoPhotos[0],
    [photoId]
  );

  const bestKey = size === 3 ? 'sliding3Best' : 'sliding4Best';
  const bestMoves = puzzleStats[bestKey];

  const resetBoard = useCallback((nextSize = size) => {
    setTiles(createShuffledBoard(nextSize));
    setMoves(0);
    setSeconds(0);
    setStarted(false);
    setSolved(false);
    setPeek(false);
  }, [size]);

  useEffect(() => {
    if (!started || solved) return;
    const id = setInterval(() => setSeconds((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [started, solved]);

  const tryMoveIndex = useCallback(
    (tileIdx) => {
      if (solved || peek) return;
      const total = size * size;
      const emptyIdx = tiles.indexOf(total - 1);
      const neighbors = getNeighbors(emptyIdx, size);
      if (!neighbors.includes(tileIdx)) return;

      const next = [...tiles];
      next[emptyIdx] = next[tileIdx];
      next[tileIdx] = total - 1;
      const nextMoves = moves + 1;
      setTiles(next);
      setMoves(nextMoves);
      if (!started) setStarted(true);

      if (isBoardSolved(next)) {
        setSolved(true);
        if (!bestMoves || nextMoves < bestMoves) {
          onUpdateBest(bestKey, nextMoves);
        }
      }
    },
    [solved, peek, size, tiles, moves, started, bestMoves, bestKey, onUpdateBest]
  );

  // Keyboard arrow keys
  useEffect(() => {
    const onKeyDown = (e) => {
      if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
      const total = size * size;
      const emptyIdx = tiles.indexOf(total - 1);
      const row = Math.floor(emptyIdx / size);
      const col = emptyIdx % size;
      let targetIdx = -1;
      // Moving the tile INTO the empty slot
      if (e.key === 'ArrowUp' && row < size - 1) targetIdx = emptyIdx + size;
      if (e.key === 'ArrowDown' && row > 0) targetIdx = emptyIdx - size;
      if (e.key === 'ArrowLeft' && col < size - 1) targetIdx = emptyIdx + 1;
      if (e.key === 'ArrowRight' && col > 0) targetIdx = emptyIdx - 1;

      if (targetIdx >= 0) {
        e.preventDefault();
        tryMoveIndex(targetIdx);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [size, tiles, tryMoveIndex]);

  const handleSizeChange = (nextSize) => {
    setSize(nextSize);
    resetBoard(nextSize);
  };

  return (
    <DashboardCard
      title={t('puzzles.sliding.title')}
      subtitle={t('puzzles.sliding.subtitle')}
      icon={Grid3X3}
      action={
        <div className="flex items-center gap-1.5 rounded-xl bg-[#F4F8FC] p-1 dark:bg-[#091221]">
          <button
            type="button"
            onClick={() => handleSizeChange(3)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              size === 3
                ? 'bg-[#101D32] text-white dark:bg-[#E8BA5A] dark:text-[#091221]'
                : 'text-slate-500 hover:text-[#101D32] dark:text-slate-300'
            }`}
          >
            {t('puzzles.sliding.easy')}
          </button>
          <button
            type="button"
            onClick={() => handleSizeChange(4)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              size === 4
                ? 'bg-[#101D32] text-white dark:bg-[#E8BA5A] dark:text-[#091221]'
                : 'text-slate-500 hover:text-[#101D32] dark:text-slate-300'
            }`}
          >
            {t('puzzles.sliding.captain')}
          </button>
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Puzzle Board */}
        <div className="mx-auto w-full max-w-[440px] lg:col-span-6">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl border-2 border-[#E8BA5A]/45 bg-[#091221] p-1.5 shadow-card">
            {peek || solved ? (
              <div className="relative h-full w-full overflow-hidden rounded-xl">
                <img
                  src={selectedPhoto.src}
                  alt={selectedPhoto.caption[language] || selectedPhoto.caption.en}
                  className="h-full w-full object-cover"
                  style={{ objectPosition: selectedPhoto.objectPosition || 'center center' }}
                />
                {solved && (
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091221]/95 via-[#091221]/75 to-transparent p-4 text-center text-white">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E8BA5A] px-3 py-0.5 text-[11px] font-bold text-[#091221]">
                      <Trophy className="h-3.5 w-3.5" />
                      <span>{t('puzzles.sliding.solvedTitle')}</span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#E9F3FC]">
                      {t('puzzles.sliding.solvedSub', {
                        moves,
                        time: formatTimer(seconds),
                      })}
                    </p>
                  </div>
                )}
              </div>
            ) : (
              <div
                className="grid h-full w-full gap-1"
                style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}
              >
                {tiles.map((tileVal, idx) => {
                  const isEmpty = tileVal === size * size - 1;
                  if (isEmpty) {
                    return (
                      <div
                        key={`empty-${idx}`}
                        className="rounded-lg bg-[#101D32]/70 ring-1 ring-inset ring-white/5"
                        aria-hidden="true"
                      />
                    );
                  }
                  const origRow = Math.floor(tileVal / size);
                  const origCol = tileVal % size;
                  const posX = size > 1 ? (origCol / (size - 1)) * 100 : 0;
                  const posY = size > 1 ? (origRow / (size - 1)) * 100 : 0;

                  return (
                    <button
                      key={`tile-${tileVal}`}
                      type="button"
                      onClick={() => tryMoveIndex(idx)}
                      style={{
                        backgroundImage: `url(${selectedPhoto.src})`,
                        backgroundSize: `${size * 100}% ${size * 100}%`,
                        backgroundPosition: `${posX}% ${posY}%`,
                      }}
                      className="relative rounded-lg border border-white/20 transition-transform duration-150 hover:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#E8BA5A]"
                      aria-label={`Tile ${tileVal + 1}`}
                    >
                      {showNumbers && (
                        <span className="absolute left-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-md bg-[#091221]/80 font-display text-[10px] font-bold text-[#E8BA5A]">
                          {tileVal + 1}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Right Controls & Photo Picker */}
        <div className="space-y-5 lg:col-span-6">
          {/* Live Stats */}
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] p-3 text-center dark:border-[#1E3354] dark:bg-[#091221]">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('puzzles.sliding.moves')}
              </div>
              <div className="font-display text-xl font-bold text-[#101D32] dark:text-white">
                {moves}
              </div>
            </div>
            <div className="rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] p-3 text-center dark:border-[#1E3354] dark:bg-[#091221]">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('puzzles.sliding.time')}
              </div>
              <div className="font-display text-xl font-bold text-[#3989D9]">
                {formatTimer(seconds)}
              </div>
            </div>
            <div className="rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] p-3 text-center dark:border-[#1E3354] dark:bg-[#091221]">
              <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                {t('puzzles.sliding.best')}
              </div>
              <div className="font-display text-xl font-bold text-[#E8BA5A]">
                {bestMoves ?? t('puzzles.bestHud.none')}
              </div>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => resetBoard(size)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#3989D9] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2E78C4]"
            >
              <Shuffle className="h-3.5 w-3.5" />
              <span>{solved ? t('puzzles.sliding.playAgain') : t('puzzles.sliding.shuffle')}</span>
            </button>
            <button
              type="button"
              onClick={() => setPeek((p) => !p)}
              disabled={solved}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-3.5 py-2 text-xs font-semibold text-[#173B65] hover:bg-[#E9F3FC] disabled:opacity-50 dark:border-[#1E3354] dark:bg-[#091221] dark:text-[#E9F3FC]"
            >
              {peek ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              <span>{peek ? t('puzzles.sliding.hidePeek') : t('puzzles.sliding.peek')}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowNumbers((n) => !n)}
              className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition ${
                showNumbers
                  ? 'border-[#E8BA5A] bg-[#E8BA5A]/15 text-[#B78926] dark:text-[#E8BA5A]'
                  : 'border-[#DCE8F5] bg-[#F7FAFE] text-[#173B65] dark:border-[#1E3354] dark:bg-[#091221] dark:text-[#E9F3FC]'
              }`}
            >
              <Hash className="h-3.5 w-3.5" />
              <span>{t('puzzles.sliding.showNumbers')}</span>
            </button>
          </div>

          {/* Photo picker strip */}
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
              {t('puzzles.sliding.choosePhoto')}
            </p>
            <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6 lg:grid-cols-3">
              {tarnoPhotos.map((photo) => {
                const active = photo.id === photoId;
                return (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => {
                      setPhotoId(photo.id);
                      resetBoard(size);
                    }}
                    className={`relative aspect-square overflow-hidden rounded-xl border-2 transition ${
                      active
                        ? 'border-[#E8BA5A] shadow-gold-glow'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                    title={photo.caption[language] || photo.caption.en}
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption[language] || photo.caption.en}
                      className="h-full w-full object-cover"
                      style={{ objectPosition: photo.objectPosition || 'center 20%' }}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </DashboardCard>
  );
}

/* ---------- Game 2: Pilot Radio & Cockpit Quiz ---------- */
function RadioAndQuiz({ puzzleStats, onUpdateBest }) {
  const { language, t } = useLanguage();
  const [mode, setMode] = useState('callsign');

  // Callsign Decoder state
  const [wordIdx, setWordIdx] = useState(0);
  const [guess, setGuess] = useState('');
  const [revealedCount, setRevealedCount] = useState(0);
  const [feedback, setFeedback] = useState(''); // 'correct' | 'wrong' | ''
  const [decodedTotal, setDecodedTotal] = useState(0);
  const [showCheatSheet, setShowCheatSheet] = useState(false);

  // Cockpit Quiz state
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [quizDone, setQuizDone] = useState(false);

  const currentWord = callsignWords[wordIdx % callsignWords.length];
  const encodedPills = currentWord.split('').map((ch) => natoAlphabet[ch] || ch);

  const handleCheckWord = (e) => {
    e.preventDefault();
    if (!guess.trim()) return;
    if (guess.trim().toUpperCase() === currentWord) {
      if (feedback !== 'correct') setDecodedTotal((d) => d + 1);
      setFeedback('correct');
    } else {
      setFeedback('wrong');
    }
  };

  const handleRevealHint = () => {
    if (revealedCount >= currentWord.length) return;
    const nextCount = revealedCount + 1;
    setRevealedCount(nextCount);
    setGuess(currentWord.slice(0, nextCount));
    setFeedback('');
  };

  const handleNextWord = () => {
    setWordIdx((prev) => (prev + 1) % callsignWords.length);
    setGuess('');
    setRevealedCount(0);
    setFeedback('');
  };

  // Quiz handlers
  const currentQ = cockpitQuizQuestions[qIdx];
  const options = currentQ.options[language] || currentQ.options.en;

  const handleAnswer = (optIdx) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(optIdx);
    if (optIdx === currentQ.answerIndex) {
      setScore((s) => s + 1);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };

  const handleNextQuestion = () => {
    if (qIdx + 1 >= cockpitQuizQuestions.length) {
      setQuizDone(true);
      if (!puzzleStats.quizBest || score > puzzleStats.quizBest) {
        onUpdateBest('quizBest', score);
      }
      return;
    }
    setQIdx((i) => i + 1);
    setSelectedOpt(null);
  };

  const handleRetryQuiz = () => {
    setQIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setStreak(0);
    setQuizDone(false);
  };

  const rankLabel =
    score >= 9
      ? t('puzzles.radio.rankCaptain')
      : score >= 6
      ? t('puzzles.radio.rankOfficer')
      : t('puzzles.radio.rankCadet');

  return (
    <div className="space-y-4">
      {/* Sub-mode switcher */}
      <div className="flex w-fit rounded-xl border border-[#DCE8F5] bg-white p-1 shadow-sm dark:border-[#1E3354] dark:bg-[#0E192D]">
        <button
          type="button"
          onClick={() => setMode('callsign')}
          className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
            mode === 'callsign'
              ? 'bg-[#101D32] text-white dark:bg-[#E8BA5A] dark:text-[#091221]'
              : 'text-slate-600 hover:text-[#101D32] dark:text-slate-300'
          }`}
        >
          {t('puzzles.radio.modeCallsign')}
        </button>
        <button
          type="button"
          onClick={() => setMode('quiz')}
          className={`rounded-lg px-4 py-1.5 text-xs font-semibold transition ${
            mode === 'quiz'
              ? 'bg-[#101D32] text-white dark:bg-[#E8BA5A] dark:text-[#091221]'
              : 'text-slate-600 hover:text-[#101D32] dark:text-slate-300'
          }`}
        >
          {t('puzzles.radio.modeQuiz')}
        </button>
      </div>

      {mode === 'callsign' ? (
        <DashboardCard
          title={t('puzzles.radio.decoderTitle')}
          subtitle={t('puzzles.radio.decoderSub')}
          icon={Radio}
          action={
            <span className="rounded-full bg-[#E8BA5A]/15 px-3 py-1 text-xs font-semibold text-[#B78926] dark:text-[#E8BA5A]">
              {t('puzzles.radio.solvedCount')}: {decodedTotal}
            </span>
          }
        >
          {/* NATO Pills */}
          <div className="mb-5 flex flex-wrap gap-2">
            {encodedPills.map((word, idx) => (
              <div
                key={`${wordIdx}-${idx}`}
                className="rounded-xl border border-[#3989D9]/35 bg-gradient-to-br from-[#0B1526] to-[#173B65] px-3.5 py-2 font-display text-sm font-semibold text-[#E8BA5A] shadow-sm"
              >
                {word}
              </div>
            ))}
          </div>

          <form onSubmit={handleCheckWord} className="flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              value={guess}
              onChange={(e) => {
                setGuess(e.target.value.toUpperCase());
                setFeedback('');
              }}
              placeholder={t('puzzles.radio.inputPlaceholder')}
              className="flex-1 rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-4 py-2.5 font-display text-sm font-semibold uppercase tracking-widest text-[#101D32] focus:border-[#3989D9] focus:bg-white focus:outline-none dark:border-[#1E3354] dark:bg-[#091221] dark:text-white"
            />
            <button
              type="submit"
              className="rounded-xl bg-[#3989D9] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2E78C4]"
            >
              {t('puzzles.radio.checkBtn')}
            </button>
            <button
              type="button"
              onClick={handleRevealHint}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#E8BA5A]/45 bg-[#E8BA5A]/10 px-4 py-2.5 text-xs font-semibold text-[#B78926] hover:bg-[#E8BA5A]/20 dark:text-[#E8BA5A]"
            >
              <Lightbulb className="h-4 w-4" />
              <span>{t('puzzles.radio.hintBtn')}</span>
            </button>
            <button
              type="button"
              onClick={handleNextWord}
              className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#DCE8F5] bg-[#F7FAFE] px-4 py-2.5 text-xs font-semibold text-[#173B65] hover:bg-[#E9F3FC] dark:border-[#1E3354] dark:bg-[#091221] dark:text-[#E9F3FC]"
            >
              <span>{t('puzzles.radio.nextBtn')}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>

          {feedback === 'correct' && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
              <CheckCircle2 className="h-5 w-5 shrink-0" />
              <span>{t('puzzles.radio.correctMsg', { word: currentWord })}</span>
            </div>
          )}
          {feedback === 'wrong' && (
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 dark:border-rose-500/30 dark:bg-rose-500/15 dark:text-rose-300">
              <XCircle className="h-5 w-5 shrink-0" />
              <span>{t('puzzles.radio.wrongMsg')}</span>
            </div>
          )}

          {/* Collapsible NATO cheat sheet */}
          <div className="mt-5 border-t border-[#EEF4FB] pt-4 dark:border-[#1E3354]">
            <button
              type="button"
              onClick={() => setShowCheatSheet((s) => !s)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3989D9] hover:underline"
            >
              <span>{t('puzzles.radio.cheatSheet')}</span>
              {showCheatSheet ? (
                <ChevronUp className="h-3.5 w-3.5" />
              ) : (
                <ChevronDown className="h-3.5 w-3.5" />
              )}
            </button>
            {showCheatSheet && (
              <div className="mt-3 grid grid-cols-2 gap-1.5 sm:grid-cols-4 md:grid-cols-6">
                {Object.entries(natoAlphabet).map(([letter, code]) => (
                  <div
                    key={letter}
                    className="flex items-center gap-1.5 rounded-lg bg-[#F4F8FC] px-2.5 py-1.5 text-xs dark:bg-[#091221]"
                  >
                    <span className="font-display font-bold text-[#E8BA5A]">{letter}</span>
                    <span className="text-slate-600 dark:text-slate-300">{code}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </DashboardCard>
      ) : (
        <DashboardCard
          title={t('puzzles.radio.quizTitle')}
          subtitle={t('puzzles.radio.quizSub')}
          icon={Trophy}
          action={
            !quizDone && (
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-[#E9F3FC] px-2.5 py-1 text-[#173B65] dark:bg-[#173B65] dark:text-[#9AC7F2]">
                  {t('puzzles.radio.score')}: {score}
                </span>
                <span className="rounded-full bg-[#E8BA5A]/15 px-2.5 py-1 text-[#B78926] dark:text-[#E8BA5A]">
                  {t('puzzles.radio.streak')}: {streak}
                </span>
              </div>
            )
          }
        >
          {quizDone ? (
            <div className="py-6 text-center">
              <div className="mx-auto mb-3 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8BA5A]/20 text-[#E8BA5A] shadow-gold-glow">
                <Trophy className="h-8 w-8" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#101D32] dark:text-white">
                {t('puzzles.radio.quizDoneTitle')}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {t('puzzles.radio.quizDoneScore', {
                  score,
                  total: cockpitQuizQuestions.length,
                })}
              </p>
              <div className="mt-3 inline-flex rounded-full bg-gradient-to-r from-[#101D32] to-[#173B65] px-4 py-1.5 font-display text-sm font-semibold text-[#E8BA5A]">
                {rankLabel}
              </div>
              <div className="mt-6">
                <button
                  type="button"
                  onClick={handleRetryQuiz}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#3989D9] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#2E78C4]"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>{t('puzzles.radio.retryQuiz')}</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-medium text-slate-500 dark:text-slate-400">
                  <span>
                    {t('puzzles.radio.questionOf', {
                      current: qIdx + 1,
                      total: cockpitQuizQuestions.length,
                    })}
                  </span>
                  <span>
                    {Math.round(((qIdx + (selectedOpt !== null ? 1 : 0)) / cockpitQuizQuestions.length) * 100)}%
                  </span>
                </div>
                <ProgressBar
                  value={qIdx + (selectedOpt !== null ? 1 : 0)}
                  max={cockpitQuizQuestions.length}
                  color="#E8BA5A"
                  size="sm"
                />
              </div>

              <h3 className="font-display text-lg font-semibold text-[#101D32] dark:text-white">
                {currentQ.question[language] || currentQ.question.en}
              </h3>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {options.map((opt, idx) => {
                  const answered = selectedOpt !== null;
                  const isCorrect = idx === currentQ.answerIndex;
                  const isPicked = idx === selectedOpt;

                  let style =
                    'border-[#DCE8F5] bg-[#F7FAFE] text-[#101D32] hover:border-[#3989D9] hover:bg-[#E9F3FC] dark:border-[#1E3354] dark:bg-[#091221] dark:text-[#E9F3FC] dark:hover:border-[#3989D9]';
                  if (answered && isCorrect) {
                    style =
                      'border-emerald-400 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-500/20 dark:text-emerald-200';
                  } else if (answered && isPicked && !isCorrect) {
                    style =
                      'border-rose-400 bg-rose-50 text-rose-800 dark:border-rose-500 dark:bg-rose-500/20 dark:text-rose-200';
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleAnswer(idx)}
                      className={`rounded-xl border p-3.5 text-left text-sm font-medium transition ${style}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#DCE8F5] bg-[#F4F8FC] p-4 dark:border-[#1E3354] dark:bg-[#091221] sm:flex-row sm:items-center">
                  <div className="text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                    <span
                      className={`mr-2 font-bold ${
                        selectedOpt === currentQ.answerIndex
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-amber-600 dark:text-amber-400'
                      }`}
                    >
                      {selectedOpt === currentQ.answerIndex
                        ? t('puzzles.radio.correctTag')
                        : t('puzzles.radio.wrongTag')}
                    </span>
                    {currentQ.explanation[language] || currentQ.explanation.en}
                  </div>
                  <button
                    type="button"
                    onClick={handleNextQuestion}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#3989D9] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2E78C4]"
                  >
                    <span>
                      {qIdx + 1 >= cockpitQuizQuestions.length
                        ? t('puzzles.radio.finishQuiz')
                        : t('puzzles.radio.nextQuestion')}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
            </div>
          )}
        </DashboardCard>
      )}
    </div>
  );
}

/* ---------- Game 3: Radar Memory Match ---------- */
function RadarMemoryMatch({ puzzleStats, onUpdateBest }) {
  const { t } = useLanguage();
  const [pairCount, setPairCount] = useState(6);
  const [deck, setDeck] = useState(() => createMemoryDeck(6));
  const [flipped, setFlipped] = useState([]);
  const [matched, setMatched] = useState([]);
  const [moves, setMoves] = useState(0);
  const [locked, setLocked] = useState(false);

  const bestKey = pairCount === 6 ? 'memory6Best' : 'memory8Best';
  const bestMoves = puzzleStats[bestKey];
  const won = matched.length === pairCount;

  const restart = (nextPairs = pairCount) => {
    setPairCount(nextPairs);
    setDeck(createMemoryDeck(nextPairs));
    setFlipped([]);
    setMatched([]);
    setMoves(0);
    setLocked(false);
  };

  const handleFlip = (uid, pairId) => {
    if (locked || flipped.includes(uid) || matched.includes(pairId)) return;
    const nextFlipped = [...flipped, uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [firstUid, secondUid] = nextFlipped;
      const firstCard = deck.find((c) => c.uid === firstUid);
      const secondCard = deck.find((c) => c.uid === secondUid);

      if (firstCard && secondCard && firstCard.pairId === secondCard.pairId) {
        const nextMatched = [...matched, firstCard.pairId];
        setMatched(nextMatched);
        setFlipped([]);
        if (nextMatched.length === pairCount && (!bestMoves || nextMoves < bestMoves)) {
          onUpdateBest(bestKey, nextMoves);
        }
      } else {
        setLocked(true);
        setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 700);
      }
    }
  };

  return (
    <DashboardCard
      title={t('puzzles.memory.title')}
      subtitle={t('puzzles.memory.subtitle')}
      icon={Radar}
      action={
        <div className="flex items-center gap-1.5 rounded-xl bg-[#F4F8FC] p-1 dark:bg-[#091221]">
          <button
            type="button"
            onClick={() => restart(6)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              pairCount === 6
                ? 'bg-[#101D32] text-white dark:bg-[#E8BA5A] dark:text-[#091221]'
                : 'text-slate-500 dark:text-slate-300'
            }`}
          >
            {t('puzzles.memory.easy')}
          </button>
          <button
            type="button"
            onClick={() => restart(8)}
            className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition ${
              pairCount === 8
                ? 'bg-[#101D32] text-white dark:bg-[#E8BA5A] dark:text-[#091221]'
                : 'text-slate-500 dark:text-slate-300'
            }`}
          >
            {t('puzzles.memory.hard')}
          </button>
        </div>
      }
    >
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs font-semibold">
          <span className="rounded-xl bg-[#F4F8FC] px-3 py-1.5 text-[#101D32] dark:bg-[#091221] dark:text-white">
            {t('puzzles.memory.moves')}: {moves}
          </span>
          <span className="rounded-xl bg-[#E9F3FC] px-3 py-1.5 text-[#173B65] dark:bg-[#173B65] dark:text-[#9AC7F2]">
            {t('puzzles.memory.pairs')}: {matched.length}/{pairCount}
          </span>
          <span className="rounded-xl bg-[#E8BA5A]/15 px-3 py-1.5 text-[#B78926] dark:text-[#E8BA5A]">
            {t('puzzles.memory.best')}: {bestMoves ?? t('puzzles.bestHud.none')}
          </span>
        </div>
        <button
          type="button"
          onClick={() => restart(pairCount)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#3989D9] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#2E78C4]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          <span>{t('puzzles.memory.restart')}</span>
        </button>
      </div>

      {won && (
        <div className="mb-5 flex items-center justify-between gap-3 rounded-2xl border border-[#E8BA5A]/50 bg-[#E8BA5A]/15 px-4 py-3 text-sm font-semibold text-[#101D32] dark:text-[#E8BA5A]">
          <div className="flex items-center gap-2">
            <Trophy className="h-5 w-5 shrink-0" />
            <span>
              {t('puzzles.memory.wonTitle')} — {t('puzzles.memory.wonSub', { moves })}
            </span>
          </div>
          <button
            type="button"
            onClick={() => restart(pairCount)}
            className="shrink-0 rounded-lg bg-[#E8BA5A] px-3 py-1 text-xs font-bold text-[#091221]"
          >
            {t('puzzles.sliding.playAgain')}
          </button>
        </div>
      )}

      <div className="mx-auto grid max-w-xl grid-cols-4 gap-3">
        {deck.map((card) => {
          const isMatched = matched.includes(card.pairId);
          const isOpen = isMatched || flipped.includes(card.uid);
          const Icon = card.icon;

          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleFlip(card.uid, card.pairId)}
              className={`flex aspect-square items-center justify-center rounded-2xl border-2 transition-all duration-200 ${
                isMatched
                  ? 'border-emerald-400/70 bg-emerald-500/15 shadow-sm'
                  : isOpen
                  ? 'border-[#3989D9] bg-[#101D32] shadow-glow dark:bg-[#173B65]'
                  : 'border-[#E8BA5A]/30 bg-gradient-to-br from-[#0B1526] to-[#173B65] hover:-translate-y-0.5 hover:border-[#E8BA5A]'
              }`}
              aria-label={isOpen ? card.pairId : 'Card'}
            >
              {isOpen ? (
                <Icon className="h-8 w-8 sm:h-9 sm:w-9" style={{ color: card.color }} />
              ) : (
                <span className="font-display text-xs font-bold tracking-widest text-[#E8BA5A]/80">
                  SKY-10
                </span>
              )}
            </button>
          );
        })}
      </div>
    </DashboardCard>
  );
}

/* ---------- Main Puzzles Page ---------- */
export default function Puzzles() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState('sliding');
  const [puzzleStats, setPuzzleStats] = useState(() =>
    loadFromStorage(STORAGE_KEYS.PUZZLE_STATS, {
      sliding3Best: null,
      sliding4Best: null,
      quizBest: null,
      memory6Best: null,
      memory8Best: null,
    })
  );

  const handleUpdateBest = useCallback((key, value) => {
    setPuzzleStats((prev) => {
      const next = { ...prev, [key]: value };
      saveToStorage(STORAGE_KEYS.PUZZLE_STATS, next);
      return next;
    });
  }, []);

  const tabs = [
    { id: 'sliding', labelKey: 'puzzles.tabs.sliding', icon: Grid3X3 },
    { id: 'radio', labelKey: 'puzzles.tabs.radio', icon: Radio },
    { id: 'memory', labelKey: 'puzzles.tabs.memory', icon: Radar },
  ];

  const bestMemory = useMemo(() => {
    const vals = [puzzleStats.memory6Best, puzzleStats.memory8Best].filter(
      (v) => typeof v === 'number'
    );
    return vals.length ? Math.min(...vals) : null;
  }, [puzzleStats.memory6Best, puzzleStats.memory8Best]);

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-1 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#E8BA5A]">
            <Gamepad2 className="h-4 w-4" />
            <span>SKY-10</span>
          </div>
          <h1 className="font-display text-2xl font-bold text-[#101D32] dark:text-white">
            {t('puzzles.title')}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {t('puzzles.subtitle')}
          </p>
        </div>

        {/* Best Scores HUD */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          <div className="rounded-xl border border-[#DCE8F5] bg-white px-3 py-2 text-center shadow-sm dark:border-[#1E3354] dark:bg-[#0E192D]">
            <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              {t('puzzles.bestHud.sliding3')}
            </div>
            <div className="font-display text-sm font-bold text-[#E8BA5A]">
              {puzzleStats.sliding3Best ?? t('puzzles.bestHud.none')}
            </div>
          </div>
          <div className="rounded-xl border border-[#DCE8F5] bg-white px-3 py-2 text-center shadow-sm dark:border-[#1E3354] dark:bg-[#0E192D]">
            <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              {t('puzzles.bestHud.sliding4')}
            </div>
            <div className="font-display text-sm font-bold text-[#E8BA5A]">
              {puzzleStats.sliding4Best ?? t('puzzles.bestHud.none')}
            </div>
          </div>
          <div className="rounded-xl border border-[#DCE8F5] bg-white px-3 py-2 text-center shadow-sm dark:border-[#1E3354] dark:bg-[#0E192D]">
            <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              {t('puzzles.bestHud.quizBest')}
            </div>
            <div className="font-display text-sm font-bold text-[#3989D9]">
              {puzzleStats.quizBest !== null
                ? `${puzzleStats.quizBest}/${cockpitQuizQuestions.length}`
                : t('puzzles.bestHud.none')}
            </div>
          </div>
          <div className="rounded-xl border border-[#DCE8F5] bg-white px-3 py-2 text-center shadow-sm dark:border-[#1E3354] dark:bg-[#0E192D]">
            <div className="text-[10px] font-medium text-slate-500 dark:text-slate-400">
              {t('puzzles.bestHud.memoryBest')}
            </div>
            <div className="font-display text-sm font-bold text-emerald-500">
              {bestMemory ?? t('puzzles.bestHud.none')}
            </div>
          </div>
        </div>
      </div>

      {/* 3-Tab Selector */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-[#DCE8F5] bg-white p-1.5 shadow-card dark:border-[#1E3354] dark:bg-[#0E192D]">
        {tabs.map(({ id, labelKey, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex flex-1 min-w-[130px] items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                active
                  ? 'bg-gradient-to-r from-[#101D32] to-[#173B65] text-[#E8BA5A] shadow-sm dark:from-[#3989D9] dark:to-[#2664A8] dark:text-white'
                  : 'text-slate-600 hover:bg-[#F4F8FC] dark:text-slate-300 dark:hover:bg-[#172844]'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{t(labelKey)}</span>
            </button>
          );
        })}
      </div>

      {/* Active Mini-Game */}
      {activeTab === 'sliding' && (
        <SlidingPhotoPuzzle puzzleStats={puzzleStats} onUpdateBest={handleUpdateBest} />
      )}
      {activeTab === 'radio' && (
        <RadioAndQuiz puzzleStats={puzzleStats} onUpdateBest={handleUpdateBest} />
      )}
      {activeTab === 'memory' && (
        <RadarMemoryMatch puzzleStats={puzzleStats} onUpdateBest={handleUpdateBest} />
      )}
    </div>
  );
}
