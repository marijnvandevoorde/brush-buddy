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
 * Moon-dated windows are listed per year; a year without dates hides that
 * buddy. Reminder: seasons.test.js fails 9 months before the last listed year
 * runs out, and CI runs it monthly, so add the next year's dates then.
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
  // `once`: a buddy for one year only (the zodiac animals), never extended.
  const dated = (byYear, once) => Object.assign((y) => byYear[y] || [], { years: Object.keys(byYear).map(Number), once: !!once });
  const thanksgiving = (y) => { // fourth Thursday of November, US
    const first = new Date(y, 10, 1).getDay(), day = 1 + ((4 - first + 7) % 7) + 21;
    return [[`${y}-11-08`, shift(y, 11, day, 7)]];
  };

  // Windows open about two weeks before the day, like the NEW badge, and close
  // a week after the last day, so a child who missed it still gets a go.
  const WINDOWS = {
    goat:        dated({ 2027: [["2027-01-23", "2027-02-27"]] }, true),   // Year of the Goat only: 6 Feb to the Lantern Festival (20 Feb)
    earthmonkey: dated({ 2028: [["2028-01-12", "2028-02-16"]] }, true),   // Year of the Monkey only: 26 Jan to the Lantern Festival (9 Feb)
    liondancer:  dated({ 2027: [["2027-01-23", "2027-02-27"]],            // Lunar New Year to the Lantern Festival
                         2028: [["2028-01-12", "2028-02-16"]] }),
    carnival:    fromEaster(-63, -40),                                     // nine Sundays before Easter to a week after Mardi Gras
    fanous:      dated({ 2027: [["2027-01-25", "2027-03-16"]],            // Ramadan: about 8 Feb to 9 Mar 2027,
                         2028: [["2028-01-14", "2028-03-04"]] }),         // 28 Jan to 26 Feb 2028
    eid:         dated({ 2027: [["2027-02-24", "2027-03-17"], ["2027-05-02", "2027-05-24"]],  // Eid al-Fitr about 10 Mar, Eid al-Adha about 16-17 May
                         2028: [["2028-02-12", "2028-03-05"], ["2028-04-21", "2028-05-12"]] }), // about 26-27 Feb and 5 May
    irishdancer: every("03-03", "03-24"),
    goldfish:    every("03-06", "04-09"),                                  // Nowruz (20-21 Mar) to Sizdah Bedar (2 Apr)
    holi:        dated({ 2027: [["2027-03-08", "2027-03-30"]],            // 22/23 Mar
                         2028: [["2028-02-25", "2028-03-18"]] }),         // 10/11 Mar
    easterbell:  fromEaster(-14, 8),                                       // to a week after Easter Monday
    easterbunny: fromEaster(-14, 8),
    koinobori:   every("04-21", "05-12"),
    mooncake:    dated({ 2027: [["2027-09-01", "2027-09-22"]],            // 15 Sep
                         2028: [["2028-09-19", "2028-10-10"]] }),         // 3 Oct
    diwali:      dated({ 2027: [["2027-10-15", "2027-11-05"]],            // 29 Oct
                         2028: [["2028-10-03", "2028-10-24"]] }),         // 17 Oct
    pumpkin:     every("10-15", "11-07"),
    lantern:     every("10-28", "11-18"),
    turkey:      thanksgiving,
    sinterklaas: every("11-08", "12-13"),
    piet:        every("11-08", "12-13"),
    frog:        dated({ 2027: [["2027-04-07", "2027-05-06"]],            // Passover, sundown 21 Apr to 29 Apr 2027,
                         2028: [["2028-03-27", "2028-04-25"]] }),         // sundown 10 Apr to 18 Apr 2028
    bee:         dated({ 2027: [["2027-09-17", "2027-10-10"]],            // Rosh Hashanah, 1-3 Oct 2027,
                         2028: [["2028-09-06", "2028-09-29"]] }),         // 20-22 Sep 2028
    muertos:     every("10-18", "11-09"),
    dreidel:     dated({ 2027: [["2027-12-10", "2028-01-08"]],            // Hanukkah, 24 Dec 2027 to 1 Jan 2028,
                         2028: [["2028-11-28", "2028-12-27"]] }),         // 12 to 20 Dec 2028
    santa:       every("12-01", "01-06"),
    reindeer:    every("12-01", "01-06"),
    firework:    every("12-17", "01-07"),
    threekings:  every("12-23", "01-13"),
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
