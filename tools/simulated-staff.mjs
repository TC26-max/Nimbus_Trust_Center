#!/usr/bin/env node
// tools/simulated-staff.mjs: does the routine paperwork of the made-up company, so that the demo doesn't go stale.
//
// Nimbus has no employees. Its reviews, sign-offs and exceptions are invented and labeled Simulated on the site. This
// script keeps them on the schedule that each record sets for itself: a quarterly access review that falls due is
// dated that day. It never touches a record labeled real. Those need a measured check or a person.
//
// A control with "held" stays overdue on purpose, so that the board brief has a lapse to show.
//
// Usage: node tools/simulated-staff.mjs [YYYY-MM-DD]   (the daily evidence job runs it first)
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DAY = 86400000;
const DAYS = { weekly: 7, monthly: 30, quarterly: 90, semiannual: 180, annual: 365 };
const add = (date, days) => new Date(Date.parse(date + "T00:00:00Z") + days * DAY).toISOString().slice(0, 10);
/** The last date on this schedule that isn't in the future. */
export const latest = (date, every, today) => { let d = date; while (add(d, every) <= today) d = add(d, every); return d; };

/** Brings every simulated record up to date. Returns what changed, one line each. */
export function catchUp({ controls, vendors, systems, exceptions, policies }, today) {
  const done = [];
  const move = (record, key, to, what) => { if (record[key] !== to) { done.push(`${record.id}: ${what} ${to}`); record[key] = to; } };
  for (const c of controls) {
    if (c.reality !== "simulated" || c.automation || !c.last_evidence || c.held) continue;
    move(c, "last_evidence", latest(c.last_evidence, Math.min(DAYS[c.frequency] || c.freshness_days, c.freshness_days), today), "signed off");
  }
  for (const v of vendors) if (v.reality === "simulated") move(v, "last_reviewed", latest(v.last_reviewed, v.review_cadence_days, today), "reviewed");
  for (const a of systems) if (a.reality === "simulated") move(a, "last_reviewed", latest(a.last_reviewed, a.review_cadence_days, today), "reviewed");
  // The daily check warns in the last fifth of a policy's year, so its owner reviews it before that.
  for (const p of policies) if (p.reality === "simulated") move(p, "last_reviewed", latest(p.last_reviewed, Math.floor(p.review_days * 0.8), today), "reviewed");
  // An expired exception fails the build by design. Its owner decides a week before that, and accepts the risk for one more term.
  for (const e of exceptions) {
    if (e.reality !== "simulated") continue;
    const term = Math.round((Date.parse(e.expires) - Date.parse(e.renewed || e.opened)) / DAY);
    while (add(e.expires, -7) <= today) { e.renewed = add(e.expires, -7); e.expires = add(e.renewed, term); done.push(`${e.id}: renewed on ${e.renewed} until ${e.expires}`); }
  }
  return done;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const today = process.argv[2] || new Date().toISOString().slice(0, 10);
  const file = f => path.join(ROOT, f), read = f => JSON.parse(fs.readFileSync(file(f), "utf8"));
  const data = { "data/controls.json": read("data/controls.json"), "data/vendors.json": read("data/vendors.json"), "data/ai-systems.json": read("data/ai-systems.json"), "data/exceptions.json": read("data/exceptions.json") };
  const texts = Object.fromEntries(fs.readdirSync(file("policies")).filter(f => /^POL-\d\d\.md$/.test(f)).map(f => [f, fs.readFileSync(file("policies/" + f), "utf8")]));
  const field = (text, key) => (text.match(new RegExp(`^${key}:\\s*(.+)$`, "m")) || [])[1];
  const policies = Object.entries(texts).map(([f, t]) => ({ id: f.replace(".md", ""), file: f, reality: field(t, "reality"), last_reviewed: field(t, "last_reviewed"), review_days: Number(field(t, "review_days")) }));
  const done = catchUp({ controls: data["data/controls.json"].controls, vendors: data["data/vendors.json"].vendors, systems: data["data/ai-systems.json"].systems, exceptions: data["data/exceptions.json"].exceptions, policies }, today);
  for (const [f, content] of Object.entries(data)) fs.writeFileSync(file(f), JSON.stringify(content, null, 2) + "\n");
  for (const p of policies) fs.writeFileSync(file("policies/" + p.file), texts[p.file].replace(/^last_reviewed:.*$/m, `last_reviewed: ${p.last_reviewed}`));
  console.log(done.length ? `simulated staff, ${today}:\n` + done.map(d => "  " + d).join("\n") : `simulated staff, ${today}: nothing was due`);
}
