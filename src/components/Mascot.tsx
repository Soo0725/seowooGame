import { Image, ImageSourcePropType, StyleSheet, Text, View } from "react-native";

// 캐릭터 이미지를 쓰려면:
// 1) assets/mascot/mascot.png 파일을 넣고
// 2) 아래 MASCOT_IMAGE 를 require("../../assets/mascot/mascot.png") 로 바꾸세요.
// (null 이면 아래 이모지가 나옵니다)
const MASCOT_IMAGE: ImageSourcePropType | null = require("../../assets/mascot/mascot.png");
const FALLBACK_EMOJI = "👧🏻";

type Props = { size?: number; message?: string };

export function Mascot({ size = 80, message }: Props) {
  return (
    <View style={styles.wrap}>
      {MASCOT_IMAGE ? (
        <Image
          source={MASCOT_IMAGE}
          style={{ width: size, height: size, borderRadius: size / 2 }}
          resizeMode="cover"
        />
      ) : (
        <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2 }]}>
          <Text style={{ fontSize: size * 0.6 }}>{FALLBACK_EMOJI}</Text>
        </View>
      )}
      {message ? (
        <View style={styles.bubble}>
          <Text style={styles.bubbleText}>{message}</Text>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { flexDirection: "row", alignItems: "center", gap: 10 },
  circle: { backgroundColor: "rgba(234,245,255,0.9)", alignItems: "center", justifyContent: "center" },
  bubble: { backgroundColor: "rgba(234,245,255,0.85)", borderRadius: 18, paddingHorizontal: 14, paddingVertical: 8 },
  bubbleText: { fontSize: 16, fontWeight: "600", color: "#3B6E94" },
});
