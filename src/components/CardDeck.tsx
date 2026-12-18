import { ReactNode, useCallback, useEffect, useRef, useState } from "react";
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  Pressable,
  ScrollView,
  ScrollViewInstance,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import * as Speech from "expo-speech";
import { C, M } from "../theme";
import { BackButton } from "./BackButton";

const AUTO_MS = 3000;
// 카드 기준 크기(스케일 1.0). 화면 크기에 비례해 키운다.
const BASE_W = 260;
const BASE_H = 340;
const MAX_SCALE = 2.4;
// 카드 위·아래 UI(뒤로가기·경로 줄, 제목, 이동 버튼, 옵션 등)가 차지하는 세로 공간
const RESERVED_H = 380;

function Toggle({ label, on, onPress }: { label: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={[styles.opt, on && styles.optOn]}>
      <Text style={[styles.optText, on && styles.optTextOn]}>
        {on ? "✔ " : ""}
        {label}
      </Text>
    </Pressable>
  );
}

type Props<T> = {
  title: string;
  items: T[];
  keyOf: (item: T) => string;
  /** 카드 윗부분(큰 글자). scale은 기본 크기 대비 배율 */
  renderFront: (item: T, scale: number) => ReactNode;
  /** 카드 아랫부분(읽는 법·뜻) — 가리기 대상 */
  renderReading: (item: T, scale: number) => ReactNode;
  /** 음성으로 읽기 */
  speak: (item: T) => void;
  hideLabel: string;
  onBack: () => void;
};

