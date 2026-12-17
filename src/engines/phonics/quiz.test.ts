import { describe, expect, it } from "vitest";
import { ALPHABET } from "../../data/alphabet";
import { CHOICE_COUNT, LEVELS, makeQuestions, QUESTION_COUNT } from "./quiz";

describe("makeQuestions", () => {
  it("단계 글자 수와 최대 문제 수 중 작은 만큼 만든다", () => {
    expect(makeQuestions(LEVELS[0].letters)).toHaveLength(6);
    expect(makeQuestions(LEVELS[4].letters)).toHaveLength(QUESTION_COUNT);
  });

  it("정답은 단계 안의 글자이고 중복되지 않는다", () => {
    const qs = makeQuestions(LEVELS[1].letters);
    const answers = qs.map((q) => q.answer.upper);
    expect(new Set(answers).size).toBe(answers.length);
    answers.forEach((a) => expect(LEVELS[1].letters).toContain(a));
  });

  it("보기는 3개이고 정답을 포함하며, 같은 소리의 글자가 섞이지 않는다", () => {
    for (let n = 0; n < 50; n++) {
      for (const q of makeQuestions(LEVELS[4].letters)) {
        expect(q.choices).toHaveLength(CHOICE_COUNT);
        expect(q.choices.filter((c) => c.upper === q.answer.upper)).toHaveLength(1);
        expect(q.choices.filter((c) => c.ipa === q.answer.ipa)).toHaveLength(1);
        expect(new Set(q.choices.map((c) => c.upper)).size).toBe(CHOICE_COUNT);
      }
    }
  });

  it("소리/그림 문제가 번갈아 나온다", () => {
    const qs = makeQuestions(LEVELS[4].letters);
    qs.forEach((q, i) => expect(q.type).toBe(i % 2 === 0 ? "sound" : "picture"));
  });

  it("모든 단계가 알파벳 26자를 빠짐없이 덮는다", () => {
    const covered = LEVELS.slice(0, 4).map((l) => l.letters).join("");
    expect([...covered].sort().join("")).toBe(ALPHABET.map((l) => l.upper).join(""));
  });
});
