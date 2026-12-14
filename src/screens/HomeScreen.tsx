import { Pressable, StyleSheet, Text, View } from "react-native";
import { Mascot } from "../components/Mascot";
import { C } from "../theme";

type Props = { onStudy: () => void; onGame: () => void };

export function HomeScreen({ onStudy, onGame }: Props) {
  return (
    <View style={styles.wrap}>
      <Mascot size={96} message="오늘은 뭐 할까?" />
      <Text style={styles.title}>서우 놀이터</Text>
      <Pressable onPress={onGame} style={[styles.card, styles.game]}>
        <Text style={styles.emoji}>🎮</Text>
        <Text style={styles.cardTitle}>게임하기</Text>
        <Text style={styles.cardDesc}>오목 · 바둑 · 장기 · 체스</Text>
      </Pressable>
      <Pressable onPress={onStudy} style={[styles.card, styles.study]}>
        <Text style={styles.emoji}>📚</Text>
        <Text style={styles.cardTitle}>공부하기</Text>
        <Text style={styles.cardDesc}>준비 중이에요</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", gap: 16 },
  title: { fontSize: 30, fontWeight: "800", color: C.skyDark, marginBottom: 6 },
  card: { width: 300, paddingVertical: 22, borderRadius: 28, alignItems: "center", borderWidth: 2 },
  game: { backgroundColor: C.softA, borderColor: C.sky },
  study: { backgroundColor: "rgba(255,245,248,0.8)", borderColor: C.pink },
  emoji: { fontSize: 44 },
  cardTitle: { fontSize: 26, fontWeight: "800", color: C.text, marginTop: 4 },
  cardDesc: { fontSize: 14, color: C.muted, marginTop: 2 },
});
