export type Player = 1 | 2;
export type Cell = Player | null;
export type Board = Cell[][];

export type Level = {
  id: 1 | 2 | 3 | 4;
  name: string;
  size: number; // 판 크기 (size × size)
  winLength: number; // 이기기 위한 연속 돌 개수
};

export const LEVELS: readonly Level[] = [
  { id: 1, name: "1단계", size: 7, winLength: 4 },
  { id: 2, name: "2단계", size: 9, winLength: 5 },
  { id: 3, name: "3단계", size: 13, winLength: 5 },
  { id: 4, name: "4단계", size: 15, winLength: 5 },
];

export const createBoard = (size: number): Board =>
  Array.from({ length: size }, () =>
    Array.from({ length: size }, () => null as Cell)
  );

const DIRECTIONS: ReadonlyArray<readonly [number, number]> = [
  [0, 1],
  [1, 0],
  [1, 1],
  [1, -1],
];

const inBounds = (board: Board, r: number, c: number) =>
  r >= 0 && r < board.length && c >= 0 && c < board.length;

// 마지막으로 놓은 돌 기준 승리 검사 (winLength개 이상이면 승리)
export function checkWinner(
  board: Board,
  row: number,
  col: number,
  player: Player,
  winLength: number
): boolean {
  for (const [dr, dc] of DIRECTIONS) {
    let count = 1;
    for (const sign of [-1, 1]) {
      let r = row + dr * sign;
      let c = col + dc * sign;
      while (inBounds(board, r, c) && board[r][c] === player) {
        count++;
        r += dr * sign;
        c += dc * sign;
      }
    }
    if (count >= winLength) return true;
  }
  return false;
}

export const checkDraw = (board: Board): boolean =>
  board.every((line) => line.every((cell) => cell !== null));

// 불가능한 착수(범위 밖/중복)는 null, 아니면 새 보드 반환 (원본 불변)
export function placeStone(
  board: Board,
  row: number,
  col: number,
  player: Player
): Board | null {
  if (!inBounds(board, row, col) || board[row][col] !== null) return null;
  const next = board.map((line) => [...line]);
  next[row][col] = player;
  return next;
}
