export type Testament = 'OT' | 'DC' | 'NT';

export interface BookMeta {
  id: number;
  slug: string;
  testament: Testament;
  mlName: string;
  enName: string;
  enAbbr: string;
  mlAbbr: string;
  chapters: number;
  chaptersMl: number;
  chaptersEn: number;
  hasIntro: boolean;
}

export interface Verse {
  v: number;
  text: string;
}

export interface SectionTitle {
  after: number;
  text: string;
}

export interface ChapterData {
  chapter: number;
  titles: SectionTitle[];
  verses: Verse[];
}

export interface BookData {
  id: number;
  mlName: string;
  enName: string;
  intro: string;
  mlChapters: ChapterData[];
  enChapters: ChapterData[];
}

export type ReadingMode = 'ml' | 'en';
export type ThemeId = 'paper' | 'sepia' | 'slate' | 'amoled' | 'blush' | 'matcha' | 'oxford';
export type MlFont = 'noto' | 'manjari';
export type HighlightColor = 'gold' | 'sage' | 'rose' | 'sky';

export interface EdgeVoice {
  id: string;
  name: string;
  lang: 'ml' | 'en';
  gender: string;
  region: string;
  provider?: 'edge' | 'sarvam';
}

export interface ReaderSettings {
  theme: ThemeId;
  mode: ReadingMode;
  mlFont: MlFont;
  fontSize: number; // 15..26
  lineHeight: number; // 1.5..2.1
  showSectionTitles: boolean;
  showArt: boolean;
  narratorMl: string;
  narratorEn: string;
}

export interface DailyReminderSettings {
  enabled: boolean;
  time: string; // "HH:MM" 24h morning reminder
  eveningNudgeEnabled?: boolean;
  eveningTime?: string; // "HH:MM" 24h evening finish nudge
  planRemindersEnabled?: boolean;
  dailyVerseEnabled?: boolean;
  lastNotifiedDate: string;
  lastEveningNudgeDate?: string;
  lastReadActivityDate?: string;
}

export interface BookJourney {
  bookId: number;
  startedAt: string; // YYYY-MM-DD local date
  currentChapter: number;
  chaptersRead: number[];
  completed: boolean;
  updatedAt: number;
}

export interface PlanProgressState {
  activePlanId: string | null;
  completedChapters: Record<string, boolean>; // `${planId}:${day}:${bookId}:${chapter}`
}

export interface NoteItem {
  key: string; // `${bookId}:${chapter}:${verse}`
  bookId: number;
  chapter: number;
  verse: number;
  text: string;
  updatedAt: number;
}

export interface BookmarkItem {
  key: string;
  bookId: number;
  chapter: number;
  verse: number;
  label: string;
  createdAt: number;
}

export interface HistoryEntry {
  bookId: number;
  chapter: number;
  timestamp: number;
}

export interface PhraseHighlight {
  id: string;
  key: string; // `${bookId}:${chapter}:${verse}`
  bookId: number;
  chapter: number;
  verse: number;
  phrase: string;
  color: HighlightColor;
  lang: ReadingMode;
  createdAt: number;
}

export interface AudioResumeState {
  bookId: number;
  chapter: number;
  verse: number;
  mode: ReadingMode;
  updatedAt: number;
}

export interface VerseRef {
  bookId: number;
  chapter: number;
  verse?: number;
}
