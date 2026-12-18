import { Pressable, StyleSheet, Text, View } from "react-native";
import { BackButton } from "../components/BackButton";
import { M } from "../theme";

export type MenuItem<T extends string> = { id: T; name: string; emoji: string; desc?: string };

type MenuProps<T extends string> = {
  title: string;
  items: MenuItem<T>[];
  onSelect: (id: T) => void;
  onBack: () => void;
  backLabel?: string;
  // grid: 정사각 카드 나열(기본) / list: 오목 단계 카드처럼 가로로 긴 직사각형
  layout?: "grid" | "list";
};

// 공부하기 메뉴들이 함께 쓰는 공통 메뉴 화면
export function MenuScreen<T extends string>({ title, items, onSelect, onBack, backLabel, layout = "grid" }: MenuProps<T>) {
  if (layout === "list") {
    return (
      <View style={styles.wrap}>
        <BackButton onPress={onBack} label={backLabel ?? "← 뒤로"} />
        <Text style={styles.title}>{title}</Text>
        {items.map((s) => (
          <Pressable key={s.id} onPress={() => onSelect(s.id)} style={styles.row}>
            <Text style={styles.rowName}>
              {s.emoji} {s.name}
            </Text>
            {s.desc ? <Text style={styles.rowDesc}>{s.desc}</Text> : null}
          </Pressable>
        ))}
      </View>
    );
  }
  return (
    <View style={styles.wrap}>
      <BackButton onPress={onBack} label={backLabel ?? "← 뒤로"} />
      <Text style={styles.title}>{title}</Text>
      <View style={styles.grid}>
        {items.map((s) => (
          <Pressable key={s.id} onPress={() => onSelect(s.id)} style={styles.item}>
            <Text style={styles.emoji}>{s.emoji}</Text>
            <Text style={styles.name}>{s.name}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

// 공부하기 > 과목
export type StudyId = "hanjaMenu" | "englishMenu";
const STUDY_ITEMS: MenuItem<StudyId>[] = [
  { id: "hanjaMenu", name: "한자", emoji: "📜" },
  { id: "englishMenu", name: "영어", emoji: "🔤" },
];
export function StudyScreen({ onSelect, onBack }: { onSelect: (id: StudyId) => void; onBack: () => void }) {
  return <MenuScreen title="뭘 공부할까?" items={STUDY_ITEMS} onSelect={onSelect} onBack={onBack} backLabel="← 처음으로" />;
}

// 공부하기 > 한자
export type HanjaMenuId = "hanja" | "hanjaQuiz";
const HANJA_ITEMS: MenuItem<HanjaMenuId>[] = [
  { id: "hanja", name: "8급 한자 카드", emoji: "王", desc: "한자 30자 · 훈음 익히기" },
  { id: "hanjaQuiz", name: "한자 퀴즈", emoji: "✏️", desc: "훈음 맞히기 · 틀린 한자 다시 풀기" },
];
export function HanjaMenuScreen({ onSelect, onBack }: { onSelect: (id: HanjaMenuId) => void; onBack: () => void }) {
  return <MenuScreen title="한자" items={HANJA_ITEMS} onSelect={onSelect} onBack={onBack} layout="list" />;
}

// 공부하기 > 영어
export type EnglishMenuId = "alphabet" | "phonicsQuiz";
const ENGLISH_ITEMS: MenuItem<EnglishMenuId>[] = [
  { id: "alphabet", name: "알파벳", emoji: "Aa", desc: "A ~ Z 카드" },
  { id: "phonicsQuiz", name: "파닉스 퀴즈", emoji: "🎧", desc: "소리 듣고 글자 맞히기" },
];
export function EnglishMenuScreen({ onSelect, onBack }: { onSelect: (id: EnglishMenuId) => void; onBack: () => void }) {
  return <MenuScreen title="영어" items={ENGLISH_ITEMS} onSelect={onSelect} onBack={onBack} layout="list" />;
}

const styles = StyleSheet.create({
  wrap: M.wrap,
  title: M.title,
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12, width: 260 },
  item: M.squareCard,
  row: M.listCard,
  rowName: M.listName,
  rowDesc: M.listDesc,
  emoji: M.squareEmoji,
  name: M.squareName,
});
