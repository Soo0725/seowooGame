// 한자 연상 그림 (SVG 문자열, viewBox 0 0 100 100). 키는 한자 글자.
// 그림이 없는 한자는 이 목록에 넣지 않는다 (카드에 아무것도 표시하지 않음).
// 색: 하늘 #8EC9F5, 외곽선 #3B6E94, 노랑 #FFD66B, 주황 #FF9B5E, 초록 #8FD19E, 갈색 #B98A5E
const O = 'stroke="#3B6E94" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';

const svg = (body: string) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">${body}</svg>`;


const SKIN = "#FFE0C2";
const HAIR = "#8A5A3C";
const PINK = "#FFB3C7";

// 숫자 한자: 개수만큼 동그라미를 줄 맞춰 그린다 (한 줄에 놓는 개수를 rows로 지정)
function dots(rows: number[], r: number): string {
  const step = 2 * r + 6;
  let out = "";
  rows.forEach((cols, j) => {
    const y = 50 + (j - (rows.length - 1) / 2) * step;
    for (let i = 0; i < cols; i++) {
      const x = 50 + (i - (cols - 1) / 2) * step;
      out += `<circle cx="${x}" cy="${y}" r="${r}" fill="${PINK}" stroke="#3B6E94" stroke-width="2.5"/>`;
    }
  });
  return out;
}

// 얼굴 바탕 (눈, 볼, 웃는 입)
const face = (cy = 54, r = 30) =>
  `<circle cx="50" cy="${cy}" r="${r}" fill="${SKIN}" ${O}/>` +
  `<circle cx="39" cy="${cy + 2}" r="3" fill="#3B6E94"/><circle cx="61" cy="${cy + 2}" r="3" fill="#3B6E94"/>` +
  `<circle cx="32" cy="${cy + 11}" r="4.5" fill="${PINK}"/><circle cx="68" cy="${cy + 11}" r="4.5" fill="${PINK}"/>` +
  `<path d="M43 ${cy + 11} Q50 ${cy + 17} 57 ${cy + 11}" fill="none" ${O}/>`;

// 나침반: 빨간 바늘이 가리키는 쪽이 방향
const compass = (north: boolean) =>
  `<circle cx="50" cy="50" r="44" fill="#FFFFFF" ${O}/>` +
  `<path d="M50 ${north ? 30 : 70} L40 50 L60 50 Z" fill="#FF8A8A" ${O} stroke-width="2.5"/>` +
  `<path d="M50 ${north ? 70 : 30} L40 50 L60 50 Z" fill="#C9D3DC" ${O} stroke-width="2.5"/>` +
  `<circle cx="50" cy="50" r="3.5" fill="#3B6E94"/>` +
  (north
    ? `<path d="M44 24 V12 L56 24 V12" fill="none" ${O}/>`
    : `<path d="M56 78 C56 74 44 74 44 79 C44 84 56 81 56 86 C56 91 44 90 44 86" fill="none" ${O}/>`);

// 해가 뜨고 지는 모습: 지평선 위 반원 + 햇살
const horizon = (sun: string, rays: string, arrowUp: boolean) =>
  `<g stroke="${rays}" stroke-width="5" stroke-linecap="round">` +
  `<line x1="22" y1="54" x2="14" y2="49"/><line x1="34" y1="42" x2="29" y2="34"/><line x1="50" y1="38" x2="50" y2="28"/>` +
  `<line x1="66" y1="42" x2="71" y2="34"/><line x1="78" y1="54" x2="86" y2="49"/></g>` +
  `<path d="M24 70 A26 26 0 0 1 76 70 Z" fill="${sun}" ${O}/>` +
  `<line x1="8" y1="70" x2="92" y2="70" ${O}/>` +
  (arrowUp
    ? `<path d="M50 92 V78 M43 85 L50 78 L57 85" fill="none" ${O}/>`
    : `<path d="M50 78 V92 M43 85 L50 92 L57 85" fill="none" ${O}/>`);

const bar = (x: number, y: number) =>
  `<path d="M${x + 4} ${y} H${x + 36} L${x + 40} ${y + 24} H${x} Z" fill="#FFD66B" ${O}/>` +
  `<path d="M${x + 9} ${y + 6} H${x + 20}" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>`;

