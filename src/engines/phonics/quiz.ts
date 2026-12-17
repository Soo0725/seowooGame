import { ALPHABET, Letter } from "../../data/alphabet";

export type QuestionType = "sound" | "picture";
export type Question = { type: QuestionType; answer: Letter; choices: Letter[] };

// 쉬운 소리부터 묶은 단계 (5세용)
export const LEVELS: { name: string; letters: string }[] = [
  { name: "1단계", letters: "ASTPIN" },
  { name: "2단계", letters: "MDGOCK" },
  { name: "3단계", letters: "EURHBLF" },
  { name: "4단계", letters: "JVWXYZQ" },
  { name: "전체", letters: "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
];

export const QUESTION_COUNT = 8;
export const CHOICE_COUNT = 3;

export function shuffle<T>(arr: T[], rng: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * 한 단계의 문제를 만든다.
 * - 정답 글자는 단계 안에서 중복 없이 뽑는다.
 * - 보기(오답)는 정답과 소리(ipa)가 같은 글자(C/K 등)를 빼서 정답이 둘이 되지 않게 한다.
 */
export function makeQuestions(
  levelLetters: string,
  rng: () => number = Math.random,
  all: Letter[] = ALPHABET,
): Question[] {
  const pool = all.filter((l) => levelLetters.includes(l.upper));
  const answers = shuffle(pool, rng).slice(0, QUESTION_COUNT);
  return answers.map((answer, i) => {
    const wrong = shuffle(
      all.filter((l) => l.upper !== answer.upper && l.ipa !== answer.ipa),
      rng,
    ).slice(0, CHOICE_COUNT - 1);
    return {
      type: i % 2 === 0 ? "sound" : "picture",
      answer,
      choices: shuffle([answer, ...wrong], rng),
    };
  });
}
