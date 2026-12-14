import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { Image, StyleSheet, View } from "react-native";
import { GomokuScreen } from "./src/games/gomoku/GomokuScreen";
import { GameListScreen } from "./src/screens/GameListScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { StudyScreen } from "./src/screens/StudyScreen";
import { C } from "./src/theme";

type Screen = "home" | "games" | "study" | "gomoku";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");

  return (
    <View style={styles.bg}>
      {/* 원본 크기로 넘치지 않도록 width/height를 100%로 고정 (모바일 Safari 축소 방지) */}
      <Image
        source={require("./assets/background.jpg")}
        style={styles.bgImage}
        resizeMode="cover"
      />
      {/* 글자가 잘 보이도록 배경 위에 옅은 흰 막을 덮음 */}
      <View style={styles.container}>
        {screen === "home" && (
          <HomeScreen onGame={() => setScreen("games")} onStudy={() => setScreen("study")} />
        )}
        {screen === "games" && (
          <GameListScreen onSelect={(id) => setScreen(id)} onBack={() => setScreen("home")} />
        )}
        {screen === "study" && <StudyScreen onBack={() => setScreen("home")} />}
        {screen === "gomoku" && <GomokuScreen onExit={() => setScreen("games")} />}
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