export const HANJA_IMAGES: Record<string, string> = {
  // 해
  日: svg(
    `<g stroke="#FF9B5E" stroke-width="5" stroke-linecap="round">` +
      `<line x1="84" y1="50" x2="95" y2="50"/><line x1="74" y1="74" x2="82" y2="82"/>` +
      `<line x1="50" y1="84" x2="50" y2="95"/><line x1="26" y1="74" x2="18" y2="82"/>` +
      `<line x1="16" y1="50" x2="5" y2="50"/><line x1="26" y1="26" x2="18" y2="18"/>` +
      `<line x1="50" y1="16" x2="50" y2="5"/><line x1="74" y1="26" x2="82" y2="18"/></g>` +
      `<circle cx="50" cy="50" r="27" fill="#FFD66B" ${O}/>` +
      `<circle cx="41" cy="47" r="3" fill="#3B6E94"/><circle cx="59" cy="47" r="3" fill="#3B6E94"/>` +
      `<path d="M41 57 Q50 65 59 57" fill="none" ${O}/>`,
  ),
  // 달
  月: svg(
    `<path d="M62 10 A40 40 0 1 0 90 64 A32 32 0 1 1 62 10 Z" fill="#FFD66B" ${O}/>` +
      `<circle cx="30" cy="50" r="3" fill="#3B6E94"/>` +
      `<path d="M26 62 Q34 68 40 60" fill="none" ${O}/>` +
      `<path d="M80 18 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#FFD66B" ${O}/>`,
  ),
  // 불
  火: svg(
    `<path d="M50 8 C58 28 80 38 80 62 C80 80 67 93 50 93 C33 93 20 80 20 62 C20 47 31 39 37 27 C41 35 44 39 47 40 C49 31 49 20 50 8 Z" fill="#FF9B5E" ${O}/>` +
      `<path d="M50 50 C56 61 65 66 65 77 C65 85 58 89 50 89 C42 89 35 85 35 77 C35 66 45 61 50 50 Z" fill="#FFD66B" ${O}/>`,
  ),
  // 물
  水: svg(
    `<path d="M50 9 C50 9 20 46 20 65 C20 82 33 93 50 93 C67 93 80 82 80 65 C80 46 50 9 50 9 Z" fill="#8EC9F5" ${O}/>` +
      `<path d="M34 66 C34 74 40 80 47 82" fill="none" stroke="#FFFFFF" stroke-width="5" stroke-linecap="round"/>`,
  ),
  // 나무
  木: svg(
    `<rect x="43" y="52" width="14" height="40" rx="3" fill="#B98A5E" ${O}/>` +
      `<g ${O} stroke-width="6" fill="#8FD19E"><circle cx="50" cy="32" r="24"/><circle cx="30" cy="50" r="19"/><circle cx="70" cy="50" r="19"/></g>` +
      `<g fill="#8FD19E"><circle cx="50" cy="32" r="24"/><circle cx="30" cy="50" r="19"/><circle cx="70" cy="50" r="19"/></g>`,
  ),
  // ── 숫자: 개수만큼 동그라미 ──
  一: svg(dots([1], 14)),
  二: svg(dots([2], 14)),
  三: svg(dots([3], 14)),
  四: svg(dots([2, 2], 14)),
  五: svg(dots([3, 2], 13)),
  六: svg(dots([3, 3], 13)),
  七: svg(dots([4, 3], 10)),
  八: svg(dots([4, 4], 10)),
  九: svg(dots([3, 3, 3], 11)),
  十: svg(dots([5, 5], 7.5)),

  // ── 사람 ──
  // 사람: 人 모양으로 다리를 벌린 사람
  人: svg(
    `<g fill="none" stroke-linecap="round"><path d="M50 46 L28 90 M50 46 L72 90" stroke="#3B6E94" stroke-width="19"/>` +
      `<path d="M50 46 L28 90 M50 46 L72 90" stroke="#8EC9F5" stroke-width="13"/></g>` +
      `<circle cx="50" cy="25" r="14" fill="${SKIN}" ${O}/>` +
      `<circle cx="45" cy="25" r="2" fill="#3B6E94"/><circle cx="55" cy="25" r="2" fill="#3B6E94"/>`,
  ),
  // 남자: 짧은 머리 남자아이
  男: svg(
    face() +
      `<path d="M21 50 C19 26 36 18 50 18 C66 18 82 26 79 50 C72 40 62 34 50 34 C38 34 28 40 21 50 Z" fill="${HAIR}" ${O}/>` +
      `<path d="M46 20 L50 8 L56 20" fill="${HAIR}" ${O}/>`,
  ),
  // 여자: 양갈래 머리에 리본
  女: svg(
    `<ellipse cx="13" cy="62" rx="9" ry="17" fill="${HAIR}" ${O}/><ellipse cx="87" cy="62" rx="9" ry="17" fill="${HAIR}" ${O}/>` +
      face() +
      `<path d="M21 50 C19 26 36 18 50 18 C66 18 82 26 79 50 C70 42 62 38 50 38 C38 38 30 42 21 50 Z" fill="${HAIR}" ${O}/>` +
      `<circle cx="20" cy="46" r="6" fill="${PINK}" ${O}/><circle cx="80" cy="46" r="6" fill="${PINK}" ${O}/>`,
  ),
  // 어머니: 긴 머리 + 하트
  母: svg(
    `<path d="M16 56 C14 18 86 18 84 56 L87 90 Q50 97 13 90 Z" fill="${HAIR}" ${O}/>` +
      face(54, 27) +
      `<path d="M20 52 C22 26 38 22 50 22 C62 22 78 26 80 52 C70 40 60 36 50 36 C40 36 30 40 20 52 Z" fill="${HAIR}" ${O}/>` +
      `<path d="M80 92 C66 84 68 71 75 71 C78 71 80 73 80 75 C80 73 82 71 85 71 C92 71 94 84 80 92 Z" fill="${PINK}" ${O} stroke-width="2.5"/>`,
  ),
  // 아버지: 안경과 콧수염
  父: svg(
    face() +
      `<path d="M21 50 C19 26 36 18 50 18 C66 18 82 26 79 50 C72 40 62 34 50 34 C38 34 28 40 21 50 Z" fill="${HAIR}" ${O}/>` +
      `<g fill="none" ${O} stroke-width="2.5"><circle cx="39" cy="56" r="8"/><circle cx="61" cy="56" r="8"/><path d="M47 56 H53"/></g>` +
      `<path d="M40 69 Q45 65 50 68 Q55 65 60 69 Q55 72 50 70 Q45 72 40 69 Z" fill="${HAIR}"/>`,
  ),
  // 아들: 머리카락 한 가닥 있는 아기
  子: svg(
    face(56, 32) +
      `<path d="M50 24 Q42 12 52 8 Q58 14 52 18" fill="none" stroke="${HAIR}" stroke-width="4" stroke-linecap="round"/>` +
      `<path d="M44 70 Q50 78 56 70 Z" fill="#FF8A8A" ${O} stroke-width="2.5"/>`,
  ),
  // 형: 키 큰 형 (모자 쓴 큰 아이)
  兄: svg(
    `<path d="M30 94 V66 Q30 46 50 46 Q70 46 70 66 V94 Z" fill="#8EC9F5" ${O}/>` +
      `<circle cx="50" cy="28" r="17" fill="${SKIN}" ${O}/>` +
      `<circle cx="44" cy="30" r="2.3" fill="#3B6E94"/><circle cx="56" cy="30" r="2.3" fill="#3B6E94"/>` +
      `<path d="M45 37 Q50 41 55 37" fill="none" ${O} stroke-width="2.5"/>` +
      `<path d="M33 24 C33 8 67 8 67 24 Z" fill="#FF9B5E" ${O}/><path d="M60 22 H78" ${O} stroke-width="5"/>` +
      `<path d="M50 56 l3 6 7 1 -5 5 1 7 -6 -3 -6 3 1 -7 -5 -5 7 -1z" fill="#FFD66B" ${O} stroke-width="2"/>`,
  ),
  // 아우: 풍선을 든 작은 동생
  弟: svg(
    `<path d="M32 94 V78 Q32 64 46 64 Q60 64 60 78 V94 Z" fill="${PINK}" ${O}/>` +
      `<circle cx="46" cy="50" r="13" fill="${SKIN}" ${O}/>` +
      `<circle cx="41" cy="52" r="2" fill="#3B6E94"/><circle cx="51" cy="52" r="2" fill="#3B6E94"/>` +
      `<path d="M41 58 Q46 62 51 58" fill="none" ${O} stroke-width="2.5"/>` +
      `<path d="M34 46 C34 34 58 34 58 46 C52 42 40 42 34 46 Z" fill="${HAIR}" ${O} stroke-width="2.5"/>` +
      `<path d="M60 74 Q70 56 78 40" fill="none" ${O} stroke-width="2.5"/>` +
      `<ellipse cx="78" cy="26" rx="13" ry="15" fill="#FF8A8A" ${O}/>`,
  ),

  // ── 방위 ──
  東: svg(horizon("#FFD66B", "#FF9B5E", true)),
  西: svg(horizon("#FF9B5E", "#FF8A8A", false)),
  南: svg(compass(false)),
  北: svg(compass(true)),

  // ── 사물 ──
  // 문
  門: svg(
    `<path d="M8 22 L50 6 L92 22 Z" fill="#FF9B5E" ${O}/>` +
      `<rect x="14" y="22" width="72" height="70" rx="3" fill="#B98A5E" ${O}/>` +
      `<rect x="20" y="28" width="28" height="64" fill="#E0B07A" ${O} stroke-width="2.5"/><rect x="52" y="28" width="28" height="64" fill="#E0B07A" ${O} stroke-width="2.5"/>` +
      `<circle cx="43" cy="62" r="3" fill="#FFD66B" ${O} stroke-width="2"/><circle cx="57" cy="62" r="3" fill="#FFD66B" ${O} stroke-width="2"/>`,
  ),
  // 쇠(금): 금괴 쌓기
  金: svg(
    bar(8, 62) + bar(52, 62) + bar(30, 36) +
      `<path d="M84 14 l2 5 5 2 -5 2 -2 5 -2 -5 -5 -2 5 -2z" fill="#FFD66B" ${O} stroke-width="2"/>`,
  ),
  // 흙: 봉긋한 흙더미에서 새싹
  土: svg(
    `<path d="M6 90 Q50 38 94 90 Z" fill="#B98A5E" ${O}/>` +
      `<path d="M50 66 V44" fill="none" stroke="#3B6E94" stroke-width="3" stroke-linecap="round"/>` +
      `<path d="M50 50 C39 50 33 43 33 34 C44 34 50 41 50 50 Z" fill="#8FD19E" ${O} stroke-width="2.5"/>` +
      `<path d="M50 44 C61 44 67 37 67 28 C56 28 50 35 50 44 Z" fill="#8FD19E" ${O} stroke-width="2.5"/>`,
  ),
};
