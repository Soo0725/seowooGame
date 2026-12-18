import { createAudioPlayer, setAudioModeAsync } from "expo-audio";
import { Platform } from "react-native";

const WIN_SOUND = require("../../assets/sounds/win.wav");

// iOS: 음성이 앱의 오디오 세션을 같이 쓰게 해서 효과음과 충돌하지 않게 한다 (다른 플랫폼은 무시)
export const SPEECH_OPTS = { useApplicationAudioSession: true };

// 효과음은 재생할 때마다 새 플레이어를 만들어 쓴다.
// (한 플레이어를 되감아 재사용하면 iOS에서 두 번째부터 소리가 안 나는 경우가 있음)
export async function playWin() {
  // 아이폰: 음성(TTS)이 끝나면 오디오 세션이 꺼질 수 있어서, 재생 직전에 다시 켜 준다.
  // 웹(사파리)은 터치 직후 즉시 재생해야 하므로 기다리지 않는다.
  if (Platform.OS !== "web") {
    await setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});
  }
  const player = createAudioPlayer(WIN_SOUND);
  let done = false;
  const release = () => {
    if (done) return;
    done = true;
    try {
      player.remove();
    } catch {}
  };
  player.addListener("playbackStatusUpdate", (st) => {
    if (st.didJustFinish) release();
  });
  setTimeout(release, 4000); // 안전장치
  player.play();
}

