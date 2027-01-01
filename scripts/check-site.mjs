import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const required = [
  "index.html",
  "css/styles.css",
  "js/main.js",
  "assets/logo.png",
  "assets/logo.jpg",
  "assets/favicon.png",
  "assets/apple-touch-icon.png",
  ".htaccess",
  ".cpanel.yml",
  ".github/workflows/deploy-cpanel.yml",
];

const failures = [];

for (const file of required) {
  if (!existsSync(resolve(root, file))) failures.push(`missing ${file}`);
}

const html = readFileSync(resolve(root, "index.html"), "utf8");
const css = readFileSync(resolve(root, "css/styles.css"), "utf8");

const checks = [
  ['lang="ar"', html.includes('lang="ar"')],
  ['dir="rtl"', html.includes('dir="rtl"')],
  ["ساحة مدينة الهدى", html.includes("ساحة مدينة الهدى")],
  ["الطريقة الجعفرية الأحمدية المحمدية", html.includes("الطريقة الجعفرية الأحمدية المحمدية")],
  ["official logo", html.includes("assets/logo.png")],
  ["green brand", css.includes("--green-800")],
  ["gold brand", css.includes("--gold-500")],
  ["no invented phone", !/\b01\d{9}\b/.test(html)],
  ["cpanel copies index", readFileSync(resolve(root, ".cpanel.yml"), "utf8").includes("index.html")],
  ["deploy workflow", readFileSync(resolve(root, ".github/workflows/deploy-cpanel.yml"), "utf8").includes("CPANEL_FTP_SERVER")],
];

for (const [name, ok] of checks) {
  if (!ok) failures.push(`failed check: ${name}`);
}

if (failures.length) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("site checks passed");
