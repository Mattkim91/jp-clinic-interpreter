/** 여행 통역: big buttons the Japanese person taps to answer. Each tap becomes a card at once. */
import { TRAVEL_REPLIES, TRAVEL_SHOP, TRAVEL_UNITS, TRAVEL_WAY, numberAnswer, type TravelAnswer } from "./travelphrases";

type Tab = "reply" | "shop" | "way" | "number";
const TABS: { tab: Tab; icon: string; ja: string; ko: string }[] = [
  { tab: "reply", icon: "💬", ja: "返事", ko: "대답" },
  { tab: "shop", icon: "🏪", ja: "お店", ko: "가게" },
  { tab: "way", icon: "🧭", ja: "道案内", ko: "길" },
  { tab: "number", icon: "🔢", ja: "数字", ko: "숫자·가격" },
];
const ASK: Record<Tab, { ja: string; ko: string }> = {
  reply: { ja: "ボタンを押して答えてください", ko: "버튼을 눌러 대답해 주세요" },
  shop: { ja: "当てはまるものを押してください", ko: "맞는 것을 눌러 주세요" },
  way: { ja: "行き方を押してください", ko: "가는 방법을 눌러 주세요" },
  number: { ja: "数字を入力してください", ko: "숫자를 입력해 주세요" },
};

export function setupTravelAnswers(options: { onOpen: () => void; onAnswer: (answer: { ja: string; ko: string }) => void }): void {
  const dialog = document.querySelector<HTMLDialogElement>("#answers");
  if (!dialog) return;
  let tab: Tab = "reply";
  let digits = "";

  const both = (ja: string, ko: string) => `<bdi class="pw" lang="ja">${ja}</bdi><small lang="ko">${ko}</small>`;
  const tiles = (list: TravelAnswer[], kind: Tab) =>
    `<div class="an-grid is-${kind === "reply" ? "reply" : "want"}">${list
      .map((item) => `<button type="button" class="an-tile" data-answer="${item.id}"><span class="an-icon" aria-hidden="true">${item.icon}</span>${both(item.ja, item.ko)}</button>`)
      .join("")}</div>`;

  const page = () => {
    if (tab === "reply") return tiles(TRAVEL_REPLIES, "reply");
    if (tab === "shop") return tiles(TRAVEL_SHOP, "shop");
    if (tab === "way") return tiles(TRAVEL_WAY, "way");
    const keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "00", "0", "⌫"]
      .map((key) => `<button type="button" class="an-key" data-key="${key}" aria-label="${key === "⌫" ? "지우기" : key}">${key}</button>`)
      .join("");
    const units = TRAVEL_UNITS.map((unit, index) => `<button type="button" class="an-unit" data-unit="${index}">${both(unit.ja, unit.ko)}</button>`).join("");
    return `<p class="an-number" aria-live="polite">${digits ? Number(digits).toLocaleString("en-US") : "&nbsp;"}</p><div class="an-keys" dir="ltr">${keys}</div><div class="an-units">${units}<button type="button" class="an-unit" data-unit="none">${both("数字だけ", "숫자만")}</button></div>`;
  };

  const draw = () => {
    const tabs = TABS.map(
      (item) =>
        `<button type="button" role="tab" data-tab="${item.tab}" aria-selected="${item.tab === tab}" class="${item.tab === tab ? "is-on" : ""}"><span aria-hidden="true">${item.icon}</span>${both(item.ja, item.ko)}</button>`,
    ).join("");
    dialog.innerHTML = `<div class="an-head"><p class="an-ask">${both(ASK[tab].ja, ASK[tab].ko)}</p><button type="button" class="an-close" data-close>닫기</button></div><div class="an-page">${page()}</div><div class="an-tabs" role="tablist">${tabs}</div>`;
  };

  dialog.addEventListener("click", (event) => {
    const hit = (event.target as HTMLElement).closest<HTMLElement>("[data-tab],[data-answer],[data-key],[data-unit],[data-close]");
    if (!hit) return;
    const data = hit.dataset;
    if ("close" in data) {
      dialog.close();
    } else if (data.tab) {
      tab = data.tab as Tab;
      draw();
    } else if (data.key) {
      if (data.key === "⌫") digits = digits.slice(0, -1);
      else if (digits.length < 9) digits = (digits + data.key).replace(/^0+(?=\d)/, "");
      draw();
    } else if (data.unit) {
      const answer = numberAnswer(digits, data.unit === "none" ? null : TRAVEL_UNITS[Number(data.unit)]);
      if (!answer) return;
      digits = "";
      options.onAnswer(answer);
      dialog.close();
    } else if (data.answer) {
      const answer = [...TRAVEL_REPLIES, ...TRAVEL_SHOP, ...TRAVEL_WAY].find((item) => item.id === data.answer);
      if (answer) options.onAnswer(answer);
      dialog.close();
    }
  });

  document.querySelector<HTMLButtonElement>("#open-answers")?.addEventListener("click", () => {
    options.onOpen();
    tab = "reply";
    digits = "";
    draw();
    dialog.showModal();
  });
}
