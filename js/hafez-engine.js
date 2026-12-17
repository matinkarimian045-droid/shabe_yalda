/*
 * Hafez fortune engine: picks one complete ghazal per request.
 * - Uses only valid records from window.HAFEZ_DB.
 * - Remembers the ghazals shown in this session; picks unseen ones first.
 * - When every ghazal has been shown, the history resets and the Divan is open again.
 */
(function (global) {
  "use strict";

  const seen = new Set();
  let records;

  function isValid(g) {
    return !!(g && typeof g.id === "string" && Number.isInteger(g.ghazalNumber)
      && typeof g.poem === "string" && g.poem.trim()
      && typeof g.interpretation === "string" && g.interpretation.trim());
  }

  function pool() {
    if (!Array.isArray(global.HAFEZ_DB)) return [];
    return records ??= global.HAFEZ_DB.filter(isValid);
  }

  function toFortune(g) {
    return {
      category: "hafez",
      label: "فال حافظ · غزل " + g.ghazalNumber,
      title: g.title,
      text: g.poem,
      interpretation: g.interpretation,
      closing: "غزل " + g.ghazalNumber + " از دیوان حافظ",
      keywords: g.keywords || [],
      id: g.id
    };
  }

  function pick() {
    const all = pool();
    if (!all.length) return null;
    let available = all.filter(g => !seen.has(g.id));
    if (!available.length) { seen.clear(); available = all; }   // reset: Divan is open again
    const g = available[Math.floor(Math.random() * available.length)];
    seen.add(g.id);
    return toFortune(g);
  }

  global.HafezEngine = {
    pick,
    count: () => pool().length,
    shown: () => seen.size,
    reset: () => seen.clear()
  };
})(window);
