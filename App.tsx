import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import { ImageBackground, StyleSheet, View } from "react-native";
import { GomokuScreen } from "./src/games/gomoku/GomokuScreen";
import { GameListScreen } from "./src/screens/GameListScreen";
import { HomeScreen } from "./src/screens/HomeScreen";
import { StudyScreen } from "./src/screens/StudyScreen";
import { C } from "./src/theme";

type Screen = "home" | "games" | "study" | "gomoku";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");

  return (
    <ImageBackground
      source={require("./assets/background.jpg")}
      style={styles.bg}
      resizeMode="cover"
    >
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
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: C.bg },
  container: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.6)",
    alignItems: "center",
    justifyContent: "center",
  },
});
