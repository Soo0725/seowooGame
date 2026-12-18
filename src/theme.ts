import { useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
export const C = {
  bg: "#FFFFFF",
  soft: "#F4F9FF",
  line: "#D6E6F5",
  sky: "#8EC9F5",
  skyDark: "#3B6E94",
  pink: "#FFB3C7",
  gray: "#C9D3DC",
  text: "#2B3A47",
  muted: "#9AA9B6",
  // 반투명 버전 (뒤 배경이 살짝 비치도록)
  skyA: "rgba(142,201,245,0.85)",
  grayA: "rgba(201,211,220,0.85)",
  softA: "rgba(244,249,255,0.8)",
};

// 화면 위쪽에는 뒤로가기 버튼·메뉴 경로 줄(top 16 ~ 54, 안전 영역 아래)이 있으므로, 내용은 그 아래에서 시작한다.
export const PAD = { top: 62, bottom: 32 };

// 메뉴·선택 화면 공통 스타일 (화면마다 따로 정하지 말고 여기 값을 쓴다)
export const M = {
  /** 화면 전체 틀 */
  wrap: { flex: 1, alignSelf: "stretch", alignItems: "center", justifyContent: "center", gap: 16, paddingTop: PAD.top, paddingBottom: PAD.bottom } as const,
  /** 화면 제목 */
  title: { fontSize: 24, fontWeight: "800", color: C.skyDark } as const,
  /** 제목 아래 안내 문구 (예: "단계를 골라요") */
  status: { fontSize: 16, fontWeight: "600", color: C.text } as const,
  /** 가로로 긴 메뉴 카드 */
  listCard: {
    width: 240,
    paddingVertical: 12,
    borderRadius: 22,
    alignItems: "center",
    backgroundColor: "rgba(244,249,255,0.55)",
    borderWidth: 1.5,
    borderColor: C.sky,
  } as const,
  listName: { fontSize: 18, fontWeight: "800", color: C.skyDark } as const,
  listDesc: { fontSize: 12, color: C.text, marginTop: 2 } as const,
  /** 정사각 메뉴 카드 */
  squareCard: {
    width: 124,
    height: 124,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(244,249,255,0.55)",
    borderWidth: 1.5,
    borderColor: C.sky,
  } as const,
  squareEmoji: { fontSize: 34, color: C.text } as const,
  squareName: { fontSize: 18, fontWeight: "800", color: C.text, marginTop: 4 } as const,
};

// 안전 영역(노치·하단 바)을 뺀, 화면 내용이 실제로 쓸 수 있는 높이
export function useUsableHeight() {
  const { height } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  return height - insets.top - insets.bottom;
}
