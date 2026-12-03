/**
 * 여행 통역: lines a Korean traveller in Japan says often, pinned to polite Japanese
 * (no translator, no waiting). Same shape as the clinic presets in prepare.ts.
 */
export type TravelPreset = { group: string; ko: string; ja: string };

export const TRAVEL_GROUPS: string[] = ["인사·기본", "식당", "쇼핑", "교통", "숙소", "길·화장실", "긴급"];

export const TRAVEL_PRESETS: TravelPreset[] = [
  { group: "인사·기본", ko: "안녕하세요", ja: "こんにちは" },
  { group: "인사·기본", ko: "감사합니다", ja: "ありがとうございます" },
  { group: "인사·기본", ko: "실례합니다", ja: "すみません" },
  { group: "인사·기본", ko: "죄송합니다", ja: "申し訳ありません" },
  { group: "인사·기본", ko: "일본어를 잘 못해요", ja: "日本語があまり話せません" },
  { group: "인사·기본", ko: "천천히 말해 주세요", ja: "ゆっくり話してください" },
  { group: "인사·기본", ko: "이 화면을 봐 주세요", ja: "この画面を見てください" },
  { group: "인사·기본", ko: "화면 버튼을 눌러서 대답해 주세요", ja: "画面のボタンを押して答えてください" },
  { group: "인사·기본", ko: "여기에 써 주세요", ja: "ここに書いてください" },

  { group: "식당", ko: "두 명이에요", ja: "2人です" },
  { group: "식당", ko: "메뉴판 주세요", ja: "メニューをください" },
  { group: "식당", ko: "추천 메뉴가 뭐예요?", ja: "おすすめは何ですか？" },
  { group: "식당", ko: "이거 주세요", ja: "これをください" },
  { group: "식당", ko: "물 주세요", ja: "お水をください" },
  { group: "식당", ko: "얼마나 기다려야 해요?", ja: "どのくらい待ちますか？" },
  { group: "식당", ko: "알레르기가 있어요", ja: "アレルギーがあります" },
  { group: "식당", ko: "와사비 빼 주세요", ja: "わさび抜きでお願いします" },
  { group: "식당", ko: "포장돼요?", ja: "持ち帰りできますか？" },
  { group: "식당", ko: "계산해 주세요", ja: "お会計をお願いします" },
  { group: "식당", ko: "카드 돼요?", ja: "カードは使えますか？" },
  { group: "식당", ko: "맛있어요", ja: "おいしいです" },

  { group: "쇼핑", ko: "이거 얼마예요?", ja: "これはいくらですか？" },
  { group: "쇼핑", ko: "면세 돼요?", ja: "免税できますか？" },
  { group: "쇼핑", ko: "다른 색 있어요?", ja: "ほかの色はありますか？" },
  { group: "쇼핑", ko: "더 큰 사이즈 있어요?", ja: "もっと大きいサイズはありますか？" },
  { group: "쇼핑", ko: "입어 봐도 돼요?", ja: "試着してもいいですか？" },
  { group: "쇼핑", ko: "그냥 둘러볼게요", ja: "見ているだけです" },
  { group: "쇼핑", ko: "이걸로 할게요", ja: "これにします" },
  { group: "쇼핑", ko: "봉투는 필요 없어요", ja: "袋はいりません" },
  { group: "쇼핑", ko: "영수증 주세요", ja: "レシートをください" },

  { group: "교통", ko: "이 주소로 가 주세요", ja: "この住所までお願いします" },
  { group: "교통", ko: "역까지 가 주세요", ja: "駅までお願いします" },
  { group: "교통", ko: "여기서 내릴게요", ja: "ここで降ります" },
  { group: "교통", ko: "트렁크 열어 주세요", ja: "トランクを開けてください" },
  { group: "교통", ko: "얼마나 걸려요?", ja: "どのくらいかかりますか？" },
  { group: "교통", ko: "표는 어디서 사요?", ja: "切符はどこで買えますか？" },
  { group: "교통", ko: "이 전철 어디로 가요?", ja: "この電車はどこ行きですか？" },
  { group: "교통", ko: "몇 번 출구예요?", ja: "何番出口ですか？" },
  { group: "교통", ko: "몇 번 승강장이에요?", ja: "何番線ですか？" },

  { group: "숙소", ko: "체크인할게요", ja: "チェックインをお願いします" },
  { group: "숙소", ko: "예약했어요", ja: "予約しています" },
  { group: "숙소", ko: "짐 맡길 수 있어요?", ja: "荷物を預けられますか？" },
  { group: "숙소", ko: "체크아웃은 몇 시예요?", ja: "チェックアウトは何時ですか？" },
  { group: "숙소", ko: "와이파이 비밀번호 알려 주세요", ja: "Wi-Fiのパスワードを教えてください" },
  { group: "숙소", ko: "수건 더 주세요", ja: "タオルをもう少しください" },

  { group: "길·화장실", ko: "화장실 어디예요?", ja: "トイレはどこですか？" },
  { group: "길·화장실", ko: "여기가 어디예요?", ja: "ここはどこですか？" },
  { group: "길·화장실", ko: "역은 어떻게 가요?", ja: "駅へはどう行けばいいですか？" },
  { group: "길·화장실", ko: "걸어서 갈 수 있어요?", ja: "歩いて行けますか？" },
  { group: "길·화장실", ko: "지도에서 알려 주세요", ja: "地図で教えてください" },
  { group: "길·화장실", ko: "길을 잃었어요", ja: "道に迷いました" },

  { group: "긴급", ko: "도와주세요", ja: "助けてください" },
  { group: "긴급", ko: "경찰을 불러 주세요", ja: "警察を呼んでください" },
  { group: "긴급", ko: "구급차를 불러 주세요", ja: "救急車を呼んでください" },
  { group: "긴급", ko: "몸이 안 좋아요", ja: "体の具合が悪いです" },
  { group: "긴급", ko: "병원에 가고 싶어요", ja: "病院に行きたいです" },
  { group: "긴급", ko: "지갑을 잃어버렸어요", ja: "財布をなくしました" },
  { group: "긴급", ko: "여권을 잃어버렸어요", ja: "パスポートをなくしました" },
  { group: "긴급", ko: "한국어 하는 사람 있어요?", ja: "韓国語を話せる人はいますか？" },
];

