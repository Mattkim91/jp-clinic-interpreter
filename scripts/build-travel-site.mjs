// Builds 여행 통역 as its own site (dist-travel/), served at https://mattkim91.github.io/jp-travel-interpreter/
// by the Mattkim91/jp-travel-interpreter repository, which runs this script on this code.
// Its own address keeps it out of the 치료 통역 home-screen app (Android opens links inside an installed app's address).
import { execSync } from "node:child_process";
import { copyFileSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";

const out = "dist-travel";
execSync("npx vite build", { stdio: "inherit", env: { ...process.env, APP: "travel", VITE_BASE: process.env.VITE_BASE || "/jp-travel-interpreter/" } });
renameSync(`${out}/travel/index.html`, `${out}/index.html`);
rmSync(`${out}/travel`, { recursive: true, force: true });
copyFileSync("travel/manifest.webmanifest", `${out}/manifest.webmanifest`);
// Its own icons (blue, airplane badge) replace the 치료 통역 ones (green, cross badge) copied from public/.
for (const name of readdirSync("travel/icons")) copyFileSync(`travel/icons/${name}`, `${out}/icons/${name}`);
const html = readFileSync(`${out}/index.html`, "utf8");
if (!html.includes('name="app-profile" content="travel"') || !html.includes("manifest.webmanifest")) throw new Error("travel page looks wrong");
writeFileSync(`${out}/.nojekyll`, "");
console.log("ok dist-travel/ (여행 통역)");
