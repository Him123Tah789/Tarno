import { useState, useEffect, useRef, useMemo } from 'react';
import {
  Mail,
  ArrowRight,
  Download,
  Gift,
  Sparkles,
  Film,
  Play,
  RotateCcw,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { birthdayVideos } from '../data/aviationContent';
import { CloudShape, GlidingPlane } from './AviationArt';

const BALLOONS = [
  { left: '4%', size: 'w-11 h-14', color: '#E8BA5A', delay: '0s', duration: '17s' },
  { left: '12%', size: 'w-9 h-12', color: '#3989D9', delay: '4s', duration: '20s' },
  { left: '22%', size: 'w-8 h-10', color: '#E9F3FC', delay: '9s', duration: '19s' },
  { left: '78%', size: 'w-9 h-12', color: '#173B65', delay: '2s', duration: '21s' },
  { left: '86%', size: 'w-11 h-14', color: '#E8BA5A', delay: '6s', duration: '18s' },
  { left: '93%', size: 'w-8 h-11', color: '#3989D9', delay: '11s', duration: '22s' },
];

const STARS = [
  { top: '8%', left: '12%', size: 'h-1.5 w-1.5', color: 'bg-[#E8BA5A]', delay: '0s' },
  { top: '14%', left: '28%', size: 'h-1 w-1', color: 'bg-white', delay: '1.1s' },
  { top: '10%', left: '46%', size: 'h-1.5 w-1.5', color: 'bg-[#7AB8F5]', delay: '0.5s' },
  { top: '16%', left: '68%', size: 'h-2 w-2', color: 'bg-[#E8BA5A]', delay: '1.8s' },
  { top: '9%', left: '84%', size: 'h-1 w-1', color: 'bg-[#E9F3FC]', delay: '0.3s' },
  { top: '26%', left: '8%', size: 'h-1 w-1', color: 'bg-[#7AB8F5]', delay: '2.2s' },
  { top: '28%', left: '91%', size: 'h-1.5 w-1.5', color: 'bg-[#E8BA5A]', delay: '1.4s' },
  { top: '42%', left: '16%', size: 'h-1.5 w-1.5', color: 'bg-white', delay: '0.9s' },
  { top: '46%', left: '88%', size: 'h-1 w-1', color: 'bg-[#7AB8F5]', delay: '2.5s' },
  { top: '62%', left: '6%', size: 'h-2 w-2', color: 'bg-[#E8BA5A]', delay: '1.6s' },
  { top: '66%', left: '94%', size: 'h-1.5 w-1.5', color: 'bg-white', delay: '0.7s' },
  { top: '78%', left: '20%', size: 'h-1 w-1', color: 'bg-[#E8BA5A]', delay: '2.1s' },
  { top: '82%', left: '78%', size: 'h-1.5 w-1.5', color: 'bg-[#7AB8F5]', delay: '1.3s' },
  { top: '34%', left: '54%', size: 'h-1 w-1', color: 'bg-white', delay: '2.8s' },
  { top: '54%', left: '34%', size: 'h-1 w-1', color: 'bg-[#E8BA5A]', delay: '0.2s' },
  { top: '72%', left: '62%', size: 'h-1.5 w-1.5', color: 'bg-[#E9F3FC]', delay: '1.9s' },
  { top: '20%', left: '38%', size: 'h-1 w-1', color: 'bg-[#E8BA5A]', delay: '2.4s' },
  { top: '88%', left: '42%', size: 'h-1.5 w-1.5', color: 'bg-[#7AB8F5]', delay: '0.6s' },
];

const CONFETTI_COLORS = ['#E8BA5A', '#F7DA8A', '#3989D9', '#7AB8F5', '#E9F3FC', '#173B65'];

function CelebrationBalloon({ color, className }) {
  return (
    <svg viewBox="0 0 48 76" fill="none" className={className} aria-hidden="true">
      <ellipse cx="24" cy="24" rx="18" ry="22" fill={color} fillOpacity="0.72" />
      <ellipse cx="18" cy="16" rx="5" ry="8" fill="#FFFFFF" fillOpacity="0.28" transform="rotate(-18 18 16)" />
      <path d="M21 46H27L25 50H23L21 46Z" fill={color} fillOpacity="0.85" />
      <path d="M24 50C26 58 20 64 24 75" stroke="#E9F3FC" strokeOpacity="0.35" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

function ConfettiShower({ triggerKey }) {
  const pieces = useMemo(() => {
    if (!triggerKey) return [];
    return Array.from({ length: 36 }, (_, i) => ({
      id: `${triggerKey}-${i}`,
      left: `${(i * 2.8 + (i % 5) * 1.9) % 100}%`,
      delay: `${(i % 12) * 0.08}s`,
      duration: `${2.8 + (i % 7) * 0.28}s`,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      width: i % 3 === 0 ? 'w-3 h-1.5' : 'w-2 h-2.5',
      drift: `${i % 2 === 0 ? 1 : -1}${22 + (i % 6) * 14}px`,
    }));
  }, [triggerKey]);

  if (!triggerKey) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[120] overflow-hidden" aria-hidden="true">
      {pieces.map((p) => (
        <span
          key={p.id}
          className={`absolute -top-4 rounded-sm ${p.width} animate-confetti-fall`}
          style={{
            left: p.left,
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            '--drift': p.drift,
          }}
        />
      ))}
    </div>
  );
}

function CaptainStripes() {
  return (
    <div className="flex items-center gap-1" aria-hidden="true">
      <span className="h-3.5 w-1 rounded-full bg-[#E8BA5A]" />
      <span className="h-3.5 w-1 rounded-full bg-[#E8BA5A]" />
      <span className="h-3.5 w-1 rounded-full bg-[#E8BA5A]" />
      <span className="h-3.5 w-1 rounded-full bg-[#E8BA5A]" />
    </div>
  );
}

export default function BirthdayModal() {
  const { language, setLanguage, t } = useLanguage();
  const { showBirthdayModal, dismissBirthdayModal, profile } = useApp();

  const [unwrapped, setUnwrapped] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState(birthdayVideos[0].id);
  const [confettiKey, setConfettiKey] = useState(0);
  const videoRef = useRef(null);

  // Reset to wrapped gift box whenever reopened
  useEffect(() => {
    if (showBirthdayModal) {
      setUnwrapped(false);
      setActiveVideoId(birthdayVideos[0].id);
    }
  }, [showBirthdayModal]);

  const triggerConfetti = () => {
    setConfettiKey((k) => k + 1);
  };

  const handleUnwrap = () => {
    setUnwrapped(true);
    triggerConfetti();
  };

  const handleDismiss = () => {
    if (videoRef.current) {
      videoRef.current.pause();
    }
    dismissBirthdayModal();
  };

  const handleVideoEnded = () => {
    const idx = birthdayVideos.findIndex((v) => v.id === activeVideoId);
    if (idx >= 0 && idx < birthdayVideos.length - 1) {
      setActiveVideoId(birthdayVideos[idx + 1].id);
    }
  };

  if (!showBirthdayModal) return null;

  const displayName = profile.name || 'Tarno';
  const activeVideo =
    birthdayVideos.find((v) => v.id === activeVideoId) || birthdayVideos[0];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto bg-gradient-to-br from-[#07101E] via-[#101D32] to-[#173B65] p-3 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="birthday-heading"
    >
      {/* Rich animated night-sky celebration backdrop */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        {/* Soft radial gold glow */}
        <div className="absolute left-1/2 top-1/3 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E8BA5A]/8 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 h-[380px] w-[380px] rounded-full bg-[#3989D9]/15 blur-3xl" />

        {/* Gliding aircraft */}
        <div className="absolute left-0 top-[9%] animate-fly-across">
          <GlidingPlane className="h-9 w-20 drop-shadow-[0_4px_16px_rgba(232,186,90,0.4)] sm:h-11 sm:w-24" />
        </div>

        {/* Floating celebration balloons */}
        {BALLOONS.map((b, i) => (
          <div
            key={i}
            className="absolute bottom-0 animate-balloon-rise"
            style={{
              left: b.left,
              animationDelay: b.delay,
              animationDuration: b.duration,
            }}
          >
            <CelebrationBalloon color={b.color} className={b.size} />
          </div>
        ))}

        {/* Drifting clouds */}
        <div className="absolute -left-8 bottom-6 animate-cloud-drift">
          <CloudShape className="h-24 w-56 sm:h-32 sm:w-72" opacity={0.1} />
        </div>
        <div className="absolute right-0 top-12 animate-cloud-drift-slow">
          <CloudShape className="h-20 w-48 sm:h-28 sm:w-64" opacity={0.08} />
        </div>

        {/* Twinkling stars */}
        {STARS.map((s, i) => (
          <span
            key={i}
            className={`absolute rounded-full ${s.size} ${s.color} animate-twinkle`}
            style={{ top: s.top, left: s.left, animationDelay: s.delay }}
          />
        ))}
      </div>

      {/* Confetti burst layer */}
      <ConfettiShower triggerKey={confettiKey} />

      {/* STAGE 1 — Wrapped Birthday Gift Box */}
      {!unwrapped ? (
        <div className="relative z-10 my-auto w-full max-w-xl animate-fade-in-up overflow-hidden rounded-3xl border border-[#E8BA5A]/35 bg-[#0B1526]/88 text-white shadow-2xl backdrop-blur-xl">
          {/* Top bar */}
          <div className="flex items-center justify-between border-b border-white/10 bg-[#091221]/85 px-5 py-3.5">
            <div className="flex items-center gap-2.5">
              <CaptainStripes />
              <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8BA5A]">
                {t('birthday.boardingPass')}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex items-center rounded-xl border border-white/15 bg-white/5 p-0.5">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold transition ${
                    language === 'en' ? 'bg-[#E8BA5A] text-[#091221]' : 'text-[#C5DCF3] hover:text-white'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('nb')}
                  className={`rounded-lg px-2 py-0.5 text-[11px] font-semibold transition ${
                    language === 'nb' ? 'bg-[#E8BA5A] text-[#091221]' : 'text-[#C5DCF3] hover:text-white'
                  }`}
                >
                  NB
                </button>
              </div>
              <button
                type="button"
                onClick={handleDismiss}
                className="text-[11px] font-medium text-[#9AC7F2]/80 transition hover:text-white"
              >
                {t('birthday.skipToDeck')}
              </button>
            </div>
          </div>

          <div className="flex flex-col items-center px-6 py-9 text-center sm:px-10 sm:py-11">
            {/* Tarno's glowing circular portrait */}
            <div className="relative mb-5">
              <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-[#E8BA5A] p-1 shadow-gold-glow sm:h-28 sm:w-28">
                <img
                  src="/images/tarno/tarno-suit.jpg"
                  alt={displayName}
                  style={{ objectPosition: 'center 16%' }}
                  className="h-full w-full rounded-full object-cover"
                />
              </div>
              <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#E8BA5A]/60 bg-[#091221] px-2.5 py-0.5 font-display text-[10px] font-bold tracking-widest text-[#E8BA5A]">
                SKY-10
              </span>
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#E8BA5A]/35 bg-[#E8BA5A]/12 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-[#E8BA5A]">
              <Sparkles className="h-3 w-3" />
              <span>{t('birthday.presentBadge', { name: displayName })}</span>
            </div>

            <h1
              id="birthday-heading"
              className="font-display mt-3 text-2xl font-bold leading-tight text-white sm:text-3xl"
            >
              {t('birthday.unwrapTitle', { name: displayName })}
            </h1>
            <p className="mt-2 max-w-md text-sm text-[#C5DCF3]">
              {t('birthday.unwrapSubtitle')}
            </p>

            {/* Interactive 3D-styled Gift Box */}
            <button
              type="button"
              onClick={handleUnwrap}
              aria-label={t('birthday.unwrapBtn')}
              className="group relative my-8 focus:outline-none"
            >
              <div className="absolute inset-0 -z-10 scale-125 rounded-full bg-[#E8BA5A]/20 blur-2xl transition group-hover:bg-[#E8BA5A]/35" />
              <div className="animate-gift-hover transition-transform duration-300 group-hover:scale-105">
                <svg viewBox="0 0 180 175" className="h-36 w-36 sm:h-44 sm:w-44" aria-hidden="true">
                  {/* Golden Bow */}
                  <path
                    d="M90 54C72 28 46 22 44 38C42 52 72 56 90 54Z"
                    fill="#E8BA5A"
                    stroke="#F7DA8A"
                    strokeWidth="2"
                  />
                  <path
                    d="M90 54C108 28 134 22 136 38C138 52 108 56 90 54Z"
                    fill="#D9A844"
                    stroke="#F7DA8A"
                    strokeWidth="2"
                  />
                  <circle cx="90" cy="54" r="9" fill="#F7DA8A" />
                  {/* Gift Lid */}
                  <rect x="24" y="52" width="132" height="30" rx="8" fill="#173B65" stroke="#E8BA5A" strokeOpacity="0.6" strokeWidth="1.5" />
                  <rect x="78" y="52" width="24" height="30" fill="#E8BA5A" />
                  {/* Gift Body */}
                  <rect x="34" y="80" width="112" height="78" rx="10" fill="#101D32" stroke="#3989D9" strokeOpacity="0.6" strokeWidth="1.5" />
                  {/* Vertical & Horizontal Gold Ribbons */}
                  <rect x="78" y="80" width="24" height="78" fill="#E8BA5A" />
                  <rect x="34" y="109" width="112" height="18" fill="#E8BA5A" fillOpacity="0.92" />
                  {/* Center Sparkle */}
                  <circle cx="90" cy="118" r="14" fill="#0B1526" stroke="#F7DA8A" strokeWidth="2" />
                  <path d="M90 110L93 115L98 118L93 121L90 126L87 121L82 118L87 115L90 110Z" fill="#F7DA8A" />
                </svg>
              </div>
              <Sparkles className="absolute -left-4 top-6 h-5 w-5 text-[#E8BA5A] animate-twinkle" />
              <Sparkles className="absolute -right-4 top-12 h-4 w-4 text-[#7AB8F5] animate-twinkle" />
            </button>

            {/* Shimmer CTA Button */}
            <button
              type="button"
              onClick={handleUnwrap}
              className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-gradient-to-r from-[#E8BA5A] via-[#F2CF7E] to-[#D9A844] px-8 py-3.5 font-display text-base font-bold text-[#091221] shadow-gold-glow transition duration-200 hover:-translate-y-0.5 hover:brightness-105"
            >
              <span
                className="pointer-events-none absolute inset-y-0 left-0 w-1/2 bg-white/35 animate-shimmer-sweep"
                aria-hidden="true"
              />
              <Gift className="h-5 w-5" />
              <span>{t('birthday.unwrapBtn')}</span>
              <Sparkles className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        /* STAGE 2 — Revealed Birthday Present Cinema & Keepsake */
        <div className="relative z-10 my-4 w-full max-w-5xl animate-unwrap-pop overflow-hidden rounded-3xl border border-[#E8BA5A]/35 bg-[#0B1526]/92 text-white shadow-2xl backdrop-blur-xl">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 bg-[#091221]/92 px-4 py-3 sm:px-7">
            <div className="flex items-center gap-3">
              <CaptainStripes />
              <span className="font-display text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E8BA5A]">
                {t('birthday.boardingPass')}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={triggerConfetti}
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#E8BA5A]/40 bg-[#E8BA5A]/15 px-3 py-1.5 text-xs font-semibold text-[#E8BA5A] transition hover:bg-[#E8BA5A]/25"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t('birthday.celebrateAgain')}</span>
              </button>

              <button
                type="button"
                onClick={() => setUnwrapped(false)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#C5DCF3] transition hover:bg-white/15 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">{t('birthday.rewrapBtn')}</span>
              </button>

              <div className="flex items-center rounded-xl border border-white/15 bg-white/5 p-0.5">
                <button
                  type="button"
                  onClick={() => setLanguage('en')}
                  className={`rounded-lg px-2 py-1 text-xs font-semibold transition ${
                    language === 'en' ? 'bg-[#E8BA5A] text-[#091221]' : 'text-[#C5DCF3] hover:text-white'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => setLanguage('nb')}
                  className={`rounded-lg px-2 py-1 text-xs font-semibold transition ${
                    language === 'nb' ? 'bg-[#E8BA5A] text-[#091221]' : 'text-[#C5DCF3] hover:text-white'
                  }`}
                >
                  NB
                </button>
              </div>
            </div>
          </div>

          <div className="space-y-6 p-4 sm:p-7">
            {/* Celebration Header */}
            <div className="text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#3989D9]/40 bg-[#3989D9]/15 px-3.5 py-0.5 text-[11px] font-semibold uppercase tracking-widest text-[#9AC7F2]">
                <Film className="h-3.5 w-3.5 text-[#E8BA5A]" />
                <span>{t('birthday.videoTheaterLabel')}</span>
              </div>
              <h1
                id="birthday-heading"
                className="font-display mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-4xl"
              >
                {t('birthday.title', { name: displayName })}
              </h1>
              <p className="mx-auto mt-1.5 max-w-2xl text-sm text-[#C5DCF3]">
                {t('birthday.subtitle')}
              </p>
            </div>

            {/* Hero Dual-Film Cinema Video Present */}
            <div className="space-y-3 rounded-2xl border border-[#E8BA5A]/35 bg-[#091221]/85 p-3 shadow-gold-glow sm:p-4">
              <div className="flex flex-wrap items-center justify-between gap-2 px-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E8BA5A] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#091221]">
                    <Play className="h-2.5 w-2.5 fill-current" />
                    {t('birthday.nowPlaying')}
                  </span>
                  <span className="font-display text-sm font-semibold text-white">
                    {activeVideo.title[language] || activeVideo.title.en}
                  </span>
                </div>
                <a
                  href={activeVideo.src}
                  download={activeVideo.downloadName}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-semibold text-[#E9F3FC] transition hover:bg-white/15"
                >
                  <Download className="h-3.5 w-3.5 text-[#E8BA5A]" />
                  <span>{t('birthday.downloadVideo')}</span>
                </a>
              </div>

              <div className="overflow-hidden rounded-xl border border-white/10 bg-black">
                <video
                  ref={videoRef}
                  key={activeVideo.src}
                  src={activeVideo.src}
                  controls
                  autoPlay
                  playsInline
                  onEnded={handleVideoEnded}
                  className="aspect-video w-full object-contain"
                />
              </div>

              {/* 2 Sleek Video Switcher Cards */}
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {birthdayVideos.map((vid, idx) => {
                  const active = vid.id === activeVideoId;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => setActiveVideoId(vid.id)}
                      className={`flex items-center justify-between gap-3 rounded-xl border p-3 text-left transition ${
                        active
                          ? 'border-[#E8BA5A] bg-[#E8BA5A]/15 shadow-sm'
                          : 'border-white/10 bg-white/[0.04] hover:border-[#3989D9]/60 hover:bg-white/10'
                      }`}
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl font-display text-xs font-bold ${
                            active
                              ? 'bg-[#E8BA5A] text-[#091221]'
                              : 'bg-[#173B65] text-[#9AC7F2]'
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="font-display truncate text-sm font-semibold text-white">
                            {vid.title[language] || vid.title.en}
                          </div>
                          <div className="truncate text-xs text-[#C5DCF3]/80">
                            {vid.subtitle[language] || vid.subtitle.en}
                          </div>
                        </div>
                      </div>
                      <span className="shrink-0 rounded-md bg-black/40 px-2 py-0.5 text-[11px] font-semibold text-[#E8BA5A]">
                        {vid.duration}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Keepsake Section: Poster + Boarding Pass Letter */}
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="flex flex-col items-center gap-3 md:col-span-5">
                <div className="w-full overflow-hidden rounded-2xl border-2 border-[#E8BA5A]/50 bg-[#091221] shadow-gold-glow">
                  <img
                    src="/images/tarno/birthday-poster.jpg"
                    alt={t('birthday.title', { name: displayName })}
                    className="aspect-square w-full object-cover object-center"
                  />
                </div>
                <a
                  href="/images/tarno/birthday-poster.jpg"
                  download="Happy-Birthday-Captain-Tarno.jpg"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#E8BA5A]/35 bg-[#E8BA5A]/10 px-4 py-2 text-xs font-semibold text-[#E8BA5A] transition hover:bg-[#E8BA5A]/20"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>{t('birthday.downloadPoster')}</span>
                </a>
              </div>

              <div className="space-y-4 md:col-span-7">
                {/* Boarding Pass Strip */}
                <div className="grid grid-cols-3 gap-2 rounded-xl border border-dashed border-white/15 bg-white/5 px-4 py-3 text-left">
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-slate-400">
                      {t('birthday.flightNoLabel')}
                    </div>
                    <div className="font-display text-xs font-bold text-[#E8BA5A] sm:text-sm">
                      {t('birthday.flightNo')}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-slate-400">
                      {t('birthday.seatLabel')}
                    </div>
                    <div className="font-display truncate text-xs font-bold text-white sm:text-sm">
                      {t('birthday.seat')}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] font-semibold tracking-wider text-slate-400">
                      {t('birthday.routeLabel')}
                    </div>
                    <div className="font-display truncate text-xs font-bold text-[#7AB8F5] sm:text-sm">
                      {t('birthday.route')}
                    </div>
                  </div>
                </div>

                {/* Uncle's Letter */}
                <div className="rounded-2xl border border-white/12 bg-white/[0.06] p-5 text-left backdrop-blur-md">
                  <div className="mb-2.5 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#E8BA5A]">
                    <Mail className="h-3.5 w-3.5" />
                    <span>{t('birthday.letterLabel')}</span>
                  </div>
                  <div className="space-y-2.5 text-sm leading-relaxed text-[#E9F3FC]/95">
                    <p className="font-semibold text-white">
                      {t('birthday.letterGreeting', { name: displayName })}
                    </p>
                    <p>{t('birthday.letterParagraph1')}</p>
                    <p>{t('birthday.letterParagraph2')}</p>
                    <p>{t('birthday.letterParagraph3')}</p>
                    <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-white/10 pt-2.5">
                      <span className="text-xs text-[#C5DCF3]">{t('birthday.letterSignoff')}</span>
                      <span className="font-display text-sm font-semibold text-[#E8BA5A]">
                        {t('birthday.letterSignature')}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col items-center gap-2 sm:items-start">
                  <button
                    type="button"
                    onClick={handleDismiss}
                    className="group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl border border-[#E8BA5A]/55 bg-gradient-to-r from-[#3989D9] via-[#2F7BC7] to-[#173B65] px-8 py-3.5 font-display text-base font-semibold text-white shadow-gold-glow transition duration-200 hover:-translate-y-0.5 hover:border-[#E8BA5A] sm:w-auto"
                  >
                    <span>{t('birthday.boardDeckBtn')}</span>
                    <ArrowRight className="h-5 w-5 text-[#E8BA5A] transition-transform group-hover:translate-x-1" />
                  </button>
                  <p className="text-center text-[11px] text-[#9AC7F2]/75 sm:text-left">
                    {t('birthday.replayHint')}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