export function CardDeck<T>({ title, items, keyOf, renderFront, renderReading, speak, hideLabel, onBack }: Props<T>) {
  const { width: winW, height: winH } = useWindowDimensions();
  // 가로·세로 모두 화면에 맞는 가장 큰 배율 (패드에서는 크게, 작은 화면에서는 넘치지 않게)
  const scale = Math.min(MAX_SCALE, (winW * 0.8) / BASE_W, Math.max(280, winH - RESERVED_H) / BASE_H);
  const cardW = BASE_W * scale;
  const cardH = BASE_H * scale;
  const [width, setWidth] = useState(0);
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(false);
  const [hide, setHide] = useState(false);
  const [voice, setVoice] = useState(true);
  // 가려진 상태에서 카드를 눌러 잠깐 보기 위한 목록
  const [revealed, setRevealed] = useState<Set<number>>(new Set());
  const scrollRef = useRef<ScrollViewInstance>(null);
  const total = items.length;

  const goTo = useCallback(
    (i: number) => {
      scrollRef.current?.scrollTo({ x: i * width, animated: true });
      setIndex(i);
    },
    [width],
  );

  // 자동 넘기기: 사용자가 직접 넘기면(index 변경) 타이머가 다시 3초부터 시작됨
  useEffect(() => {
    if (!auto || width === 0) return;
    const t = setTimeout(() => goTo((index + 1) % total), AUTO_MS);
    return () => clearTimeout(t);
  }, [auto, index, width, total, goTo]);

  // 카드가 바뀌면 음성으로 읽기 (가리기 중에는 정답이 노출되므로 자동으로 읽지 않음)
  useEffect(() => {
    if (voice && !hide) speak(items[index]);
    else Speech.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, voice, hide]);

  // 화면을 나갈 때 음성 중단
  useEffect(() => () => void Speech.stop(), []);

  const onScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (width === 0) return;
    const i = Math.round(e.nativeEvent.contentOffset.x / width);
    if (i !== index) setIndex(Math.max(0, Math.min(total - 1, i)));
  };

  const toggleReveal = (i: number) =>
    setRevealed((prev) => {
      const next = new Set(prev);
      if (next.has(i)) next.delete(i);
      else next.add(i);
      return next;
    });

  return (
    <View style={styles.wrap}>
      <BackButton onPress={onBack} label="← 뒤로" />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.counter}>
        {index + 1} / {total}
      </Text>

      <View style={[styles.pager, { height: cardH + 20 }]} onLayout={(e) => setWidth(e.nativeEvent.layout.width)}>
        {width > 0 && (
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onScrollEnd}
            scrollEventThrottle={16}
          >
            {items.map((h, i) => {
              const shown = !hide || revealed.has(i);
              return (
                <View key={keyOf(h)} style={{ width, alignItems: "center", justifyContent: "center" }}>
                  <Pressable onPress={() => hide && toggleReveal(i)} style={[styles.card, { width: cardW, height: cardH, borderRadius: 28 * scale }]}>
                    <View style={[styles.front, { paddingTop: 20 * scale }]}>{renderFront(h, scale)}</View>
                    <Pressable onPress={() => speak(h)} hitSlop={8} style={[styles.speaker, { top: 10 * scale, right: 10 * scale, width: 40 * scale, height: 40 * scale, borderRadius: 20 * scale }]}>
                      <Text style={[styles.speakerText, { fontSize: 20 * scale }]}>🔊</Text>
                    </Pressable>
                    <View style={[styles.reading, { minHeight: 84 * scale, paddingVertical: 8 * scale }]}>
                      {shown ? (
                        renderReading(h, scale)
                      ) : (
                        <Text style={[styles.hiddenText, { fontSize: 16 * scale }]}>? 눌러서 보기</Text>
                      )}
                    </View>
                  </Pressable>
                </View>
              );
            })}
          </ScrollView>
        )}
      </View>

      <View style={styles.nav}>
        <Pressable
          onPress={() => goTo(Math.max(0, index - 1))}
          disabled={index === 0}
          style={[styles.arrow, index === 0 && styles.arrowOff]}
        >
          <Text style={styles.arrowText}>◀</Text>
        </Pressable>
        <Text style={styles.hint}>옆으로 밀어서 넘겨요</Text>
        <Pressable
          onPress={() => goTo(Math.min(total - 1, index + 1))}
          disabled={index === total - 1}
          style={[styles.arrow, index === total - 1 && styles.arrowOff]}
        >
          <Text style={styles.arrowText}>▶</Text>
        </Pressable>
      </View>

      <View style={styles.options}>
        <Toggle label="음성 읽기" on={voice} onPress={() => setVoice((v) => !v)} />
        <Toggle label="자동 넘기기 (3초)" on={auto} onPress={() => setAuto((v) => !v)} />
        <Toggle
          label={hideLabel}
          on={hide}
          onPress={() => {
            setHide((v) => !v);
            setRevealed(new Set());
          }}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center", gap: 12 },
  title: M.title,
  counter: { fontSize: 14, fontWeight: "700", color: C.muted },
  pager: { alignSelf: "stretch", height: 360 },
  card: {
    width: 260,
    height: 340,
    borderRadius: 28,
    backgroundColor: "rgba(255,255,255,0.92)",
    borderWidth: 2,
    borderColor: C.sky,
    alignItems: "center",
    justifyContent: "space-between",
    overflow: "hidden",
  },
  front: { flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center", paddingTop: 20 },
  speaker: { position: "absolute", top: 10, right: 10, width: 40, height: 40, borderRadius: 20, backgroundColor: C.softA, alignItems: "center", justifyContent: "center" },
  speakerText: { fontSize: 20 },
  reading: { alignSelf: "stretch", minHeight: 84, paddingVertical: 8, backgroundColor: C.softA, alignItems: "center", justifyContent: "center" },
  hiddenText: { fontSize: 16, color: C.muted, fontWeight: "700" },
  nav: { flexDirection: "row", alignItems: "center", gap: 16 },
  hint: { fontSize: 12, color: C.muted },
  arrow: { width: 44, height: 44, borderRadius: 22, backgroundColor: C.skyA, alignItems: "center", justifyContent: "center" },
  arrowOff: { backgroundColor: C.grayA },
  arrowText: { fontSize: 16, color: "#fff", fontWeight: "800" },
  options: { flexDirection: "row", gap: 10, flexWrap: "wrap", justifyContent: "center" },
  opt: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 20, backgroundColor: "rgba(244,249,255,0.55)", borderWidth: 1.5, borderColor: C.line },
  optOn: { backgroundColor: C.skyA, borderColor: C.sky },
  optText: { fontSize: 14, fontWeight: "700", color: C.skyDark },
  optTextOn: { color: "#fff" },
});
