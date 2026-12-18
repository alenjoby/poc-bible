import type { DailyVerseRef } from './dailyVerses';

export interface DailyGoodDeed {
  id: number;
  en: string;
  ml: string;
}

export const DAILY_GOOD_DEEDS: DailyGoodDeed[] = [
  {
    id: 1,
    en: 'Send a short, kind message or call someone in your family you have not spoken to this week.',
    ml: 'ഈ ആഴ്ച സംസാരിക്കാത്ത ഒരു കുടുംബാംഗത്തെയോ സുഹൃത്തിനെയോ വിളിച്ച് സ്നേഹത്തോടെ സുഖവിവരം അന്വേഷിക്കുക.',
  },
  {
    id: 2,
    en: 'Let go of one small irritation quietly without bringing it up or complaining.',
    ml: 'ഇന്ന് ഉണ്ടാകുന്ന ഒരു ചെറിയ അലോസരം പരാതിയില്ലാതെ ശാന്തമായി ക്ഷമിച്ചു വിട്ടുകളയുക.',
  },
  {
    id: 3,
    en: 'Pray one Hail Mary silently for someone who recently stressed or hurt you.',
    ml: 'നിങ്ങളെ വേദനിപ്പിച്ചതോ വിഷമിപ്പിച്ചതോ ആയ ഒരാൾക്കായി നിശബ്ദമായി ഒരു നന്മനിറഞ്ഞ മറിയം പ്രാർത്ഥിക്കുക.',
  },
  {
    id: 4,
    en: 'Thank someone working hard around you today (a parent, driver, cleaner, or colleague) with genuine warmth.',
    ml: 'നിങ്ങളുടെ ചുറ്റും കഠിനാധ്വാനം ചെയ്യുന്ന ഒരാളോട് (മാതാപിതാക്കൾ, സഹപ്രവർത്തകർ, ജോലിക്കാർ) ഹൃദയപൂർവ്വം നന്ദി പറയുക.',
  },
  {
    id: 5,
    en: 'Share a meal, tea, or small treat with someone without expecting anything back.',
    ml: 'പ്രതിഫലം ആഗ്രഹിക്കാതെ ഒരാളുമായി ഭക്ഷണമോ ചായയോ ചെറിയൊരു സന്തോഷമോ പങ്കുവയ്ക്കുക.',
  },
  {
    id: 6,
    en: 'Do a hidden chore at home before anyone asks you to do it.',
    ml: 'വീട്ടിൽ ആരും ആവശ്യപ്പെടുന്നതിന് മുമ്പ് ഒരു ചെറിയ സഹായമോ ജോലിയോ നിശബ്ദമായി ചെയ്തു കൊടുക്കുക.',
  },
  {
    id: 7,
    en: 'Speak only encouraging words in your home today — pause before any sharp reply.',
    ml: 'ഇന്ന് വീട്ടിൽ പ്രോത്സാഹജനകമായ വാക്കുകൾ മാത്രം സംസാരിക്കുക; ദേഷ്യത്തോടെയുള്ള മറുപടികൾ ഒഴിവാക്കുക.',
  },
  {
    id: 8,
    en: 'Set aside a small offering or help someone in quiet financial need.',
    ml: 'സാമ്പത്തിക ബുദ്ധിമുട്ടുള്ള ഒരാൾക്കോ ജീവകാരുണ്യ പ്രവർത്തനത്തിനോ ചെറിയൊരു സഹായം നൽകുക.',
  },
  {
    id: 9,
    en: 'Listen patiently to an elder or child today without checking your phone.',
    ml: 'ഫോണിൽ നോക്കാതെ ഒരു മുതിർന്നയാളുടെയോ കുട്ടിയുടെയോ വാക്കുകൾ ക്ഷമയോടെ കേട്ടിരിക്കുക.',
  },
  {
    id: 10,
    en: 'Spend 3 quiet minutes in gratitude before sleep, thanking God for 3 specific blessings.',
    ml: 'ഉറങ്ങുന്നതിന് മുമ്പ് 3 മിനിറ്റ് നിശബ്ദമായി ഇരുന്നു ഇന്നത്തെ 3 അനുഗ്രഹങ്ങൾക്ക് ദൈവത്തിന് നന്ദി പറയുക.',
  },
  {
    id: 11,
    en: 'Avoid gossip or negative talk today; gently steer conversations toward kindness.',
    ml: 'ഇന്ന് ആരെയും കുറിച്ച് കുറ്റം പറയാതിരിക്കുക; സംഭാഷണങ്ങൾ നന്മയിലേക്ക് നയിക്കുക.',
  },
  {
    id: 12,
    en: 'Encourage someone who seems tired or discouraged with a sincere compliment.',
    ml: 'ക്ഷീണിതനോ നിരാശനോ ആയി തോന്നുന്ന ഒരാളെ ആത്മാർത്ഥമായ ഒരു നല്ല വാക്കിലൂടെ പ്രോത്സാഹിപ്പിക്കുക.',
  },
  {
    id: 13,
    en: 'Pray for the sick and lonely in your parish or neighborhood today.',
    ml: 'ഇന്ന് നിങ്ങളുടെ ഇടവകയിലെയും അയൽപക്കത്തെയും രോഗികൾക്കും ഏകാന്തത അനുഭവിക്കുന്നവർക്കും വേണ്ടി പ്രാർത്ഥിക്കുക.',
  },
  {
    id: 14,
    en: 'Put away one distraction (screen or worry) for 20 minutes to be fully present with loved ones.',
    ml: 'പ്രിയപ്പെട്ടവരോടൊപ്പം ചെലവഴിക്കാനായി 20 മിനിറ്റ് ഫോണോ തിരക്കുകളോ മാറ്റിവയ്ക്കുക.',
  },
  {
    id: 15,
    en: 'Forgive yourself for a past mistake and place it peacefully in God’s mercy.',
    ml: 'പഴയ ഒരു തെറ്റിനെച്ചൊല്ലിയുള്ള കുറ്റബോധം ദൈവകരുണയിൽ സമർപ്പിച്ച് സമാധാനം നേടുക.',
  },
  {
    id: 16,
    en: 'Offer your daily work or commute as a quiet prayer for your family.',
    ml: 'ഇന്നത്തെ നിങ്ങളുടെ ജോലിയോ യാത്രയോ കുടുംബത്തിന്റെ നന്മയ്ക്കായി ഒരു പ്രാർത്ഥനയായി സമർപ്പിക്കുക.',
  },
  {
    id: 17,
    en: 'Visit or check in on someone elderly who would love a warm conversation.',
    ml: 'നിങ്ങളുടെ സംസാരം സന്തോഷം നൽകുന്ന ഒരു വയോധികനെ സന്ദർശിക്കുകയോ വിളിക്കുകയോ ചെയ്യുക.',
  },
  {
    id: 18,
    en: 'Give up one small comfort today and offer that sacrifice for someone in need.',
    ml: 'ഇന്ന് ഒരു ചെറിയ സുഖസൗകര്യം ത്യജിച്ച് ആ ത്യാഗം ആവശ്യത്തിലിരിക്കുന്ന ഒരാൾക്കായി സമർപ്പിക്കുക.',
  },
  {
    id: 19,
    en: 'Write down one verse from today’s reading and share it with someone who needs hope.',
    ml: 'ഇന്നത്തെ വായനയിൽ നിന്നുള്ള ഒരു വചനം പ്രത്യാശ ആവശ്യമുള്ള ഒരാൾക്ക് അയച്ചുകൊടുക്കുക.',
  },
  {
    id: 20,
    en: 'Be first to say "I am sorry" or make peace if there is tension with anyone.',
    ml: 'ആരോടെങ്കിലും പിണക്കമുണ്ടെങ്കിൽ സമാധാനമുണ്ടാക്കാൻ ആദ്യം മുന്നോട്ടു വരിക.',
  },
  {
    id: 21,
    en: 'Bless your food mindfully today and remember those who have less.',
    ml: 'ഇന്ന് ഭക്ഷണം കഴിക്കുമ്പോൾ നന്ദിയോടെ പ്രാർത്ഥിക്കുകയും ഭക്ഷണമില്ലാത്തവരെ ഓർക്കുകയും ചെയ്യുക.',
  },
];

