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
        <Text style={styles.cardDesc}>한자 · 알파벳 · 파닉스 퀴즈</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { alignItems: "center", gap: 12 },
  title: { fontSize: 26, fontWeight: "800", color: C.skyDark, marginBottom: 4 },
  card: { width: 240, paddingVertical: 14, borderRadius: 22, alignItems: "center", borderWidth: 1.5 },
  game: { backgroundColor: "rgba(244,249,255,0.55)", borderColor: C.sky },
  study: { backgroundColor: "rgba(255,245,248,0.55)", borderColor: C.pink },
  emoji: { fontSize: 34 },
  cardTitle: { fontSize: 20, fontWeight: "800", color: C.text, marginTop: 2 },
  cardDesc: { fontSize: 12, color: C.muted, marginTop: 2 },
});
