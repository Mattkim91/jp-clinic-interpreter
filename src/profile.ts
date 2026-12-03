/**
 * One app, two faces: 치료 통역 (clinic, the default) and 여행 통역 (travel, travel/index.html).
 * A page chooses with <meta name="app-profile" content="travel">. Tests run without a page: clinic.
 */
export type ProfileId = "clinic" | "travel";

function read(): ProfileId {
  try {
    return document.querySelector('meta[name="app-profile"]')?.getAttribute("content") === "travel" ? "travel" : "clinic";
  } catch {
    return "clinic";
  }
}

let current: ProfileId = read();

export function profile(): ProfileId {
  return current;
}

export const isTravel = (): boolean => current === "travel";

/** For tests only. */
export function useProfile(id: ProfileId): void {
  current = id;
}

/** Both apps live on one site and share its storage: each keeps its own settings. Clinic keys are unchanged. */
export function storeKey(name: string): string {
  return `${current}-${name}`;
}

/** Words that differ between the two apps. */
export function words() {
  return current === "travel"
    ? { other: "상대", otherFull: "상대방", place: "여행 중에", speakTo: "상대에게" }
    : { other: "환자", otherFull: "환자", place: "치료 중에", speakTo: "환자에게" };
}
