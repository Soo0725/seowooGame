import { setAudioModeAsync } from "expo-audio";
import * as Speech from "expo-speech";
import { useCallback, useEffect, useRef, useState } from "react";
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { BackButton } from "../components/BackButton";
import { Mascot } from "../components/Mascot";
import { Hanja, HANJA_8 } from "../data/hanja8";
import { HanjaQuestion, makeHanjaQuestions, reading } from "../engines/hanja/quiz";
import { loadWrong, recordAnswer, WrongMap } from "../storage/hanjaWrong";
import { C, M, PAD, useUsableHeight } from "../theme";
import { playWin, SPEECH_OPTS } from "../utils/sound";

type Phase = "start" | "play" | "result";
// q10: 무작위 10문제 / q30: 30자 전부 / retry: 틀린 한자만
type Mode = "q10" | "q30" | "retry";
const MODE_LABEL: Record<Mode, string> = { q10: "10문제", q30: "전체", retry: "틀린 한자" };

// 문제 한자 박스 크기: 화면 높이에서 위아래 여백, 문제 수·마스코트·보기 4개(약 354), 여유(16)를 뺀 공간에 맞춘다.
const PROMPT_RESERVED_H = PAD.top + PAD.bottom + 334 + 16;

// 괄호 안 보조 훈은 읽지 않는다 ("해(날) 일" → "해 일")
function speakHanja(h: Hanja) {
  Speech.stop();
  Speech.speak(`${h.meaning.replace(/\([^)]*\)/g, "").trim()} ${h.sound}`, { language: "ko-KR", rate: 0.85, ...SPEECH_OPTS });
}

// 틀린 점수가 높은 한자부터 정렬 (목록 표시용)
function wrongHanja(wrongMap: WrongMap): Hanja[] {
  return HANJA_8.filter((h) => (wrongMap[h.char] ?? 0) > 0).sort((a, b) => wrongMap[b.char] - wrongMap[a.char]);
}

