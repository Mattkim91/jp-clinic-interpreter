import assert from "node:assert/strict";
import { afterEach, before, describe, it } from "node:test";

// Pretend to be travel/index.html before any app module is loaded (each test file runs on its own).
(globalThis as Record<string, unknown>).document = {
  querySelector: (selector: string) => (selector.includes("app-profile") ? { getAttribute: () => "travel" } : null),
};

type Modules = {
  profile: typeof import("../src/profile.ts");
  prepare: typeof import("../src/prepare.ts");
  gemini: typeof import("../src/gemini.ts");
  meaning: typeof import("../src/meaning.ts");
  travel: typeof import("../src/travelphrases.ts");
  lang: typeof import("../src/lang.ts");
};
let m: Modules;

before(async () => {
  m = {
    profile: await import("../src/profile.ts"),
    prepare: await import("../src/prepare.ts"),
    gemini: await import("../src/gemini.ts"),
    meaning: await import("../src/meaning.ts"),
    travel: await import("../src/travelphrases.ts"),
    lang: await import("../src/lang.ts"),
  };
});

describe("여행 통역", () => {
  const original = globalThis.fetch;
  afterEach(() => {
    globalThis.fetch = original;
  });

  it("knows it is the travel app and keeps its own settings", () => {
    assert.equal(m.profile.profile(), "travel");
    assert.equal(m.profile.storeKey("mode"), "travel-mode");
    assert.equal(m.profile.words().other, "상대");
    assert.equal(m.lang.loadPatientLang(), "ja");
    assert.equal(m.lang.LANGS.ja.patientButton, "日本語で話す");
  });

  it("uses travel phrases, never the rehabilitation ones", () => {
    assert.equal(m.prepare.PRESETS, m.travel.TRAVEL_PRESETS);
    assert.equal(m.prepare.prepare("화장실 어디예요?").overrideJa, "トイレはどこですか？");
    assert.equal(m.prepare.prepare("화장실 어디예요").overrideJa, "トイレはどこですか？");
    // 엉덩이 들어보세요 / 배 / 숨 are not pinned to rehab Japanese here.
    assert.equal(m.prepare.prepare("엉덩이 들어보세요").overrideJa, undefined);
    assert.equal(m.prepare.rewriteQuery("배 타는 곳이 어디예요"), "배 타는 곳이 어디예요?");
    assert.equal(m.prepare.rewriteQuery("이거 들어 보세요"), "이거 들어 보세요");
    assert.equal(m.prepare.rewriteQuery("열 시까지 가야 해요"), "열 시까지 가야 해요");
  });

  it("has polite Japanese for every phrase, with nothing the checks would flag", () => {
    const seen = new Set<string>();
    for (const { group, ko, ja } of m.travel.TRAVEL_PRESETS) {
      assert.ok(m.travel.TRAVEL_GROUPS.includes(group), group);
      assert.ok(!seen.has(ko), `twice: ${ko}`);
      seen.add(ko);
      assert.match(ja, /[ぁ-んァ-ン一-龯]/, ko);
      assert.deepEqual(m.meaning.checkTranslation(ko, ja, "ja"), [], `${ko} / ${ja}`);
    }
    // The tapped answers are fixed lines: the app does not check them (満席です is 자리가 없어요).
    for (const item of [...m.travel.TRAVEL_REPLIES, ...m.travel.TRAVEL_SHOP, ...m.travel.TRAVEL_WAY]) {
      assert.match(item.ja, /[ぁ-んァ-ン一-龯]/, item.id);
      assert.match(item.ko, /[가-힣]/, item.id);
    }
  });

  it("writes typed numbers with their unit", () => {
    const yen = m.travel.TRAVEL_UNITS.find((unit) => unit.ja === "円") ?? null;
    assert.deepEqual(m.travel.numberAnswer("1200", yen), { ja: "1,200円", ko: "1,200엔" });
    assert.deepEqual(m.travel.numberAnswer("003", null), { ja: "3", ko: "3" });
    assert.equal(m.travel.numberAnswer("", yen), null);
  });

  it("tells Gemini it is a travel conversation", async () => {
    const asked: string[] = [];
    globalThis.fetch = (async (_url: string, init: RequestInit) => {
      asked.push(JSON.parse(String(init.body)).systemInstruction.parts[0].text);
      return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: "駅までお願いします" }] } }] }));
    }) as typeof fetch;
    await m.gemini.translateWithGemini("역까지 가 주세요", "test");
    await m.gemini.translateJaToKoWithGemini("右に曲がります", "test");
    for (const text of asked) {
      assert.match(text, /traveller in Japan/);
      assert.doesNotMatch(text, /rehabilitation|physical therapist|들다/);
    }
  });
});

describe("two home-screen apps", () => {
  // Android opens a link inside an installed app whose address it falls under, so the two live at separate addresses.
  it("live at separate addresses that do not contain each other", async () => {
    const { readFileSync } = await import("node:fs");
    const clinicSite = "https://mattkim91.github.io/jp-clinic-interpreter/";
    const travelSite = "https://mattkim91.github.io/jp-travel-interpreter/";
    const clinic = JSON.parse(readFileSync("public/manifest.webmanifest", "utf8"));
    const travel = JSON.parse(readFileSync("travel/manifest.webmanifest", "utf8"));
    const clinicScope = new URL(clinic.scope, clinicSite).href;
    const travelScope = new URL(travel.scope, travelSite).href;
    assert.ok(!travelScope.startsWith(clinicSite) && !clinicScope.startsWith(travelScope), `${clinicScope} / ${travelScope}`);
    assert.ok(new URL(clinic.start_url, clinicSite).href.startsWith(clinicScope));
    assert.ok(new URL(travel.start_url, travelSite).href.startsWith(travelScope));
    for (const icon of travel.icons) assert.match(icon.src, /^\.\/icons\//);
    // Each app has its own icon, with the same file names so the pages need no change.
    for (const name of ["icon-192.png", "icon-512.png", "icon-maskable-512.png", "apple-touch-icon.png"]) {
      assert.notDeepEqual(readFileSync(`travel/icons/${name}`), readFileSync(`public/icons/${name}`), name);
    }
    // The travel page sits at the root of its site and links the manifest next to it.
    assert.match(readFileSync("travel/index.html", "utf8"), /href="%BASE_URL%manifest\.webmanifest"/);
  });
});
