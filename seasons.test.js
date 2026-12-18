/* Tests for seasonal buddies. Run with: node seasons.test.js */
"use strict";
const S = require("./seasons.js");

let pass = 0, fail = 0;
function check(name, got, exp) {
  const ok = JSON.stringify(got) === JSON.stringify(exp);
  console.log(`${ok ? "PASS" : "FAIL"}  ${name}` + (ok ? "" : `  got=${JSON.stringify(got)} exp=${JSON.stringify(exp)}`));
  ok ? pass++ : fail++;
}
const on = (s) => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d, 12); };

check("Easter 2027 is 28 March", S.easter(2027), [2027, 3, 28]);
check("Easter 2028 is 16 April", S.easter(2028), [2028, 4, 16]);
check("a buddy that isn't seasonal is always shown", S.inSeason("fairy", on("2027-07-01")), true);

check("Santa opens on 1 December", S.inSeason("santa", on("2027-12-01")), true);
check("Santa is gone in summer", S.inSeason("santa", on("2027-07-01")), false);
check("Santa is still there on 6 January (window crosses New Year)", S.inSeason("santa", on("2028-01-06")), true);
check("and leaves on 7 January", S.inSeason("santa", on("2028-01-07")), false);
check("Santa is there in December 2026 already", S.inSeason("santa", on("2026-12-24")), true);

check("Carnival 2027: open on Mardi Gras (9 Feb)", S.inSeason("carnival", on("2027-02-09")), true);
check("Carnival 2027: still open a week after Mardi Gras", S.inSeason("carnival", on("2027-02-16")), true);
check("Carnival 2027: closed after that", S.inSeason("carnival", on("2027-02-17")), false);
check("Easter bell 2028 follows Easter (16 Apr)", S.inSeason("easterbell", on("2028-04-17")), true);
check("Easter bell 2028 is not out at Easter 2027's date", S.inSeason("easterbell", on("2028-03-28")), false);

check("Thanksgiving 2027 (25 Nov): turkey there", S.inSeason("turkey", on("2027-11-25")), true);
check("and the day after", S.inSeason("turkey", on("2027-11-26")), true);
check("and a week after", S.inSeason("turkey", on("2027-12-02")), true);
check("not eight days after", S.inSeason("turkey", on("2027-12-03")), false);

check("Ramadan lantern during Ramadan 2027", S.inSeason("fanous", on("2027-02-20")), true);
check("Eid kid around Eid al-Adha 2027", S.inSeason("eid", on("2027-05-16")), true);
check("Eid kid not in between", S.inSeason("eid", on("2027-04-01")), false);
check("Hanukkah 2027 window runs into 2028", S.inSeason("dreidel", on("2028-01-01")), true);
check("a moon-dated buddy with no dates for the year stays hidden", S.inSeason("holi", on("2031-03-10")), false);
check("the goat is 2027's only", S.inSeason("goat", on("2028-01-30")), false);
check("the monkey takes over in 2028", S.inSeason("earthmonkey", on("2028-01-30")), true);
check("Holi 2028 (10/11 Mar)", S.inSeason("holi", on("2028-03-11")), true);
check("Hanukkah 2028 dreidel", S.inSeason("dreidel", on("2028-12-15")), true);

check("Three Kings still there on 6 January", S.inSeason("threekings", on("2028-01-06")), true);
check("Day of the Dead on 2 November", S.inSeason("muertos", on("2027-11-02")), true);
check("Passover 2027 frog", S.inSeason("frog", on("2027-04-22")), true);
check("Rosh Hashanah 2027 bee", S.inSeason("bee", on("2027-10-02")), true);

const heroes = [{ key: "fairy" }, { key: "santa" }, { key: "pumpkin" }];
check("in July only the year-round buddy is offered", S.shown(heroes, on("2027-07-01"), []).map((h) => h.key), ["fairy"]);
check("a picked seasonal buddy stays in the list out of season", S.shown(heroes, on("2027-07-01"), ["santa"]).map((h) => h.key), ["fairy", "santa"]);
check("at Halloween the pumpkin joins", S.shown(heroes, on("2027-10-31"), []).map((h) => h.key), ["fairy", "pumpkin"]);

// Reminder to add the next year's moon dates: fails 9 months before they run out
// (CI runs this monthly). The zodiac animals are one year only and need none.
const ahead = new Date(); ahead.setMonth(ahead.getMonth() + 9);
for (const key of Object.keys(S.WINDOWS)) {
  const w = S.WINDOWS[key];
  if (w.years && !w.once && Math.max(...w.years) < ahead.getFullYear())
    check(`${key}: add its ${ahead.getFullYear()} dates to seasons.js (and the zodiac animal for that year)`, Math.max(...w.years), ahead.getFullYear());
}

// Every window is well-formed for the years the app will meet.
for (const key of Object.keys(S.WINDOWS)) {
  for (const y of [2026, 2027, 2028, 2029]) {
    for (const [from, to] of S.WINDOWS[key](y)) {
      if (!(/^\d{4}-\d\d-\d\d$/.test(from) && /^\d{4}-\d\d-\d\d$/.test(to) && from <= to)) check(`${key} ${y} window`, [from, to], "from <= to");
    }
  }
}

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
