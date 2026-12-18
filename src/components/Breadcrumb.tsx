import { Pressable, StyleSheet, Text, View } from "react-native";
import { C } from "../theme";

export type Crumb = { label: string; onPress?: () => void };

// 뒤로가기 버튼과 같은 높이(top 72)의 오른쪽 끝에 현재 위치를 보여주는 메뉴 경로. 마지막 항목은 현재 화면.
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <View style={styles.wrap} pointerEvents="box-none">
      {items.map((c, i) => {
        const last = i === items.length - 1;
        return (
          <View key={c.label} style={styles.row}>
            {i > 0 && <Text style={styles.sep}>›</Text>}
            <Pressable onPress={c.onPress} disabled={last || !c.onPress} hitSlop={6}>
              <Text style={[styles.text, last && styles.current]}>{c.label}</Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: "absolute", top: 72, right: 20, height: 38, flexDirection: "row", justifyContent: "flex-end", alignItems: "center" },
  row: { flexDirection: "row", alignItems: "center" },
  sep: { fontSize: 14, color: C.skyDark, marginHorizontal: 6 },
  text: { fontSize: 14, fontWeight: "600", color: C.skyDark },
  current: { fontWeight: "800", color: C.text },
});
