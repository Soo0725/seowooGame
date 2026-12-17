export type Letter = {
  upper: string;
  lower: string;
  /** 파닉스(첫소리) 발음 기호 */
  ipa: string;
  /** 파닉스 발음 한글 표기 */
  ko: string;
  word: string;
  emoji: string;
};

export const ALPHABET: Letter[] = [
  { upper: "A", lower: "a", ipa: "æ", ko: "애", word: "apple", emoji: "🍎" },
  { upper: "B", lower: "b", ipa: "b", ko: "브", word: "ball", emoji: "⚽" },
  { upper: "C", lower: "c", ipa: "k", ko: "크", word: "cat", emoji: "🐱" },
  { upper: "D", lower: "d", ipa: "d", ko: "드", word: "dog", emoji: "🐶" },
  { upper: "E", lower: "e", ipa: "e", ko: "에", word: "egg", emoji: "🥚" },
  { upper: "F", lower: "f", ipa: "f", ko: "프", word: "fish", emoji: "🐟" },
  { upper: "G", lower: "g", ipa: "g", ko: "그", word: "goat", emoji: "🐐" },
  { upper: "H", lower: "h", ipa: "h", ko: "흐", word: "hat", emoji: "🎩" },
  { upper: "I", lower: "i", ipa: "ɪ", ko: "이", word: "insect", emoji: "🐛" },
  { upper: "J", lower: "j", ipa: "dʒ", ko: "쥬", word: "juice", emoji: "🧃" },
  { upper: "K", lower: "k", ipa: "k", ko: "크", word: "kite", emoji: "🪁" },
  { upper: "L", lower: "l", ipa: "l", ko: "르", word: "lion", emoji: "🦁" },
  { upper: "M", lower: "m", ipa: "m", ko: "므", word: "monkey", emoji: "🐵" },
  { upper: "N", lower: "n", ipa: "n", ko: "느", word: "nose", emoji: "👃" },
  { upper: "O", lower: "o", ipa: "ɒ", ko: "오", word: "octopus", emoji: "🐙" },
  { upper: "P", lower: "p", ipa: "p", ko: "프", word: "pig", emoji: "🐷" },
  { upper: "Q", lower: "q", ipa: "kw", ko: "쿠", word: "queen", emoji: "👸" },
  { upper: "R", lower: "r", ipa: "r", ko: "르", word: "rabbit", emoji: "🐰" },
  { upper: "S", lower: "s", ipa: "s", ko: "스", word: "sun", emoji: "☀️" },
  { upper: "T", lower: "t", ipa: "t", ko: "트", word: "tiger", emoji: "🐯" },
  { upper: "U", lower: "u", ipa: "ʌ", ko: "어", word: "umbrella", emoji: "☂️" },
  { upper: "V", lower: "v", ipa: "v", ko: "브", word: "van", emoji: "🚐" },
  { upper: "W", lower: "w", ipa: "w", ko: "워", word: "water", emoji: "💧" },
  { upper: "X", lower: "x", ipa: "ks", ko: "크스", word: "box", emoji: "📦" },
  { upper: "Y", lower: "y", ipa: "j", ko: "이", word: "yo-yo", emoji: "🪀" },
  { upper: "Z", lower: "z", ipa: "z", ko: "즈", word: "zebra", emoji: "🦓" },
];
