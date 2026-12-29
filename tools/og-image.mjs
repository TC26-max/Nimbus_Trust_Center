// tools/og-image.mjs: draws the link preview (backend/og-image.png, 1200 x 627) from the site's own fonts and data.
// Needs Playwright and a Chromium, like the screenshots.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const R = p => path.join(path.dirname(fileURLToPath(import.meta.url)), "..", p);
const site = JSON.parse(fs.readFileSync(R("backend/site.json"), "utf8"));
const controls = JSON.parse(fs.readFileSync(R("data/controls.json"), "utf8")).controls.length;
const font = f => `data:font/woff2;base64,${fs.readFileSync(R("backend/fonts/" + f), "base64")}`;
const page = `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:A;src:url(${font("archivo-6.0.1.woff2")});font-weight:700 900;font-stretch:75% 100%}
@font-face{font-family:O;src:url(${font("overpass-6.0.1.woff2")});font-weight:400 700}
*{box-sizing:border-box;margin:0}
body{width:1200px;height:627px;background:#ffce00;padding:22px;font-family:A}
.sign{height:100%;border:7px solid #000;border-radius:34px;padding:46px 54px;display:flex;flex-direction:column;justify-content:space-between}
.name{display:flex;align-items:center;gap:20px;font:900 50px/1 A;font-stretch:80%}
h1{font-size:106px;line-height:.96;font-weight:900;font-stretch:75%;letter-spacing:-.012em;word-spacing:.05em}
p{font:700 30px/1.3 O}
</style><div class="sign"><div class="name"><svg width="60" height="60" viewBox="0 0 64 64"><rect width="64" height="64" rx="12"/><path d="M15 34l12 12 23-26" fill="none" stroke="#ffce00" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/></svg>${site.name}</div>
<h1>An AI agent, documented the way an auditor wants it.</h1>
<p>${controls} controls, evidence collected every day, built by ${site.attribution}</p></div>`;
const browser = await chromium.launch(process.env.PW_EXECUTABLE ? { executablePath: process.env.PW_EXECUTABLE } : {});
const card = await browser.newPage({ viewport: { width: 1200, height: 627 } });
await card.setContent(page);
await card.evaluate(() => document.fonts.ready);
await card.screenshot({ path: R("backend/og-image.png") });
await browser.close();
