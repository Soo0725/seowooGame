import { Pressable, StyleSheet, Text, View } from "react-native";
import { BackButton } from "../components/BackButton";
import { C, M } from "../theme";

export type GameId = "gomoku";

type Item = { id: GameId | "baduk" | "janggi" | "chess"; name: string; emoji: string; ready: boolean };

const GAMES: Item[] = [
  { id: "gomoku", name: "오목", emoji: "⚫", ready: true },
  { id: "baduk", name: "바둑", emoji: "⚪", ready: false },
  { id: "janggi", name: "장기", emoji: "🀄", ready: false },
  { id: "chess", name: "체스", emoji: "♟️", ready: false },
];

type Props = { onSelect: (id: GameId) => void; onBack: () => void };

export function GameListScreen({ onSelect, onBack }: Props) {
  return (
    <View style={styles.wrap}>
      <BackButton onPress={onBack} label="← 처음으로" />
      <Text style={styles.title}>어떤 게임 할까?</Text>
      <View style={styles.grid}>
        {GAMES.map((g) => (
          <Pressable
            key={g.id}
            disabled={!g.ready}
            onPress={() => g.id === "gomoku" && onSelect(g.id)}
            style={[styles.item, !g.ready && styles.disabled]}
          >
            <Text style={styles.emoji}>{g.emoji}</Text>
            <Text style={styles.name}>{g.name}</Text>
            {!g.ready && <Text style={styles.soon}>준비 중</Text>}
          </Pressable>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: M.wrap,
  title: M.title,
  grid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "center", gap: 12, width: 260 },
  item: M.squareCard,
  disabled: { backgroundColor: "rgba(247,248,249,0.45)", borderColor: C.line },
  emoji: M.squareEmoji,
  name: M.squareName,
  soon: { fontSize: 11, color: C.muted, marginTop: 2 },
});
