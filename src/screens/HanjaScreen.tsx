import * as Speech from "expo-speech";
import { StyleSheet, Text } from "react-native";
import { SvgXml } from "react-native-svg";
import { CARD_IMAGE_SIZE, CardDeck } from "../components/CardDeck";
import { HANJA_8, Hanja } from "../data/hanja8";
import { HANJA_IMAGES } from "../data/hanjaImages";
import { C } from "../theme";

// "남자(사내)" → "남자 남": 괄호 안 내용은 읽지 않는다
function speak(h: Hanja) {
  Speech.stop();
  Speech.speak(`${h.meaning.replace(/\([^)]*\)/g, "").trim()} ${h.sound}`, { language: "ko-KR", rate: 0.85 });
}

export function HanjaScreen({ onBack }: { onBack: () => void }) {
  return (
    <CardDeck
      title="한자 카드"
      items={HANJA_8}
      keyOf={(h) => h.char}
      renderFront={(h, k) => <Text style={[styles.char, { fontSize: 140 * k, lineHeight: 190 * k }]}>{h.char}</Text>}
      renderReading={(h, k) => (
        <Text style={[styles.meaning, { fontSize: 22 * k }]}>
          {h.meaning} <Text style={[styles.sound, { fontSize: 28 * k }]}>{h.sound}</Text>
        </Text>
      )}
      renderImage={(h, k) => {
        const xml = HANJA_IMAGES[h.char];
        return xml ? <SvgXml xml={xml} width={CARD_IMAGE_SIZE * k} height={CARD_IMAGE_SIZE * k} /> : null;
      }}
      speak={speak}
      hideLabel="음·뜻 가리기"
      onBack={onBack}
    />
  );
}

const styles = StyleSheet.create({
  char: { fontSize: 140, lineHeight: 190, color: C.text },
  meaning: { fontSize: 22, color: C.text, fontWeight: "600" },
  sound: { fontSize: 28, fontWeight: "900", color: C.skyDark },
});
