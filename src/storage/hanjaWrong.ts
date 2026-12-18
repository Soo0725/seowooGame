import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "hanja8-wrong";

// 한자별 "틀린 점수": 틀리면 +1, 맞히면 -1 (0 아래로는 안 내려감). 1 이상이면 틀린 한자.
export type WrongMap = Record<string, number>;

export async function loadWrong(): Promise<WrongMap> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const data = raw ? JSON.parse(raw) : {};
    return data && typeof data === "object" ? data : {};
  } catch {
    return {};
  }
}

export async function recordAnswer(char: string, correct: boolean): Promise<void> {
  try {
    const data = await loadWrong();
    const next = Math.max(0, (data[char] ?? 0) + (correct ? -1 : 1));
    if (next === 0) delete data[char];
    else data[char] = next;
    await AsyncStorage.setItem(KEY, JSON.stringify(data));
  } catch {
    // 저장 실패해도 퀴즈는 계속 진행
  }
}
