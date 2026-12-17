import { setAudioModeAsync, useAudioPlayer } from "expo-audio";
import { useEffect, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { BackButton } from "../../components/BackButton";
import { Mascot } from "../../components/Mascot";
import {
  LEVELS,
  Level,
  Board,
  Player,
  checkDraw,
  checkWinner,
  createBoard,
  placeStone,
} from "../../engines/gomoku/rules";
import { C } from "../../theme";

export function GomokuScreen({ onExit }: { onExit: () => void }) {
  const [level, setLevel] = useState<Level | null>(null);

  return level ? (
    <Game level={level} onBack={() => setLevel(null)} />
  ) : (
    <LevelSelect onSelect={setLevel} onExit={onExit} />
  );
}

function LevelSelect({ onSelect, onExit }: { onSelect: (l: Level) => void; onExit: () => void }) {
  return (
    <View style={styles.menu}>
      <BackButton onPress={onExit} label="← 게임 목록" />
      <Mascot size={96} message="같이 오목 하자!" />
      <Text style={styles.title}>서우 오목</Text>
      <Text style={styles.status}>단계를 골라요</Text>
      {LEVELS.map((l) => (
        <Pressable key={l.id} onPress={() => onSelect(l)} style={styles.levelBtn}>
          <Text style={styles.levelName}>{l.name}</Text>
          <Text style={styles.levelDesc}>
            {l.size}×{l.size} 판 · {l.winLength}개 이어 놓기
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

function Game({ level, onBack }: { level: Level; onBack: () => void }) {
  const { width } = useWindowDimensions();
  const { size, winLength } = level;
  const cell = Math.floor(Math.min(width - 40, 520) / size);
  const boardPx = cell * size;

  const [board, setBoard] = useState<Board>(() => createBoard(size));
  const [turn, setTurn] = useState<Player>(1);
  const [winner, setWinner] = useState<Player | null>(null);
  const [draw, setDraw] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const over = winner !== null || draw;

  const winSound = useAudioPlayer(require("../../../assets/sounds/win.wav"));

  // 아이폰 무음 모드에서도 효과음이 나오게 설정
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  }, []);

  const playWin = () => {
    try {
      winSound.seekTo(0);
      winSound.play();
    } catch {
      // 소리 재생에 실패해도 게임은 계속 진행
    }
  };

  const onPress = (r: number, c: number) => {
    if (over) return;
    const next = placeStone(board, r, c, turn);
    if (!next) return;
    setBoard(next);
    if (checkWinner(next, r, c, turn, winLength)) {
      setWinner(turn);
      setShowResult(true);
      playWin();
    } else if (checkDraw(next)) {
      setDraw(true);
      setShowResult(true);
    } else setTurn(turn === 1 ? 2 : 1);
  };

  const reset = () => {
    setBoard(createBoard(size));
    setTurn(1);
    setWinner(null);
    setDraw(false);
    setShowResult(false);
  };

  const message = winner
    ? "우와, 이겼다!"
    : draw
      ? "비겼어!"
      : `${turn === 1 ? "검은" : "흰"} 돌 차례야`;

  return (
    <View style={styles.gameWrap}>
      <BackButton onPress={onBack} label="← 그만하기" />
      <View style={styles.game}>
      <Modal
        visible={showResult}
        transparent
        animationType="fade"
        onRequestClose={() => setShowResult(false)}
      >
        <View style={styles.overlay}>
          <View style={styles.popup}>
            {winner ? (
              <View style={[styles.popupStone, winner === 1 ? styles.popupStoneBlack : styles.popupStoneWhite]} />
            ) : (
              <Mascot size={88} />
            )}
            <Text style={styles.popupTitle}>
              {draw ? "비겼어요!" : `${winner === 1 ? "검은" : "흰"} 돌 승리!`}
            </Text>
            <Text style={styles.popupSub}>
              {draw ? "둘 다 잘했어요" : "축하해요! 정말 잘했어요"}
            </Text>
            <Pressable onPress={reset} style={[styles.btn, styles.popupBtn]}>
              <Text style={styles.btnText}>한 번 더!</Text>
            </Pressable>
            <Pressable onPress={onBack} style={[styles.btn, styles.btnGray, styles.popupBtn]}>
              <Text style={styles.btnText}>단계 선택</Text>
            </Pressable>
            <Pressable onPress={() => setShowResult(false)}>
              <Text style={styles.popupClose}>판 보기</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Text style={styles.title}>
        {level.name} · {winLength}개 이어 놓기
      </Text>
      <Mascot size={56} message={message} />

      <View style={[styles.boardFrame, { padding: 6 }]}>
        <View style={[styles.board, { width: boardPx, height: boardPx }]}>
          {board.map((row, r) => (
            <View key={r} style={{ flexDirection: "row" }}>
              {row.map((v, c) => (
                <Pressable
                  key={c}
                  onPress={() => onPress(r, c)}
                  style={[styles.cell, { width: cell, height: cell }]}
                >
                  {v && (
                    <View
                      style={{
                        width: cell * 0.78,
                        height: cell * 0.78,
                        borderRadius: cell,
                        backgroundColor: v === 1 ? "#33414E" : "#FFFFFF",
                        borderWidth: 1.5,
                        borderColor: v === 1 ? "#33414E" : C.sky,
                      }}
                    />
                  )}
                </Pressable>
              ))}
            </View>
          ))}
        </View>
      </View>

      <View style={styles.row}>
        <Pressable onPress={reset} style={styles.btn}>
          <Text style={styles.btnText}>다시 시작</Text>
        </Pressable>
        <Pressable onPress={onBack} style={[styles.btn, styles.btnGray]}>
          <Text style={styles.btnText}>단계 선택</Text>
        </Pressable>
      </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  menu: { flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center", gap: 14 },
  gameWrap: { flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center" },
  game: { alignItems: "center", gap: 12 },
  title: { fontSize: 22, fontWeight: "800", color: C.skyDark },
  status: { fontSize: 16, fontWeight: "600", color: C.text },
  levelBtn: {
    backgroundColor: "rgba(244,249,255,0.55)",
    width: 240,
    paddingVertical: 12,
    borderRadius: 22,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: C.sky,
  },
  levelName: { color: C.skyDark, fontSize: 18, fontWeight: "800" },
  levelDesc: { color: C.text, fontSize: 12, marginTop: 2 },
  boardFrame: { backgroundColor: C.soft, borderRadius: 24, borderWidth: 2, borderColor: C.line },
  board: { backgroundColor: C.bg, borderRadius: 18, overflow: "hidden" },
  cell: { alignItems: "center", justifyContent: "center", borderWidth: 0.5, borderColor: C.line },
  row: { flexDirection: "row", gap: 12 },
  btn: { backgroundColor: C.skyA, paddingHorizontal: 20, paddingVertical: 10, borderRadius: 22 },
  btnGray: { backgroundColor: C.grayA },
  btnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  overlay: { flex: 1, backgroundColor: "rgba(43,58,71,0.35)", alignItems: "center", justifyContent: "center" },
  popup: { backgroundColor: C.bg, width: 300, borderRadius: 28, padding: 24, alignItems: "center", gap: 10 },
  popupStone: { width: 88, height: 88, borderRadius: 44, borderWidth: 3 },
  popupStoneBlack: { backgroundColor: "#33414E", borderColor: "#33414E" },
  popupStoneWhite: { backgroundColor: "#FFFFFF", borderColor: C.sky },
  popupTitle: { fontSize: 26, fontWeight: "800", color: C.skyDark },
  popupSub: { fontSize: 16, color: C.text, marginBottom: 6 },
  popupBtn: { width: 220, alignItems: "center" },
  popupClose: { fontSize: 15, color: C.skyDark, textDecorationLine: "underline", marginTop: 4 },
});
