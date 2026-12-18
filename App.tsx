import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { SafeAreaProvider, useSafeAreaInsets } from "react-native-safe-area-context";
import { Image, StyleSheet, View } from "react-native";
import { Breadcrumb, Crumb } from "./src/components/Breadcrumb";
import { AlphabetScreen } from "./src/screens/AlphabetScreen";
import { GomokuScreen } from "./src/games/gomoku/GomokuScreen";
import { GameListScreen } from "./src/screens/GameListScreen";
import { HanjaScreen } from "./src/screens/HanjaScreen";
import { HanjaQuizScreen } from "./src/screens/HanjaQuizScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { PhonicsQuizScreen } from "./src/screens/PhonicsQuizScreen";
import { EnglishMenuScreen, HanjaMenuScreen, StudyScreen } from "./src/screens/StudyScreen";
import { C } from "./src/theme";

type Screen = "home" | "games" | "study" | "hanjaMenu" | "englishMenu" | "hanja" | "hanjaQuiz" | "alphabet" | "phonicsQuiz" | "gomoku";

export default function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const insets = useSafeAreaInsets(); // 노치·상태 표시줄·하단 바 높이 (웹은 0)
  const [screen, setScreen] = useState<Screen>("home");

  // 모든 화면 공통: 메뉴 경로 (앞쪽 항목은 눌러서 해당 메뉴로 이동, 홈은 표시 안 함)
  // 공부하기 하위 화면의 메뉴 경로 (앞쪽 항목은 눌러서 해당 메뉴로 이동)
  const study: Crumb = { label: "공부하기", onPress: () => setScreen("study") };
  const hanjaMenu: Crumb = { label: "한자", onPress: () => setScreen("hanjaMenu") };
  const englishMenu: Crumb = { label: "영어", onPress: () => setScreen("englishMenu") };
  const games: Crumb = { label: "게임하기", onPress: () => setScreen("games") };
  const crumbs: Partial<Record<Screen, Crumb[]>> = {
    games: [{ label: "게임하기" }],
    gomoku: [games, { label: "오목" }],
    study: [{ label: "공부하기" }],
    hanjaMenu: [study, { label: "한자" }],
    englishMenu: [study, { label: "영어" }],
    hanja: [study, hanjaMenu, { label: "8급 한자 카드" }],
    hanjaQuiz: [study, hanjaMenu, { label: "한자 퀴즈" }],
    alphabet: [study, englishMenu, { label: "알파벳" }],
    phonicsQuiz: [study, englishMenu, { label: "파닉스 퀴즈" }],
  };

  return (
    <View style={styles.bg}>
      {/* 원본 크기로 넘치지 않도록 width/height를 100%로 고정 (모바일 Safari 축소 방지) */}
      <Image
        source={require("./assets/background.jpg")}
        style={styles.bgImage}
        resizeMode="cover"
      />
      {/* 글자가 잘 보이도록 배경 위에 옅은 흰 막을 덮음 */}
      <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
        {screen === "home" && (
          <HomeScreen onGame={() => setScreen("games")} onStudy={() => setScreen("study")} />
        )}
        {screen === "games" && (
          <GameListScreen onSelect={(id) => setScreen(id)} onBack={() => setScreen("home")} />
        )}
        {screen === "study" && (
          <StudyScreen onSelect={(id) => setScreen(id)} onBack={() => setScreen("home")} />
        )}
        {screen === "hanjaMenu" && (
          <HanjaMenuScreen onSelect={(id) => setScreen(id)} onBack={() => setScreen("study")} />
        )}
        {screen === "englishMenu" && (
          <EnglishMenuScreen onSelect={(id) => setScreen(id)} onBack={() => setScreen("study")} />
        )}
        {screen === "hanja" && <HanjaScreen onBack={() => setScreen("hanjaMenu")} />}
        {screen === "hanjaQuiz" && <HanjaQuizScreen onBack={() => setScreen("hanjaMenu")} />}
        {screen === "alphabet" && <AlphabetScreen onBack={() => setScreen("englishMenu")} />}
        {screen === "phonicsQuiz" && <PhonicsQuizScreen onBack={() => setScreen("englishMenu")} />}
        {screen === "gomoku" && <GomokuScreen onExit={() => setScreen("games")} />}
        {crumbs[screen] && <Breadcrumb items={crumbs[screen]} />}
        <StatusBar style="dark" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, width: "100%", backgroundColor: C.bg, overflow: "hidden" },
  bgImage: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%" },
  container: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.6)",
    alignItems: "center",
    justifyContent: "center",
  },
});
