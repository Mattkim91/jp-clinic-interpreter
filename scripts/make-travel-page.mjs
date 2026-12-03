// Builds travel/index.html (여행 통역) from index.html (치료 통역): same structure, travel words.
// After changing index.html run: node scripts/make-travel-page.mjs .  (the travel test checks they match)
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const root = process.argv[2];
let html = readFileSync(`${root}/index.html`, "utf8").replace(/\r\n/g, "\n");
const swaps = [
  ['<meta name="theme-color" content="#f4f0e8" />', '<meta name="theme-color" content="#eef3f8" />\n    <meta name="app-profile" content="travel" />'],
  ['<meta name="apple-mobile-web-app-title" content="치료 통역" />', '<meta name="apple-mobile-web-app-title" content="여행 통역" />'],
  ["<title>치료 통역</title>", "<title>여행 통역</title>"],
  ["한국어로 말하면 일본어·영어·아랍어 환자와 바로 소통하는 물리치료 통역. 큰 글씨와 한글 발음.", "일본 여행에서 한국어로 말하면 일본어로 바로 통역. 큰 글씨, 한글 발음, 상대방 대답 버튼."],
  ['href="%BASE_URL%manifest.webmanifest"', 'href="%BASE_URL%travel/manifest.webmanifest"'],
  ['<h1>치료 통역 <span class="app-version">', '<h1>여행 통역 <span class="app-version">'],
  [/<span class="app-version">v[\d.]+<\/span>/, '<span class="app-version">v1.0</span>'],
  ['        <h2>환자 언어</h2>\n        <div id="lang-choice" class="lang-choice" role="radiogroup" aria-label="환자 언어"></div>\n', ""],
  ["환자와 나눈 말이 이 폰에 저장되고", "나눈 말이 이 폰에 저장되고"],
  ["Gemini 키를 넣으면 치료 상황에 맞춘 더 자연스러운 번역을 씁니다.", "Gemini 키를 넣으면 여행 상황에 맞춘 더 자연스러운 번역을 쓰고, 동시통역을 쓸 수 있어요. 치료 통역과 같은 키를 씁니다."],
  ['患者さん 話す<small>(환자)</small>', '日本語で話す<small>(상대)</small>'],
  ['<button id="open-answers" type="button" class="panel-btn is-answer">환자 대답</button>', '<button id="open-answers" type="button" class="panel-btn is-answer">상대 대답</button>'],
  ['<dialog id="answers" class="answers" aria-label="환자 대답"></dialog>', '<dialog id="answers" class="answers" aria-label="상대 대답"></dialog>\n      <dialog id="big" class="big" aria-label="크게 보기"></dialog>'],
];
for (const [from, to] of swaps) {
  const count = typeof from === "string" ? html.split(from).length - 1 : (html.match(new RegExp(from.source, "g")) ?? []).length;
  if (count !== 1) throw new Error(`expected once (${count}): ${from}`);
  html = html.replace(from, to);
}
if (/환자|치료/.test(html.replace(/<meta name="description"[\s\S]*?\/>/, ""))) console.log("still mentions:", [...html.matchAll(/.*(환자|치료).*/g)].map((m) => m[0].trim()));
mkdirSync(`${root}/travel`, { recursive: true });
writeFileSync(`${root}/travel/index.html`, html);
console.log("ok travel/index.html");
