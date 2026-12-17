// Validates js/hafez-database.js. Run: node tools/validate-hafez.js
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const file = path.join(__dirname, "..", "js", "hafez-database.js");
const ctx = {}; ctx.window = ctx;
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(file, "utf8"), ctx);
const db = ctx.HAFEZ_DB || [];

const report = { total: db.length, valid: 0, incomplete: [], duplicateIds: [], duplicatePoems: [],
  badNumbering: [], oddHemistichLines: [], encodingIssues: [], emptyInterpretations: [] };
const ids = new Set(), poems = new Map();
const persian = /[\u0600-\u06FF]/;

db.forEach((g, i) => {
  let ok = true;
  if (!g.id || ids.has(g.id)) { report.duplicateIds.push(g.id); ok = false; }
  ids.add(g.id);
  if (g.ghazalNumber !== i + 1) { report.badNumbering.push(g.id); ok = false; }
  if (!g.poem || !g.poem.trim()) { report.incomplete.push(g.id); ok = false; }
  if (!g.interpretation || !g.interpretation.trim()) { report.emptyInterpretations.push(g.id); ok = false; }
  if (g.poem && g.poem.split("\n").length % 2 !== 0) report.oddHemistichLines.push(g.id);
  if (g.poem && (g.poem.includes("\uFFFD") || !persian.test(g.poem))) report.encodingIssues.push(g.id);
  if (g.poem) {
    const key = g.poem.replace(/\s+/g, " ");
    if (poems.has(key)) report.duplicatePoems.push([poems.get(key), g.id]);
    else poems.set(key, g.id);
  }
  if (ok) report.valid++;
});

console.log("Hafez database validation");
console.log("  total records:       ", report.total);
console.log("  valid records:       ", report.valid);
console.log("  incomplete records:  ", report.incomplete.length);
console.log("  duplicate IDs:       ", report.duplicateIds.length);
console.log("  duplicate poems:     ", report.duplicatePoems.length, JSON.stringify(report.duplicatePoems));
console.log("  bad numbering:       ", report.badNumbering.length);
console.log("  empty interpretations:", report.emptyInterpretations.length);
console.log("  encoding issues:     ", report.encodingIssues.length);
console.log("  odd line counts:     ", report.oddHemistichLines.length, "(hemistich lines should pair up; review these)");
if (report.oddHemistichLines.length) console.log("    ", report.oddHemistichLines.join(", "));

const failed = report.total !== 495 || report.valid !== report.total || report.duplicatePoems.length || report.encodingIssues.length;
process.exit(failed ? 1 : 0);
