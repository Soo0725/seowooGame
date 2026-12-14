import { StyleSheet, Text, View } from "react-native";
import { BackButton } from "../components/BackButton";
import { Mascot } from "../components/Mascot";
import { C } from "../theme";

export function StudyScreen({ onBack }: { onBack: () => void }) {
  return (
    <View style={styles.wrap}>
      <BackButton onPress={onBack} label="← 처음으로" />
      <Mascot size={96} message="곧 만나요!" />
      <Text style={styles.title}>공부하기</Text>
      <Text style={styles.desc}>재미있는 공부 프로그램을 준비하고 있어요</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center", gap: 14 },
  title: { fontSize: 28, fontWeight: "800", color: C.skyDark },
  desc: { fontSize: 16, color: C.text },
});
