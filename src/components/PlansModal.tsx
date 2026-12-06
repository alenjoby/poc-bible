import { ArrowRight, BookMarked, Brain, Check, Eye, RotateCw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MEMORY_VERSES, READING_PLANS } from '../data/readingPlans';
import type { BookData, ReadingMode } from '../types';

const PLANS_STORAGE = 'poc_bible_plan_done_v1';

interface PlansModalProps {
  mode: ReadingMode;
  getBook: (id: number) => Promise<BookData>;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  onJump: (bookId: number, chapter: number, verse?: number) => void;
  onClose: () => void;
}

export function PlansModal({
  mode,
  getBook,
  masteredIds,
  onToggleMastered,
  onJump,
  onClose,
}: PlansModalProps) {
  const [tab, setTab] = useState<'plans' | 'memory'>('plans');
  const [doneMap, setDoneMap] = useState<Record<string, boolean>>(() => {
    try {
      return JSON.parse(localStorage.getItem(PLANS_STORAGE) || '{}');
    } catch {
      return {};
    }
  });

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [verseText, setVerseText] = useState('');

  const isMl = mode === 'ml';
  const currentCard = MEMORY_VERSES[cardIdx];

  useEffect(() => {
    localStorage.setItem(PLANS_STORAGE, JSON.stringify(doneMap));
  }, [doneMap]);

  useEffect(() => {
    if (tab !== 'memory' || !currentCard) return;
    let active = true;
    setRevealed(false);
    setVerseText('');
    getBook(currentCard.bookId)
      .then((b) => {
        if (!active) return;
        const list = isMl ? b.mlChapters : b.enChapters;
        const ch = list.find((c) => c.chapter === currentCard.chapter);
        const v = ch?.verses.find((x) => x.v === currentCard.verse);
        if (v) setVerseText(v.text);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [tab, currentCard, getBook, isMl]);

  const toggleDay = (planId: string, day: number) => {
    const key = `${planId}:${day}`;
    setDoneMap((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const maskedText = verseText
    ? verseText
        .split(' ')
        .map((w, i) => (i % 3 === 1 && w.length > 3 ? '____' : w))
        .join(' ')
    : '...';

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full sm:max-w-xl h-[90dvh] sm:h-[82dvh] rounded-t-3xl sm:rounded-3xl border flex flex-col overflow-hidden shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2">
            <BookMarked className="w-5 h-5" style={{ color: 'var(--accent)' }} />
            <h2 className="font-semibold text-base">
              {isMl ? 'വായനാ പദ്ധതികളും മനഃപാഠവും' : 'Reading Plans & Memory'}
            </h2>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:opacity-80">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex gap-1.5 px-4 sm:px-5 py-2.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <button
            onClick={() => setTab('plans')}
            className="px-3 py-1.5 rounded-full text-xs font-medium transition"
            style={{
              backgroundColor: tab === 'plans' ? 'var(--accent)' : 'var(--bg-surface)',
              color: tab === 'plans' ? '#FFFFFF' : 'var(--text-secondary)',
            }}
          >
            {isMl ? 'വായനാ പദ്ധതികൾ' : 'Reading Plans'}
          </button>
          <button
            onClick={() => setTab('memory')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition"
            style={{
              backgroundColor: tab === 'memory' ? 'var(--accent)' : 'var(--bg-surface)',
              color: tab === 'memory' ? '#FFFFFF' : 'var(--text-secondary)',
            }}
          >
            <Brain className="w-3.5 h-3.5" />
            {isMl ? 'വചന മനഃപാഠം' : 'Verse Memory'}
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
          {tab === 'plans' &&
            READING_PLANS.map((plan) => {
              const completed = plan.days.filter((d) => doneMap[`${plan.id}:${d.day}`]).length;
              return (
                <div
                  key={plan.id}
                  className="p-4 rounded-2xl border space-y-3"
                  style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold text-sm">{isMl ? plan.titleMl : plan.titleEn}</h3>
                      <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                        {completed}/{plan.days.length}
                      </span>
                    </div>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {isMl ? plan.descMl : plan.descEn}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    {plan.days.map((d) => {
                      const isDone = Boolean(doneMap[`${plan.id}:${d.day}`]);
                      return (
                        <div
                          key={d.day}
                          className="flex items-center justify-between gap-2 p-2.5 rounded-xl border"
                          style={{
                            backgroundColor: isDone ? 'var(--accent-soft)' : 'var(--bg-surface)',
                            borderColor: isDone ? 'var(--accent)' : 'var(--border-subtle)',
                          }}
                        >
                          <button
                            onClick={() => toggleDay(plan.id, d.day)}
                            className="w-5 h-5 rounded-md border flex items-center justify-center shrink-0"
                            style={{
                              backgroundColor: isDone ? 'var(--accent)' : 'transparent',
                              borderColor: isDone ? 'var(--accent)' : 'var(--text-muted)',
                              color: '#FFFFFF',
                            }}
                            title="Mark complete"
                          >
                            {isDone && <Check className="w-3.5 h-3.5" />}
                          </button>

                          <button
                            onClick={() => {
                              onJump(d.bookId, d.chapter);
                              onClose();
                            }}
                            className="flex-1 text-left text-xs font-medium truncate hover:opacity-80"
                          >
                            Day {d.day}: {isMl ? d.labelMl : d.labelEn}
                          </button>

                          <button
                            onClick={() => {
                              onJump(d.bookId, d.chapter);
                              onClose();
                            }}
                            className="p-1 opacity-70 hover:opacity-100"
                          >
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

          {tab === 'memory' && currentCard && (
            <div className="space-y-4">
              <div
                className="p-5 rounded-3xl border space-y-4 text-center"
                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
              >
                <div className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                  Card {cardIdx + 1} / {MEMORY_VERSES.length} · {isMl ? currentCard.refMl : currentCard.refEn} · {masteredIds.length}/{MEMORY_VERSES.length} Mastered
                </div>

                <p className={`${isMl ? 'font-ml-noto' : 'font-en-serif'} text-base sm:text-lg leading-relaxed py-4`}>
                  {revealed ? verseText : maskedText}
                </p>

                <div className="flex flex-wrap items-center justify-center gap-2">
                  <button
                    onClick={() => setRevealed((r) => !r)}
                    className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-medium"
                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                  >
                    <Eye className="w-4 h-4" />
                    {revealed ? 'Hide' : 'Reveal'}
                  </button>
                  <button
                    onClick={() => onToggleMastered(currentCard.id)}
                    className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-medium"
                    style={{
                      backgroundColor: masteredIds.includes(currentCard.id) ? 'var(--accent-soft)' : 'var(--bg-surface)',
                      borderColor: masteredIds.includes(currentCard.id) ? 'var(--accent)' : 'var(--border-subtle)',
                      color: masteredIds.includes(currentCard.id) ? 'var(--accent)' : 'var(--text-primary)',
                    }}
                  >
                    <Check className="w-4 h-4" />
                    {masteredIds.includes(currentCard.id) ? 'Mastered' : 'Mark Mastered'}
                  </button>
                  <button
                    onClick={() => setCardIdx((i) => (i + 1) % MEMORY_VERSES.length)}
                    className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-white text-xs font-medium"
                    style={{ backgroundColor: 'var(--accent)' }}
                  >
                    <RotateCw className="w-4 h-4" />
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