export function getTodaysGoodDeed(): DailyGoodDeed {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const dayOfYear = Math.floor((now.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return DAILY_GOOD_DEEDS[dayOfYear % DAILY_GOOD_DEEDS.length];
}

// Curated Promise Box / Vachanapetti pool across OT, Wisdom, Prophets, Gospels & Epistles
export const PROMISE_BOX_VERSES: DailyVerseRef[] = [
  { bookId: 23, chapter: 23, verse: 1, theme: 'The Good Shepherd' },
  { bookId: 23, chapter: 27, verse: 1, theme: 'Light & Salvation' },
  { bookId: 23, chapter: 34, verse: 18, theme: 'Near to the Brokenhearted' },
  { bookId: 23, chapter: 46, verse: 1, theme: 'God Our Refuge' },
  { bookId: 23, chapter: 91, verse: 1, theme: 'Shelter of the Most High' },
  { bookId: 23, chapter: 118, verse: 24, theme: 'Rejoice Today' },
  { bookId: 23, chapter: 121, verse: 1, theme: 'Help from Above' },
  { bookId: 23, chapter: 139, verse: 14, theme: 'Wonderfully Made' },
  { bookId: 24, chapter: 3, verse: 5, theme: 'Trust in the Lord' },
  { bookId: 27, chapter: 3, verse: 1, theme: 'In the Hand of God' },
  { bookId: 28, chapter: 2, verse: 1, theme: 'Steadfast Heart' },
  { bookId: 29, chapter: 40, verse: 31, theme: 'Renewed Strength' },
  { bookId: 29, chapter: 41, verse: 10, theme: 'Do Not Fear' },
  { bookId: 29, chapter: 43, verse: 2, theme: 'Through Deep Waters' },
  { bookId: 29, chapter: 49, verse: 16, theme: 'Written on His Palms' },
  { bookId: 30, chapter: 29, verse: 11, theme: 'Plans of Peace' },
  { bookId: 47, chapter: 5, verse: 14, theme: 'Light of the World' },
  { bookId: 47, chapter: 6, verse: 33, theme: 'Seek First the Kingdom' },
  { bookId: 47, chapter: 7, verse: 7, theme: 'Ask, Seek, Knock' },
  { bookId: 47, chapter: 11, verse: 28, theme: 'Rest for the Weary' },
  { bookId: 47, chapter: 28, verse: 20, theme: 'Always With You' },
  { bookId: 49, chapter: 1, verse: 37, theme: 'Nothing Impossible' },
  { bookId: 49, chapter: 12, verse: 32, theme: 'Do Not Be Afraid' },
  { bookId: 50, chapter: 3, verse: 16, theme: 'God’s Infinite Love' },
  { bookId: 50, chapter: 8, verse: 12, theme: 'Light of Life' },
  { bookId: 50, chapter: 14, verse: 27, theme: 'Peace I Leave With You' },
  { bookId: 50, chapter: 15, verse: 5, theme: 'Abide in Christ' },
  { bookId: 52, chapter: 8, verse: 28, theme: 'All Things for Good' },
  { bookId: 52, chapter: 8, verse: 38, theme: 'Nothing Can Separate Us' },
  { bookId: 52, chapter: 12, verse: 12, theme: 'Joyful in Hope' },
  { bookId: 53, chapter: 13, verse: 4, theme: 'Love is Patient' },
  { bookId: 54, chapter: 12, verse: 9, theme: 'Grace Is Sufficient' },
  { bookId: 57, chapter: 4, verse: 6, theme: 'Peace Beyond Understanding' },
  { bookId: 57, chapter: 4, verse: 13, theme: 'Strength in Christ' },
  { bookId: 66, chapter: 1, verse: 5, theme: 'Wisdom from God' },
  { bookId: 67, chapter: 5, verse: 7, theme: 'Cast Your Cares' },
  { bookId: 69, chapter: 4, verse: 18, theme: 'Perfect Love' },
];