export function HanjaQuizScreen({ onBack }: { onBack: () => void }) {
  const { width: winW } = useWindowDimensions();
  const winH = useUsableHeight();
  const boxH = Math.min(420, Math.max(160, winH - PROMPT_RESERVED_H));
  const boxW = Math.min(boxH * 1.15, winW * 0.8);
  const [phase, setPhase] = useState<Phase>("start");
  const [wrongMap, setWrongMap] = useState<WrongMap>({});
  const [mode, setMode] = useState<Mode>("q10");
  const [questions, setQuestions] = useState<HanjaQuestion[]>([]);
  const [qi, setQi] = useState(0);
  const [wrong, setWrong] = useState<Set<string>>(new Set()); // 이번 문제에서 틀린 보기
  const [solved, setSolved] = useState(false);
  const [score, setScore] = useState(0); // 한 번에 맞힌 개수
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const refreshWrong = useCallback(() => loadWrong().then(setWrongMap), []);

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
    refreshWrong();
    return () => {
      if (timer.current) clearTimeout(timer.current);
      Speech.stop();
    };
  }, [refreshWrong]);

  const wrongList = wrongHanja(wrongMap);
  const q = questions[qi];

  const start = (m: Mode) => {
    const pool = m === "retry" ? wrongList : HANJA_8;
    if (pool.length === 0) return;
    setMode(m);
    // 10문제: 30자 중 무작위 10개 / 30문제·틀린 한자: 해당 한자를 전부 (순서는 무작위)
    setQuestions(makeHanjaQuestions(pool, m === "q10" ? 10 : pool.length));
    setQi(0);
    setScore(0);
    setWrong(new Set());
    setSolved(false);
    setMessage("");
    setPhase("play");
  };

  const finish = () => {
    refreshWrong();
    setPhase("result");
  };

  const pick = (choice: Hanja) => {
    if (!q || solved || wrong.has(choice.char)) return;
    if (choice.char === q.answer.char) {
      setSolved(true);
      setMessage("딩동댕! 🎉");
      // 한 번에 맞힌 경우만 "맞힘"으로 기록 (틀린 적이 있으면 이미 틀림으로 기록됨)
      if (wrong.size === 0) {
        setScore((s) => s + 1);
        recordAnswer(q.answer.char, true);
      }
      playWin();
      speakHanja(q.answer);
      timer.current = setTimeout(() => {
        if (qi + 1 >= questions.length) {
          finish();
        } else {
          setQi(qi + 1);
          setWrong(new Set());
          setSolved(false);
          setMessage("");
        }
      }, 1800);
    } else {
      // 한 문제에서 처음 틀렸을 때만 기록한다
      if (wrong.size === 0) recordAnswer(q.answer.char, false);
      setWrong((w) => new Set(w).add(choice.char));
      setMessage("다시 해볼까?");
    }
  };

  // ── 시작 (모드 고르기) ──
  if (phase === "start") {
    return (
      <View style={styles.wrap}>
        <BackButton onPress={onBack} label="← 뒤로" />
        <Text style={styles.title}>한자 퀴즈</Text>
        <Text style={styles.status}>어떻게 풀까?</Text>
        <Pressable onPress={() => start("q10")} style={styles.mode}>
          <Text style={styles.modeName}>📝 10문제</Text>
          <Text style={styles.modeDesc}>30자 중 랜덤 10문제</Text>
        </Pressable>
        <Pressable onPress={() => start("q30")} style={styles.mode}>
          <Text style={styles.modeName}>📝 전체</Text>
          <Text style={styles.modeDesc}>8급 한자 30자 모두</Text>
        </Pressable>
        <Pressable
          onPress={() => start("retry")}
          disabled={wrongList.length === 0}
          style={[styles.mode, wrongList.length === 0 && styles.modeOff]}
        >
          <Text style={styles.modeName}>🔁 틀린 한자만 다시 풀기</Text>
          <Text style={styles.modeDesc}>
            {wrongList.length === 0 ? "아직 틀린 한자가 없어요" : `틀린 한자 ${wrongList.length}자`}
          </Text>
        </Pressable>
      </View>
    );
  }

  // ── 결과 ──
  if (phase === "result") {
    const total = questions.length;
    return (
      <View style={styles.wrap}>
        <BackButton onPress={() => setPhase("start")} label="← 처음으로" />
        <Mascot size={96} message={score === total ? "와, 다 맞혔어!" : "참 잘했어요!"} />
        <Text style={styles.title}>
          {total}개 중 {score}개 맞혔어요!
        </Text>
        <Text style={styles.sub}>
          {wrongList.length === 0 ? "틀린 한자가 하나도 없어요 🎉" : `아직 헷갈리는 한자 ${wrongList.length}자`}
        </Text>
        <View style={styles.row}>
          <Pressable onPress={() => start(mode)} style={styles.primary}>
            <Text style={styles.primaryText}>다시 하기</Text>
          </Pressable>
          {wrongList.length > 0 && (
            <Pressable onPress={() => start("retry")} style={styles.secondary}>
              <Text style={styles.secondaryText}>틀린 한자 풀기</Text>
            </Pressable>
          )}
        </View>
      </View>
    );
  }

  // ── 문제 풀기 ──
  return (
    <View style={styles.wrap}>
      <BackButton
        onPress={() => {
          refreshWrong();
          setPhase("start");
        }}
        label="← 그만하기"
      />
      <Text style={styles.counter}>
        {MODE_LABEL[mode]} · {qi + 1} / {questions.length}
      </Text>
      <Mascot size={64} message={message || "이 한자의 훈음은?"} />

      <Pressable onPress={() => speakHanja(q.answer)} style={[styles.prompt, { width: boxW, height: boxH }]}>
        <Text style={[styles.char, { fontSize: boxH * 0.6, lineHeight: boxH * 0.78 }]}>{q.answer.char}</Text>
      </Pressable>

      <View style={styles.choices}>
        {q.choices.map((c) => {
          const isWrong = wrong.has(c.char);
          const isRight = solved && c.char === q.answer.char;
          return (
            <Pressable
              key={c.char}
              onPress={() => pick(c)}
              style={[styles.choice, isWrong && styles.choiceWrong, isRight && styles.choiceRight]}
            >
              <Text style={styles.choiceText}>{reading(c)}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: M.wrap,
  title: M.title,
  status: M.status,
  sub: { fontSize: 15, color: C.text },
  counter: { fontSize: 14, fontWeight: "700", color: C.muted },
  mode: M.listCard,
  modeOff: { opacity: 0.5 },
  modeName: M.listName,
  modeDesc: M.listDesc,
  prompt: { width: 200, height: 180, borderRadius: 28, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(255,255,255,0.92)", borderWidth: 2, borderColor: C.sky },
  char: { fontSize: 110, lineHeight: 140, color: C.text },
  choices: { gap: 8, alignItems: "center" },
  choice: { width: 220, paddingVertical: 11, borderRadius: 18, alignItems: "center", backgroundColor: "rgba(244,249,255,0.8)", borderWidth: 2, borderColor: C.sky },
  choiceWrong: { backgroundColor: "rgba(201,211,220,0.7)", borderColor: C.gray, opacity: 0.6 },
  choiceRight: { backgroundColor: "rgba(168,230,185,0.9)", borderColor: "#5DBB7A" },
  choiceText: { fontSize: 20, fontWeight: "800", color: C.text },
  row: { flexDirection: "row", gap: 12, justifyContent: "center", flexWrap: "wrap" },
  primary: { paddingVertical: 12, paddingHorizontal: 22, borderRadius: 22, backgroundColor: C.skyA },
  primaryText: { fontSize: 16, fontWeight: "800", color: "#fff" },
  secondary: { paddingVertical: 12, paddingHorizontal: 22, borderRadius: 22, backgroundColor: C.softA, borderWidth: 1.5, borderColor: C.sky },
  secondaryText: { fontSize: 16, fontWeight: "800", color: C.skyDark },
});