export type TravelAnswer = { id: string; icon: string; ja: string; ko: string };

export const TRAVEL_REPLIES: TravelAnswer[] = [
  { id: "yes", icon: "⭕", ja: "はい", ko: "네" },
  { id: "no", icon: "❌", ja: "いいえ", ko: "아니요" },
  { id: "wait", icon: "⏳", ja: "少々お待ちください", ko: "잠시만 기다려 주세요" },
  { id: "unsure", icon: "❓", ja: "わかりません", ko: "모르겠어요" },
  { id: "again", icon: "🔁", ja: "もう一度お願いします", ko: "다시 말해 주세요" },
  { id: "ok", icon: "👌", ja: "大丈夫です", ko: "괜찮아요" },
  { id: "none", icon: "🈚", ja: "ありません", ko: "없어요" },
  { id: "cannot", icon: "🚫", ja: "できません", ko: "안 돼요" },
];

export const TRAVEL_SHOP: TravelAnswer[] = [
  { id: "soldout", icon: "🈵", ja: "売り切れです", ko: "다 팔렸어요" },
  { id: "full", icon: "🪑", ja: "満席です", ko: "자리가 없어요" },
  { id: "queue", icon: "⏳", ja: "お待ちいただきます", ko: "기다리셔야 해요" },
  { id: "cash", icon: "💴", ja: "現金のみです", ko: "현금만 돼요" },
  { id: "card", icon: "💳", ja: "カードが使えます", ko: "카드 돼요" },
  { id: "reserve", icon: "📅", ja: "予約が必要です", ko: "예약이 필요해요" },
  { id: "this", icon: "👉", ja: "こちらへどうぞ", ko: "이쪽으로 오세요" },
  { id: "pay", icon: "🧾", ja: "お会計はあちらです", ko: "계산은 저쪽이에요" },
  { id: "taxfree", icon: "🛂", ja: "免税できます", ko: "면세 돼요" },
  { id: "bag", icon: "🛍️", ja: "袋はご利用ですか？", ko: "봉투 필요하세요?" },
  { id: "eatin", icon: "🍽️", ja: "店内でお召し上がりですか？", ko: "드시고 가세요?" },
  { id: "warm", icon: "♨️", ja: "温めますか？", ko: "데워 드릴까요?" },
];

export const TRAVEL_WAY: TravelAnswer[] = [
  { id: "straight", icon: "⬆️", ja: "まっすぐです", ko: "쭉 가세요" },
  { id: "right", icon: "➡️", ja: "右に曲がります", ko: "오른쪽으로 도세요" },
  { id: "left", icon: "⬅️", ja: "左に曲がります", ko: "왼쪽으로 도세요" },
  { id: "back", icon: "↩️", ja: "戻ってください", ko: "뒤로 돌아가세요" },
  { id: "up", icon: "🔼", ja: "上の階です", ko: "위층이에요" },
  { id: "down", icon: "🔽", ja: "下の階です", ko: "아래층이에요" },
  { id: "near", icon: "📍", ja: "すぐ近くです", ko: "바로 근처예요" },
  { id: "far", icon: "🛣️", ja: "少し遠いです", ko: "조금 멀어요" },
  { id: "across", icon: "🚸", ja: "道の向こう側です", ko: "길 건너편이에요" },
  { id: "inside", icon: "🏢", ja: "この建物の中です", ko: "이 건물 안이에요" },
  { id: "station", icon: "🚉", ja: "駅の中です", ko: "역 안이에요" },
  { id: "guide", icon: "🙋", ja: "ご案内します", ko: "안내해 드릴게요" },
];

/** Units the staff can add to a number they type. */
export const TRAVEL_UNITS: { ja: string; ko: string }[] = [
  { ja: "円", ko: "엔" },
  { ja: "分", ko: "분" },
  { ja: "人", ko: "명" },
  { ja: "番", ko: "번" },
  { ja: "階", ko: "층" },
  { ja: "時", ko: "시" },
  { ja: "個", ko: "개" },
];

/** "1200" + 円 → "1,200円" / "1,200엔". */
export function numberAnswer(digits: string, unit: { ja: string; ko: string } | null): { ja: string; ko: string } | null {
  const clean = digits.replace(/^0+(?=\d)/, "");
  if (!/^\d{1,9}$/.test(clean)) return null;
  const shown = Number(clean).toLocaleString("en-US");
  return { ja: shown + (unit?.ja ?? ""), ko: shown + (unit?.ko ?? "") };
}
