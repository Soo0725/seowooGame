import * as Speech from "expo-speech";
import { StyleSheet, Text, View } from "react-native";
import { CardDeck } from "../components/CardDeck";
import { ALPHABET, Letter } from "../data/alphabet";
import { C } from "../theme";

// "드" (파닉스 소리, 한국어 음성) → "dog" (영어 음성) 순서로 읽는다.
// 글자 이름(디)이 아니라 소리를 들려주기 위해 한글 표기를 한국어로 읽는다.
function speak(l: Letter) {
  Speech.stop();
  Speech.speak(l.ko, { language: "ko-KR", rate: 0.8 });
  Speech.speak(l.word, { language: "en-US", rate: 0.8 });
}

export function AlphabetScreen({ onBack }: { onBack: () => void }) {
  return (
    <CardDeck
      title="알파벳 카드"
      items={ALPHABET}
      keyOf={(l) => l.upper}
      renderFront={(l, k) => (
        <View style={[styles.letters, { gap: 28 * k }]}>
          <Text style={[styles.letter, { fontSize: 110 * k, lineHeight: 150 * k }]}>{l.upper}</Text>
          <Text style={[styles.letter, { fontSize: 110 * k, lineHeight: 150 * k }]}>{l.lower}</Text>
        </View>
      )}
      renderReading={(l, k) => (
        <View style={styles.reading}>
          <Text style={[styles.phonics, { fontSize: 20 * k }]}>
            /{l.ipa}/ <Text style={[styles.ko, { fontSize: 28 * k }]}>{l.ko}</Text>
          </Text>
          <Text style={[styles.word, { fontSize: 18 * k }]}>
            {l.emoji} {l.word}
          </Text>
        </View>
      )}
      speak={speak}
      hideLabel="발음 가리기"
      onBack={onBack}
    />
  );
}

const styles = StyleSheet.create({
  letters: { flexDirection: "row", alignItems: "center", gap: 28 },
  letter: { fontSize: 110, lineHeight: 150, fontWeight: "800", color: C.text },
  reading: { alignItems: "center", gap: 2 },
  phonics: { fontSize: 20, color: C.text, fontWeight: "600" },
  ko: { fontSize: 28, fontWeight: "900", color: C.skyDark },
  word: { fontSize: 18, color: C.text, fontWeight: "600" },
});
