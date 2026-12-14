import { describe, it, expect } from "vitest";
import { createBoard, placeStone, checkWinner, checkDraw, LEVELS, Board } from "./rules";

const put = (b: Board, cells: [number, number][], p: 1 | 2) =>
  cells.reduce((acc, [r, c]) => placeStone(acc, r, c, p)!, b);

describe("단계 설정", () => {
  it("1~4단계: 7/9/13/15 판, 1단계만 4목", () => {
    expect(LEVELS.map((l) => l.size)).toEqual([7, 9, 13, 15]);
    expect(LEVELS.map((l) => l.winLength)).toEqual([4, 5, 5, 5]);
  });
  it("createBoard는 요청한 크기로 생성", () => {
    for (const l of LEVELS) {
      const b = createBoard(l.size);
      expect(b).toHaveLength(l.size);
      expect(b[0]).toHaveLength(l.size);
    }
  });
});

describe("gomoku rules", () => {
  it("중복·범위 밖 착수는 null (판 크기 기준)", () => {
    const b = placeStone(createBoard(7), 3, 3, 1)!;
    expect(placeStone(b, 3, 3, 2)).toBeNull();
    expect(placeStone(b, -1, 0, 2)).toBeNull();
    expect(placeStone(b, 0, 7, 2)).toBeNull(); // 7×7에서 col 7은 범위 밖
    expect(placeStone(createBoard(15), 0, 7, 2)).not.toBeNull();
  });
  it("원본 보드는 변하지 않음", () => {
    const b = createBoard(7);
    placeStone(b, 0, 0, 1);
    expect(b[0][0]).toBeNull();
  });
  it("4방향 5목", () => {
    const lines: [number, number][][] = [
      [[3,1],[3,2],[3,3],[3,4],[3,5]],
      [[1,3],[2,3],[3,3],[4,3],[5,3]],
      [[1,1],[2,2],[3,3],[4,4],[5,5]],
      [[1,5],[2,4],[3,3],[4,2],[5,1]],
    ];
    for (const cells of lines) {
      const b = put(createBoard(9), cells, 1);
      expect(checkWinner(b, 3, 3, 1, 5)).toBe(true);
    }
  });
  it("winLength=4: 4개면 승리, 3개는 아님", () => {
    const four = put(createBoard(7), [[0,0],[0,1],[0,2],[0,3]], 1);
    expect(checkWinner(four, 0, 3, 1, 4)).toBe(true);
    const three = put(createBoard(7), [[0,0],[0,1],[0,2]], 1);
    expect(checkWinner(three, 0, 2, 1, 4)).toBe(false);
  });
  it("winLength=5: 4개는 승리 아님, 6개는 승리(자유룰)", () => {
    const four = put(createBoard(9), [[0,0],[0,1],[0,2],[0,3]], 1);
    expect(checkWinner(four, 0, 3, 1, 5)).toBe(false);
    const six = put(createBoard(9), [[0,0],[0,1],[0,2],[0,3],[0,4],[0,5]], 1);
    expect(checkWinner(six, 0, 2, 1, 5)).toBe(true);
  });
  it("상대 돌이 끼면 연속 아님", () => {
    let b = put(createBoard(9), [[0,0],[0,1],[0,3],[0,4]], 1);
    b = placeStone(b, 0, 2, 2)!;
    expect(checkWinner(b, 0, 4, 1, 5)).toBe(false);
  });
  it("무승부는 판이 꽉 찼을 때만", () => {
    expect(checkDraw(createBoard(7))).toBe(false);
    expect(checkDraw(createBoard(7).map((r) => r.map(() => 1 as const)))).toBe(true);
  });
});
