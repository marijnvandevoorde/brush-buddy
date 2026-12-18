/* Brush Buddy — seasonal buddies (no DOM, no storage).
 *
 * A seasonal buddy shows in the picker only around its celebration, by the
 * phone's own local date. A buddy that isn't listed here is always shown.
 * Calendar and art: scripts/seasonal_buddies.md.
 *
 * Three kinds of window:
 *   fixed "MM-DD" pairs, every year (may cross New Year);
 *   computed from Easter or the calendar, every year;
 *   dated per year, for feasts that follow the moon (Lunar New Year, Ramadan,
 *   Eid, Holi, Diwali, Mid-Autumn, Hanukkah).
 * shortcut: moon-dated windows are listed for 2027 only; a year without dates
 * hides that buddy, so add next year's dates before the year turns.
 */
(function (root, factory) {
  "use strict";
  const api = factory();
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.BrushSeasons = api;
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  const pad = (n) => String(n).padStart(2, "0");
  const dayKey = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const shift = (y, m, d, days) => dayKey(new Date(y, m - 1, d + days));

  // Western Easter Sunday (anonymous Gregorian computus) as [year, month, day].
  function easter(y) {
    const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4;
    const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
    const h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4;
    const l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451);
    const month = Math.floor((h + l - 7 * m + 114) / 31), day = ((h + l - 7 * m + 114) % 31) + 1;
    return [y, month, day];
  }
  // Days from Easter Sunday, signed: (-63, -47) is from nine Sundays before to Mardi Gras.
  const fromEaster = (from, to) => (y) => { const [, m, d] = easter(y); return [[shift(y, m, d, from), shift(y, m, d, to)]]; };
  // Every year between two "MM-DD" days; a window that crosses New Year ends the next year.
  const every = (from, to) => (y) => [[`${y}-${from}`, `${to < from ? y + 1 : y}-${to}`]];
  const dated = (byYear) => (y) => byYear[y] || [];
  const thanksgiving = (y) => { // fourth Thursday of November, US
    const first = new Date(y, 10, 1).getDay(), day = 1 + ((4 - first + 7) % 7) + 21;
    return [[`${y}-11-08`, shift(y, 11, day, 1)]];
  };

  // Windows open about two weeks before the day, like the NEW badge.
  const WINDOWS = {
    goat:        dated({ 2027: [["2027-01-23", "2027-02-20"]] }),   // Year of the Goat only
    liondancer:  dated({ 2027: [["2027-01-23", "2027-02-20"]] }),   // Lunar New Year to the Lantern Festival
    carnival:    fromEaster(-63, -47),                               // to Mardi Gras
    fanous:      dated({ 2027: [["2027-01-25", "2027-03-10"]] }),   // Ramadan
    eid:         dated({ 2027: [["2027-02-24", "2027-03-14"], ["2027-05-02", "2027-05-20"]] }), // Eid al-Fitr, Eid al-Adha
    irishdancer: every("03-03", "03-18"),
    goldfish:    every("03-06", "04-02"),                            // Nowruz to Sizdah Bedar
    holi:        dated({ 2027: [["2027-03-08", "2027-03-24"]] }),
    easterbell:  fromEaster(-14, 1),                                 // to Easter Monday
    koinobori:   every("04-21", "05-06"),
    mooncake:    dated({ 2027: [["2027-09-01", "2027-09-16"]] }),
    diwali:      dated({ 2027: [["2027-10-15", "2027-11-02"]] }),
    pumpkin:     every("10-15", "11-01"),
    lantern:     every("10-28", "11-12"),
    turkey:      thanksgiving,
    sinterklaas: every("11-08", "12-06"),
    piet:        every("11-08", "12-06"),
    frog:        dated({ 2027: [["2027-04-07", "2027-04-30"]] }),   // Passover, sundown 21 Apr to 29 Apr
    bee:         dated({ 2027: [["2027-09-17", "2027-10-04"]] }),   // Rosh Hashanah, 1-3 Oct
    muertos:     every("10-18", "11-02"),
    dreidel:     dated({ 2027: [["2027-12-10", "2028-01-01"]] }),
    santa:       every("12-01", "01-06"),
    reindeer:    every("12-01", "01-06"),
    firework:    every("12-17", "01-02"),
    threekings:  every("12-23", "01-06"),
  };

  const isSeasonal = (key) => Object.prototype.hasOwnProperty.call(WINDOWS, key);

  function inSeason(key, date) {
    if (!isSeasonal(key)) return true;
    const today = dayKey(date), y = date.getFullYear();
    // Last year's windows too: one that crossed New Year is still open in January.
    return [y - 1, y].some((yr) => WINDOWS[key](yr).some(([from, to]) => from <= today && today <= to));
  }

  // The buddies to offer today. Keys in `keep` (the child's buddy, the app icon)
  // stay out of season: a buddy a child picked never disappears from the list.
  function shown(heroes, date, keep) {
    return heroes.filter((h) => inSeason(h.key, date) || (keep || []).indexOf(h.key) >= 0);
  }

  return { WINDOWS, isSeasonal, inSeason, shown, easter };
});
