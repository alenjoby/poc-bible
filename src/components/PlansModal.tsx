import { ArrowRight, BellRing, BookMarked, Brain, Check, Eye, Headphones, Play, RotateCw, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { MEMORY_VERSES, READING_PLANS } from '../data/readingPlans';
import type { BookData, BookJourney, BookMeta, PlanProgressState, ReadingMode, ThemeId } from '../types';
import { getBookJourneyNextStep } from '../utils/notificationEngine';
import { BlushPlanNotebookSvg } from './BlushJournalSvgs';
import { MatchaHerbariumBookSvg } from './MatchaSageSvgs';
import { OxfordCodexBookSvg } from './OxfordNavySvgs';

interface PlansModalProps {
  books: BookMeta[];
  mode: ReadingMode;
  theme?: ThemeId;
  currentBookId: number;
  currentChapter: number;
  getBook: (id: number) => Promise<BookData>;
  planProgress: PlanProgressState;
  bookJourney: BookJourney | null;
  onStartBookJourney: (bookId: number, chapter: number) => void;
  onJumpToChapter: (bookId: number, chapter: number) => void;
  onSetActivePlan: (planId: string | null) => void;
  onTogglePlanChapter: (planId: string, day: number, bookId: number, chapter: number, done: boolean) => void;
  onOpenPlanChapter: (planId: string, day: number, bookId: number, chapter: number, autoListen?: boolean) => void;
  masteredIds: string[];
  onToggleMastered: (id: string) => void;
  onClose: () => void;
}

export function PlansModal({
  books,
  mode,
  theme = 'paper',
  currentBookId,
  currentChapter,
  getBook,
  planProgress,
  bookJourney,
  onStartBookJourney,
  onJumpToChapter,
  onSetActivePlan,
  onTogglePlanChapter,
  onOpenPlanChapter,
  masteredIds,
  onToggleMastered,
  onClose,
}: PlansModalProps) {
  const [tab, setTab] = useState<'plans' | 'memory'>('plans');
  const [expandedPlanId, setExpandedPlanId] = useState<string | null>(planProgress.activePlanId);

  const [cardIdx, setCardIdx] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [verseText, setVerseText] = useState('');

  const isMl = mode === 'ml';
  const currentCard = MEMORY_VERSES[cardIdx];

  const builtPlans = useMemo(() => {
    return READING_PLANS.map((p) => {
      const days = p.buildDays(books);
      let completedDaysCount = 0;
      let nextDay = days[0];
      let nextChapter = days[0]?.chapters[0];
      let foundNext = false;

      for (const d of days) {
        const allChDone = d.chapters.every(
          (ch) => planProgress.completedChapters[`${p.id}:${d.day}:${ch.bookId}:${ch.chapter}`]
        );
        if (allChDone) {
          completedDaysCount++;
        } else if (!foundNext) {
          foundNext = true;
          nextDay = d;
          nextChapter =
            d.chapters.find(
              (ch) => !planProgress.completedChapters[`${p.id}:${d.day}:${ch.bookId}:${ch.chapter}`]
            ) ?? d.chapters[0];
        }
      }

      const pct = days.length > 0 ? Math.round((completedDaysCount / days.length) * 100) : 0;
      return { plan: p, days, completedDaysCount, nextDay, nextChapter, pct };
    });
  }, [books, planProgress.completedChapters]);

  const activeBuilt = builtPlans.find((b) => b.plan.id === planProgress.activePlanId) ?? null;
  const activeBookStep = useMemo(
    () => getBookJourneyNextStep(bookJourney, books, mode),
    [bookJourney, books, mode]
  );
  const currentMeta = useMemo(
    () => books.find((b) => b.id === currentBookId) ?? null,
    [books, currentBookId]
  );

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

  const maskedText = verseText
    ? verseText
        .split(' ')
        .map((w, i) => (i % 3 === 1 && w.length > 3 ? '____' : w))
        .join(' ')
    : '...';

  return (
    <div
      onClick={onClose}
      className="modal-backdrop fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-xs p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="modal-sheet w-full sm:max-w-xl md:max-w-2xl h-[90dvh] sm:h-[82dvh] rounded-t-3xl sm:rounded-3xl border flex flex-col overflow-hidden shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-canvas)',
          color: 'var(--text-primary)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex items-center justify-between px-4 sm:px-5 py-3.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
          <div className="flex items-center gap-2">
            {theme === 'blush' ? (
              <BlushPlanNotebookSvg className="w-6 h-6 shrink-0" />
            ) : theme === 'matcha' ? (
              <MatchaHerbariumBookSvg className="w-6 h-6 shrink-0" />
            ) : theme === 'oxford' ? (
              <OxfordCodexBookSvg className="w-6 h-6 shrink-0" />
            ) : (
              <BookMarked className="w-5 h-5" style={{ color: 'var(--accent)' }} />
            )}
            <h2
              className={`font-semibold text-base ${
                theme === 'blush' && !isMl
                  ? 'blush-heading-en text-2xl'
                  : theme === 'matcha' && !isMl
                    ? 'matcha-heading-en text-lg'
                    : theme === 'oxford' && !isMl
                      ? 'oxford-heading-en text-xl'
                      : ''
              }`}
            >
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
          {tab === 'plans' && (
            <>
              {/* Active Plan Dashboard Hero */}
              {activeBuilt && activeBuilt.nextDay && activeBuilt.nextChapter && (
                <div
                  className="p-4 rounded-2xl border space-y-3 shadow-xs"
                  style={{
                    backgroundColor: 'var(--bg-daily)',
                    borderColor: 'var(--accent)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                      {isMl ? 'സജീവ പദ്ധതി · തുടരുക' : 'Active Plan · Where You Left Off'}
                    </span>
                    <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
                      Day {activeBuilt.nextDay.day} / {activeBuilt.days.length} · {activeBuilt.pct}%
                    </span>
                  </div>

                  <div>
                    <h3 className="font-semibold text-base">
                      {isMl ? activeBuilt.plan.titleMl : activeBuilt.plan.titleEn}
                    </h3>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                      {isMl
                        ? `ഇന്നത്തെ വായന (Day ${activeBuilt.nextDay.day}): ${activeBuilt.nextDay.titleMl}`
                        : `Today's Reading (Day ${activeBuilt.nextDay.day}): ${activeBuilt.nextDay.titleEn}`}
                    </p>
                  </div>

                  <div className="w-full h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-canvas)' }}>
                    <div
                      className="h-full transition-all duration-300 rounded-full"
                      style={{ width: `${Math.max(4, activeBuilt.pct)}%`, backgroundColor: 'var(--accent)' }}
                    />
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      onClick={() => {
                        onOpenPlanChapter(
                          activeBuilt.plan.id,
                          activeBuilt.nextDay!.day,
                          activeBuilt.nextChapter!.bookId,
                          activeBuilt.nextChapter!.chapter,
                          false
                        );
                        onClose();
                      }}
                      className="flex-1 min-w-[140px] py-2.5 px-3 rounded-xl text-white text-xs font-semibold flex items-center justify-center gap-1.5"
                      style={{ backgroundColor: 'var(--accent)' }}
                    >
                      <Play className="w-3.5 h-3.5" />
                      {isMl ? 'വായന തുടരുക' : 'Continue Reading'}
                    </button>
                    <button
                      onClick={() => {
                        onOpenPlanChapter(
                          activeBuilt.plan.id,
                          activeBuilt.nextDay!.day,
                          activeBuilt.nextChapter!.bookId,
                          activeBuilt.nextChapter!.chapter,
                          true
                        );
                        onClose();
                      }}
                      className="flex-1 min-w-[140px] py-2.5 px-3 rounded-xl border text-xs font-semibold flex items-center justify-center gap-1.5"
                      style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                    >
                      <Headphones className="w-3.5 h-3.5" style={{ color: 'var(--accent)' }} />
                      {isMl ? 'ഇന്നത്തെ ഭാഗം കേൾക്കുക' : 'Listen to Today'}
                    </button>
                  </div>
                </div>
              )}

              {/* Active Book Journey (Read Until Finished) */}
              {(activeBookStep || currentMeta) && (
                <div
                  className="p-3.5 rounded-2xl border flex flex-wrap items-center justify-between gap-3"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    borderColor: activeBookStep ? 'var(--accent)' : 'var(--border-subtle)',
                  }}
                >
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
                      <BellRing className="w-3 h-3" />
                      {activeBookStep
                        ? isMl
                          ? 'പുസ്തക യാത്ര · ദിവസേനയുള്ള ഓർമ്മപ്പെടുത്തൽ'
                          : 'Active Book Journey · Daily Reminder'
                        : isMl
                          ? 'ഇപ്പോഴത്തെ പുസ്തകം പിന്തുടരുക'
                          : 'Track Current Book Until Finished'}
                    </div>
                    {activeBookStep ? (
                      <div className="text-xs font-medium mt-0.5">
                        {isMl ? activeBookStep.book.mlName : activeBookStep.book.enName} · {activeBookStep.doneCount}/{activeBookStep.totalChapters} ch ({activeBookStep.leftCount} left)
                      </div>
                    ) : currentMeta ? (
                      <div className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                        {isMl ? currentMeta.mlName : currentMeta.enName} ({isMl ? currentMeta.chaptersMl : currentMeta.chaptersEn} chapters)
                      </div>
                    ) : null}
                  </div>

                  {activeBookStep ? (
                    <button
                      onClick={() => {
                        onJumpToChapter(activeBookStep.book.id, activeBookStep.nextChapter);
                        onClose();
                      }}
                      className="px-3 py-1.5 rounded-xl text-white text-xs font-semibold shrink-0"
                      style={{ backgroundColor: 'var(--accent)' }}
                    >
                      {isMl ? `അധ്യായം ${activeBookStep.nextChapter}` : `Continue Ch ${activeBookStep.nextChapter}`}
                    </button>
                  ) : currentMeta ? (
                    <button
                      onClick={() => onStartBookJourney(currentMeta.id, currentChapter)}
                      className="px-3 py-1.5 rounded-xl border text-xs font-semibold shrink-0"
                      style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--accent)', color: 'var(--accent)' }}
                    >
                      {isMl ? 'യാത്ര ആരംഭിക്കുക' : 'Start Book Journey'}
                    </button>
                  ) : null}
                </div>
              )}

              {/* Plan Catalog */}
              <div className="space-y-3">
                {builtPlans.map(({ plan, days, completedDaysCount, nextDay, nextChapter, pct }) => {
                  const isActive = planProgress.activePlanId === plan.id;
                  const isExpanded = expandedPlanId === plan.id;

                  return (
                    <div
                      key={plan.id}
                      className="p-4 rounded-2xl border space-y-3"
                      style={{
                        backgroundColor: 'var(--bg-elevated)',
                        borderColor: isActive ? 'var(--accent)' : 'var(--border-subtle)',
                      }}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-sm">
                            {isMl ? plan.titleMl : plan.titleEn}
                          </h3>
                          <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                            {isMl ? plan.descMl : plan.descEn}
                          </p>
                        </div>
                        <span className="text-xs font-semibold shrink-0" style={{ color: 'var(--accent)' }}>
                          {completedDaysCount}/{days.length}d ({pct}%)
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => {
                            onSetActivePlan(plan.id);
                            if (nextDay && nextChapter) {
                              onOpenPlanChapter(plan.id, nextDay.day, nextChapter.bookId, nextChapter.chapter, false);
                              onClose();
                            }
                          }}
                          className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-white"
                          style={{ backgroundColor: 'var(--accent)' }}
                        >
                          {isActive
                            ? isMl ? 'തുടരുക' : 'Resume'
                            : completedDaysCount > 0
                              ? isMl ? 'വീണ്ടും തുടങ്ങുക' : 'Resume Plan'
                              : isMl ? 'ആരംഭിക്കുക' : 'Start Plan'}
                        </button>
                        <button
                          onClick={() => setExpandedPlanId(isExpanded ? null : plan.id)}
                          className="px-3 py-1.5 rounded-full border text-xs font-medium"
                          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                        >
                          {isExpanded ? (isMl ? 'ദിവസങ്ങൾ മറയ്ക്കുക' : 'Hide Days') : isMl ? 'ദിവസങ്ങൾ കാണുക' : 'View Days'}
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="space-y-1.5 max-h-60 overflow-y-auto pt-1 pr-1">
                          {days.map((d) => {
                            const allDone = d.chapters.every(
                              (ch) => planProgress.completedChapters[`${plan.id}:${d.day}:${ch.bookId}:${ch.chapter}`]
                            );
                            return (
                              <div
                                key={d.day}
                                className="flex items-center justify-between gap-2 p-2.5 rounded-xl border"
                                style={{
                                  backgroundColor: allDone ? 'var(--accent-soft)' : 'var(--bg-surface)',
                                  borderColor: allDone ? 'var(--accent)' : 'var(--border-subtle)',
                                }}
                              >
                                <button
                                  onClick={() =>
                                    d.chapters.forEach((ch) =>
                                      onTogglePlanChapter(plan.id, d.day, ch.bookId, ch.chapter, !allDone)
                                    )
                                  }
                                  className="w-5 h-5 rounded-md border flex items-center justify-center shrink-0"
                                  style={{
                                    backgroundColor: allDone ? 'var(--accent)' : 'transparent',
                                    borderColor: allDone ? 'var(--accent)' : 'var(--text-muted)',
                                    color: '#FFFFFF',
                                  }}
                                  title="Mark day complete"
                                >
                                  {allDone && <Check className="w-3.5 h-3.5" />}
                                </button>

                                <button
                                  onClick={() => {
                                    onSetActivePlan(plan.id);
                                    const first = d.chapters[0];
                                    if (first) {
                                      onOpenPlanChapter(plan.id, d.day, first.bookId, first.chapter, false);
                                      onClose();
                                    }
                                  }}
                                  className="flex-1 text-left text-xs font-medium truncate hover:opacity-80"
                                >
                                  Day {d.day}: {isMl ? d.titleMl : d.titleEn}
                                </button>

                                <button
                                  onClick={() => {
                                    onSetActivePlan(plan.id);
                                    const first = d.chapters[0];
                                    if (first) {
                                      onOpenPlanChapter(plan.id, d.day, first.bookId, first.chapter, false);
                                      onClose();
                                    }
                                  }}
                                  className="p-1 opacity-70 hover:opacity-100"
                                >
                                  <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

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
