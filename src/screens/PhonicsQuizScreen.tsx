import { createAudioPlayer, setAudioModeAsync } from "expo-audio";
import * as Speech from "expo-speech";
import { useCallback, useEffect, useRef, useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { BackButton } from "../components/BackButton";
import { Mascot } from "../components/Mascot";
import { Letter } from "../data/alphabet";
import { LEVELS, makeQuestions, Question } from "../engines/phonics/quiz";
import { C } from "../theme";

const WIN_SOUND = require("../../assets/sounds/win.wav");

// iOS: 음성이 앱의 오디오 세션을 같이 쓰게 해서 효과음과 충돌하지 않게 한다 (다른 플랫폼은 무시)
const SPEECH_OPTS = { useApplicationAudioSession: true };

// 효과음은 재생할 때마다 새 플레이어를 만들어 쓴다.
// (한 플레이어를 되감아 재사용하면 iOS에서 두 번째부터 소리가 안 나는 경우가 있음)
async function playWin() {
  // 아이폰: 음성(TTS)이 끝나면 오디오 세션이 꺼질 수 있어서, 재생 직전에 다시 켜 준다.
  // 웹(사파리)은 터치 직후 즉시 재생해야 하므로 기다리지 않는다.
  if (Platform.OS !== "web") {
    await setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  }
  const player = createAudioPlayer(WIN_SOUND);
  let done = false;
  const release = () => {
    if (done) return;
    done = true;
    try {
      player.remove();
    } catch {}
  };
  player.addListener("playbackStatusUpdate", (st) => {
    if (st.didJustFinish) release();
  });
  setTimeout(release, 4000); // 안전장치
  player.play();
}

type Phase = "level" | "play" | "result";

// 파닉스 소리(한국어 음성) → 단어(영어 음성)
function speakSound(l: Letter) {
  Speech.stop();
  Speech.speak(l.ko, { language: "ko-KR", rate: 0.8, ...SPEECH_OPTS });
  Speech.speak(l.word, { language: "en-US", rate: 0.8, ...SPEECH_OPTS });
}

function speakWord(l: Letter) {
  Speech.stop();
  Speech.speak(l.word, { language: "en-US", rate: 0.8, ...SPEECH_OPTS });
}

function speakQuestion(q: Question) {
  if (q.type === "sound") speakSound(q.answer);
  else speakWord(q.answer);
}

export function PhonicsQuizScreen({ onBack }: { onBack: () => void }) {
  const [phase, setPhase] = useState<Phase>("level");
  const [levelIdx, setLevelIdx] = useState(0);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [qi, setQi] = useState(0);
  const [wrong, setWrong] = useState<Set<string>>(new Set()); // 이번 문제에서 틀린 보기
  const [solved, setSolved] = useState(false);
  const [score, setScore] = useState(0); // 한 번에 맞힌 개수
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
    return () => {
      if (timer.current) clearTimeout(timer.current);
      Speech.stop();
    };
  }, []);

  const q = questions[qi];

  // 문제가 바뀌면 자동으로 읽어 주기
  useEffect(() => {
    if (phase === "play" && q) speakQuestion(q);
  }, [phase, qi, q]);

  const start = (idx: number) => {
    setLevelIdx(idx);
    setQuestions(makeQuestions(LEVELS[idx].letters));
    setQi(0);
    setScore(0);
    setWrong(new Set());
    setSolved(false);
    setMessage("");
    setPhase("play");
  };

  const pick = useCallback(
    (choice: Letter) => {
      if (!q || solved || wrong.has(choice.upper)) return;
      if (choice.upper === q.answer.upper) {
        setSolved(true);
        setMessage("딩동댕! 🎉");
        if (wrong.size === 0) setScore((s) => s + 1);
        playWin();
        timer.current = setTimeout(() => {
          if (qi + 1 >= questions.length) {
            setPhase("result");
          } else {
            setQi(qi + 1);
            setWrong(new Set());
            setSolved(false);
            setMessage("");
          }
        }, 1400);
      } else {
        setWrong((w) => new Set(w).add(choice.upper));
        setMessage("다시 해볼까?");
        speakQuestion(q);
      }
    },
    [q, solved, wrong, qi, questions.length],
  );

  // ── 단계 고르기 ──
  if (phase === "level") {
    return (
      <View style={styles.wrap}>
        <BackButton onPress={onBack} label="← 뒤로" />
        <Text style={styles.title}>파닉스 퀴즈</Text>
        <Text style={styles.sub}>어떤 단계로 할까?</Text>
        <View style={styles.levels}>
          {LEVELS.map((l, i) => (
            <Pressable key={l.name} onPress={() => start(i)} style={styles.level}>
              <Text style={styles.levelName}>{l.name}</Text>
              <Text style={styles.levelLetters}>
                {i < 4 ? l.letters.split("").join(" ") : "A ~ Z"}
              </Text>
            </Pressable>
          ))}
        </View>
      </View>
    );
  }

  // ── 결과 ──
  if (phase === "result") {
    const total = questions.length;
    return (
      <View style={styles.wrap}>
        <BackButton onPress={() => setPhase("level")} label="← 단계 고르기" />
        <Mascot size={96} message="참 잘했어요!" />
        <Text style={styles.stars}>{"⭐".repeat(score) || "💪"}</Text>
        <Text style={styles.title}>
          {total}개 중 {score}개 맞혔어요!
        </Text>
        <View style={styles.row}>
          <Pressable onPress={() => start(levelIdx)} style={styles.primary}>
            <Text style={styles.primaryText}>다시 하기</Text>
          </Pressable>
          <Pressable onPress={() => setPhase("level")} style={styles.secondary}>
            <Text style={styles.secondaryText}>단계 고르기</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // ── 문제 풀기 ──
  return (
    <View style={styles.wrap}>
      <BackButton onPress={() => setPhase("level")} label="← 그만하기" />
      <Text style={styles.counter}>
        {LEVELS[levelIdx].name} · {qi + 1} / {questions.length}
      </Text>
      <Mascot
        size={64}
        message={message || (q.type === "sound" ? "이 소리는 어떤 글자일까?" : "첫소리가 뭘까?")}
      />

      <Pressable onPress={() => speakQuestion(q)} style={styles.prompt}>
        {q.type === "picture" && <Text style={styles.picture}>{q.answer.emoji}</Text>}
        <Text style={styles.listen}>🔊 다시 듣기</Text>
      </Pressable>

      <View style={styles.row}>
        {q.choices.map((c) => {
          const isWrong = wrong.has(c.upper);
          const isRight = solved && c.upper === q.answer.upper;
          return (
            <Pressable
              key={c.upper}
              onPress={() => pick(c)}
              style={[styles.choice, isWrong && styles.choiceWrong, isRight && styles.choiceRight]}
            >
              <Text style={styles.choiceText}>
                {c.upper}
                {c.lower}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center", gap: 18 },
  title: { fontSize: 24, fontWeight: "800", color: C.skyDark },
  sub: { fontSize: 15, color: C.text },
  counter: { fontSize: 14, fontWeight: "700", color: C.muted },
  levels: { gap: 10, alignItems: "center" },
  level: { width: 240, paddingVertical: 12, borderRadius: 20, alignItems: "center", backgroundColor: "rgba(244,249,255,0.55)", borderWidth: 1.5, borderColor: C.sky },
  levelName: { fontSize: 18, fontWeight: "800", color: C.text },
  levelLetters: { fontSize: 13, color: C.muted, marginTop: 2, letterSpacing: 1 },
  prompt: { width: 240, minHeight: 150, borderRadius: 28, alignItems: "center", justifyContent: "center", gap: 6, backgroundColor: "rgba(255,255,255,0.92)", borderWidth: 2, borderColor: C.sky },
  picture: { fontSize: 72 },
  listen: { fontSize: 20, fontWeight: "800", color: C.skyDark },
  row: { flexDirection: "row", gap: 12, justifyContent: "center", flexWrap: "wrap" },
  choice: { width: 92, height: 92, borderRadius: 24, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(244,249,255,0.8)", borderWidth: 2, borderColor: C.sky },
  choiceWrong: { backgroundColor: "rgba(201,211,220,0.7)", borderColor: C.gray, opacity: 0.6 },
  choiceRight: { backgroundColor: "rgba(168,230,185,0.9)", borderColor: "#5DBB7A" },
  choiceText: { fontSize: 34, fontWeight: "800", color: C.text },
  stars: { fontSize: 28, textAlign: "center", paddingHorizontal: 24 },
  primary: { paddingVertical: 12, paddingHorizontal: 22, borderRadius: 22, backgroundColor: C.skyA },
  primaryText: { fontSize: 16, fontWeight: "800", color: "#fff" },
  secondary: { paddingVertical: 12, paddingHorizontal: 22, borderRadius: 22, backgroundColor: C.softA, borderWidth: 1.5, borderColor: C.sky },
  secondaryText: { fontSize: 16, fontWeight: "800", color: C.skyDark },
});
