import { Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { C } from "../theme";

export type Crumb = { label: string; onPress?: () => void };

// 뒤로가기 버튼과 같은 높이(top 16)의 오른쪽 끝에 현재 위치를 보여주는 메뉴 경로. 마지막 항목은 현재 화면.
export function Breadcrumb({ items }: { items: Crumb[] }) {
  // 절대 위치는 부모의 padding(안전 영역)을 포함하지 않으므로 직접 더해 준다 (뒤로가기 버튼은 화면 안에 있어 이미 반영됨)
  const insets = useSafeAreaInsets();
  return (
    <View style={[styles.wrap, { top: insets.top + BAR_TOP }]} pointerEvents="box-none">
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

const BAR_TOP = 16;

const styles = StyleSheet.create({
  wrap: { position: "absolute", right: 20, height: 38, flexDirection: "row", justifyContent: "flex-end", alignItems: "center" },
  row: { flexDirection: "row", alignItems: "center" },
  sep: { fontSize: 14, color: C.skyDark, marginHorizontal: 6 },
  text: { fontSize: 14, fontWeight: "600", color: C.skyDark },
  current: { fontWeight: "800", color: C.text },
});
