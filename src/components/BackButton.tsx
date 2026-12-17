import { Pressable, StyleSheet, Text } from "react-native";
import { C } from "../theme";

export function BackButton({ onPress, label = "← 뒤로" }: { onPress: () => void; label?: string }) {
  return (
    <Pressable onPress={onPress} style={styles.btn} hitSlop={8}>
      <Text style={styles.text}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  btn: { position: "absolute", top: 72, left: 20, paddingVertical: 9, paddingHorizontal: 16, borderRadius: 20, backgroundColor: "rgba(244,249,255,0.55)" },
  text: { fontSize: 16, fontWeight: "700", color: C.skyDark },
});
