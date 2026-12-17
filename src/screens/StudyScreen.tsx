import { Pressable, StyleSheet, Text, View } from "react-native";
import { BackButton } from "../components/BackButton";
import { C } from "../theme";

export type StudyId = "hanja" | "alphabet" | "phonicsQuiz";

const ITEMS: { id: StudyId; name: string; emoji: string }[] = [
  { id: "hanja", name: "8급 한자", emoji: "王" },
  { id: "alphabet", name: "알파벳", emoji: "Aa" },
  { id: "phonicsQuiz", name: "파닉스 퀴즈", emoji: "🎧" },
];

type Props = { onSelect: (id: StudyId) => void; onBack: () => void };

export function StudyScreen({ onSelect, onBack }: Props) {
  return (
    <View style={styles.wrap}>
      <BackButton onPress={onBack} label="← 처음으로" />
      <Text style={styles.title}>뭘 공부할까?</Text>
      <View style={styles.grid}>
        {ITEMS.map((s) => (
          <Pressable key={s.id} onPress={() => onSelect(s.id)} style={styles.item}>
            <Text style={styles.emoji}>{s.emoji}</Text>
            <Text style={styles.name}>{s.name}</Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center", gap: 16 },
  title: { fontSize: 24, fontWeight: "800", color: C.skyDark },
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12, width: 260 },
  item: { width: 124, height: 124, borderRadius: 22, alignItems: "center", justifyContent: "center", backgroundColor: "rgba(244,249,255,0.55)", borderWidth: 1.5, borderColor: C.sky },
  emoji: { fontSize: 40, color: C.text },
  name: { fontSize: 18, fontWeight: "800", color: C.text, marginTop: 4 },
});
