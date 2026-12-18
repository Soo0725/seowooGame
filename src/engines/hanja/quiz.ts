import { Hanja, HANJA_8 } from "../../data/hanja8";
import { shuffle } from "../phonics/quiz";

export type HanjaQuestion = { answer: Hanja; choices: Hanja[] };

export const HANJA_QUESTION_COUNT = 10;
export const HANJA_CHOICE_COUNT = 4;

/** 보기에 보이는 글: 훈음 (예: "해(날) 일") */
export function reading(h: Hanja): string {
  return `${h.meaning} ${h.sound}`;
}

/**
 * 한자를 보고 훈음을 고르는 문제를 만든다.
 * - pool: 문제로 낼 한자 (순서 유지하지 않고 섞어서 count개까지)
 * - 보기(오답)는 전체 한자에서 뽑고, 보이는 글(훈음)이 정답과 같은 것은 뺀다.
 */
export function makeHanjaQuestions(
  pool: Hanja[],
  count: number = HANJA_QUESTION_COUNT,
  rng: () => number = Math.random,
  all: Hanja[] = HANJA_8,
): HanjaQuestion[] {
  return shuffle(pool, rng)
    .slice(0, count)
    .map((answer) => {
      const wrong = shuffle(
        all.filter((h) => h.char !== answer.char && reading(h) !== reading(answer)),
        rng,
      ).slice(0, HANJA_CHOICE_COUNT - 1);
      return { answer, choices: shuffle([answer, ...wrong], rng) };
    });
}
