/* Brush Buddy — guided 2-minute brushing with a mascot.
   Iteration 3: 6-sextant map (dedicated front-teeth sections), per child-dentist
   guidance — 4 back beats (25s) + 2 front beats (10s) = 120s. Plus in-section
   surface sub-cues, scrub-away germs, a lively buddy, and a Calm/bedtime mode. */
"use strict";

// ---- Config ----------------------------------------------------------------
// Six sextants. Child-dentist guidance: do the whole upper arch, then the lower
// arch, ENDING on Bottom-Front (lower-incisor insides — the most-missed spot).
// `center` is the angle on the ring (from top, clockwise) — fixed by anatomy;
// the array ORDER is the brushing sequence. Back sextants get 3 surface passes
// (outside → top → inside), fronts get 2 (outside → inside, brushed up & down).
const SECTIONS = [
  { key: "UR", label: "Top Right",    center: 60,  teeth: 4, type: "back",  secs: 25 },
  { key: "UF", label: "Top Front",    center: 0,   teeth: 4, type: "front", secs: 10 },
  { key: "UL", label: "Top Left",     center: 300, teeth: 4, type: "back",  secs: 25 },
  { key: "LL", label: "Bottom Left",  center: 240, teeth: 4, type: "back",  secs: 25 },
  { key: "LR", label: "Bottom Right", center: 120, teeth: 4, type: "back",  secs: 25 },
  { key: "LF", label: "Bottom Front", center: 180, teeth: 4, type: "front", secs: 10 },
];
const N_SECTIONS = SECTIONS.length;
const RING_R = 118;
const TEETH_SPAN = 44;      // angular spread of a section's teeth (deg)
const ARC_SPAN_DEG = 52;    // highlight arc a touch wider than the teeth
// Tooth types by position in the arch (front = incisors, corners = canine fangs,
// back = molars), so the ring reads like a real set of teeth from above — but
// stylised, kid-friendly. Dimensions + organic border-radii per type.
const TOOTH_DIMS = {
  incisor: { w: 13, h: 22, radii: ["34% 34% 46% 46% / 22% 22% 56% 56%", "32% 36% 44% 48% / 20% 24% 54% 58%"] },
  canine:  { w: 12, h: 27, radii: ["50% 50% 34% 34% / 64% 64% 28% 28%", "48% 52% 36% 32% / 62% 66% 30% 26%"] },
  molar:   { w: 20, h: 20, radii: ["38% 38% 40% 40% / 42% 42% 44% 44%", "36% 40% 38% 42% / 40% 44% 42% 46%"] },
};
function toothType(ang, arch) {
  const front = arch === "top" ? 0 : 180;
  let d = Math.abs(ang - front);
  d = Math.min(d, 360 - d);
  if (d <= 25) return "incisor"; // front teeth
  if (d <= 40) return "canine";  // the fang at the corner
  return "molar";                // back teeth
}

// Germs vanish surface-by-surface to nudge focus (outside → top → inside) without
// hard-splitting the timer. Each surface's germs sit at a different spot on the
// tooth (outer tip / middle / inner root-side).
const SURF = {
  out: { icon: "🦷", label: "Outsides",     hint: "tiny gentle circles", top: -2 },
  top: { icon: "⬇️", label: "Chewing tops", hint: "gentle back & forth",  top: 7 },
  in:  { icon: "👅", label: "Insides",      hint: "tiny gentle circles", top: 15 },
};
function sectionSurfaces(sec) { return sec.type === "front" ? ["out", "in"] : ["out", "top", "in"]; }

const MOUTHS = [
  "M20 32 Q50 14 80 32",   // 0 sad
  "M22 30 L78 30",         // 1 meh
  "M22 28 Q50 38 78 28",   // 2 slight
  "M20 26 Q50 46 80 26",   // 3 smile
  "M18 23 Q50 53 82 23 Z", // 4 big open
];
const CONFETTI_COLORS = ["#F4C430", "#FF6FAE", "#54C7E8", "#7FCF6E", "#B79CED", "#2D7DD2"];

// ---- i18n ------------------------------------------------------------------
// All user-facing copy lives here, keyed by language. The chosen language is
// saved on-device (localStorage) and exposed on window.BrushI18n so streaks.js
// (a separate module) can share it. SECTIONS/THEMES/HEROES keep stable `key`s;
// their display labels are looked up here so they translate without touching
// the data/geometry.
const I18N = {
  en: {
    langName: "English",
    settings: "Settings",
    close: "Close",
    language: "Language",
    colour: "Colour",
    buddy: "Buddy",
    sound: "Toggle sound",
    calmToggle: "Toggle calm mode",
    calmOn: "Calm mode on",
    calmOff: "Calm mode off",
    buddyImg: "Brushing buddy",
    ready: "Ready",
    done: "Done!",
    sectionOf: (a, b) => `${a} of ${b}`,
    start: "Start brushing",
    again: "Brush again",
    pause: "Pause",
    resume: "Resume",
    startOver: "Start over",
    says: ["Ready? Let's brush!", "Nice! Keep going →", "Great brushing!", "Almost sparkling!", "All clean! 🎉"],
    sections: { UR: "Top Right", UF: "Top Front", UL: "Top Left", LL: "Bottom Left", LR: "Bottom Right", LF: "Bottom Front" },
    surf: { out: { label: "Outsides", hint: "tiny gentle circles" }, top: { label: "Chewing tops", hint: "gentle back & forth" }, in: { label: "Insides", hint: "tiny gentle circles" } },
    frontTeeth: "Front teeth",
    insideFront: "Inside front",
    brushUpDown: "brush up & down",
    colourOf: (n) => "Colour: " + n,
    buddyOf: (n) => "Buddy: " + n,
    change: "Change", isNew: "NEW", pickBuddy: "Pick your buddy", iconHead: "App icon", pickIcon: "Pick the app icon", iconSub: "On your home screen", iconOf: (n) => "App icon: " + n, back: "Back", buddyCount: (n) => `${n} buddies to pick from`, all: "All", groups: { people: "People", animals: "Animals", magic: "Magic" },
    themes: { candy: "Candy", rosewater: "Rosewater", "peach-blossom": "Peach", rocket: "Rocket", dino: "Dino", ocean: "Ocean", sunshine: "Sunshine", "mint-coral": "Mint", bright: "Bright" },
    heroes: { fairy: "Fairy", "girl-dentist": "Girl Dentist", "boy-dentist": "Boy Dentist", "girl-super": "Girl Hero", "boy-super": "Boy Hero", unicorn: "Unicorn", astronaut: "Astronaut", pirate: "Pirate", puppy: "Puppy", ninja: "Ninja", princess: "Princess", robot: "Robot", panda: "Panda", dinosaur: "Dinosaur", dolphin: "Dolphin", wizard: "Wizard", knight: "Knight", dragon: "Dragon", kitten: "Kitten", lion: "Lion Cub", mermaid: "Mermaid", soccer: "Soccer Player", skateboarder: "Skater", penguin: "Penguin", planet: "Planet", monkey: "Monkey", capybara: "Capybara" },
    // streak pill (used by streaks.js)
    oneDay: "1 day",
    nDays: (n) => `${n} days`,
    todayDone: "✓ today",
    brushToday: "brush today!",
    startAgain: "Let's start again",
    best: (n) => `best: ${n}`,
    newStreak: "New!",
    firstBrush: "first brush today",
    // review prompt (grown-ups only, native apps only)
    reviewAsk: "Grown-ups: enjoying Brush Buddy? A review helps a lot",
    reviewYes: "Leave a review",
    reviewNo: "Not now",
    gateTitle: "For grown-ups",
    gateQ: (a, b) => `What is ${a} + ${b}?`,
    gateOk: "OK",
    gateWrong: "Not quite. Try this one:",
  },
  nl: {
    langName: "Nederlands",
    settings: "Instellingen",
    close: "Sluiten",
    language: "Taal",
    colour: "Kleur",
    buddy: "Maatje",
    sound: "Geluid aan/uit",
    calmToggle: "Rustmodus aan/uit",
    calmOn: "Rustmodus aan",
    calmOff: "Rustmodus uit",
    buddyImg: "Poetsmaatje",
    ready: "Gereed",
    done: "Klaar!",
    sectionOf: (a, b) => `${a} van ${b}`,
    start: "Begin met poetsen",
    again: "Opnieuw poetsen",
    pause: "Pauze",
    resume: "Verder",
    startOver: "Opnieuw beginnen",
    says: ["Klaar? We gaan poetsen!", "Goed zo! Ga door →", "Lekker poetsen!", "Bijna glanzend!", "Helemaal schoon! 🎉"],
    sections: { UR: "Rechtsboven", UF: "Vooraan boven", UL: "Linksboven", LL: "Linksonder", LR: "Rechtsonder", LF: "Vooraan onder" },
    surf: { out: { label: "Buitenkant", hint: "kleine zachte rondjes" }, top: { label: "Kauwvlakken", hint: "zachtjes heen en weer" }, in: { label: "Binnenkant", hint: "kleine zachte rondjes" } },
    frontTeeth: "Voortanden",
    insideFront: "Binnenkant voor",
    brushUpDown: "poets op en neer",
    colourOf: (n) => "Kleur: " + n,
    buddyOf: (n) => "Maatje: " + n,
    change: "Wijzig", isNew: "NIEUW", pickBuddy: "Kies je maatje", iconHead: "App-icoon", pickIcon: "Kies het app-icoon", iconSub: "Op je beginscherm", iconOf: (n) => "App-icoon: " + n, back: "Terug", buddyCount: (n) => `${n} maatjes om uit te kiezen`, all: "Alle", groups: { people: "Mensen", animals: "Dieren", magic: "Magie" },
    themes: { candy: "Snoep", rosewater: "Rozenwater", "peach-blossom": "Perzik", rocket: "Raket", dino: "Dino", ocean: "Oceaan", sunshine: "Zonneschijn", "mint-coral": "Munt", bright: "Helder" },
    heroes: { fairy: "Fee", "girl-dentist": "Tandarts (meisje)", "boy-dentist": "Tandarts (jongen)", "girl-super": "Held (meisje)", "boy-super": "Held (jongen)", unicorn: "Eenhoorn", astronaut: "Astronaut", pirate: "Piraat", puppy: "Puppy", ninja: "Ninja", princess: "Prinses", robot: "Robot", panda: "Panda", dinosaur: "Dino", dolphin: "Dolfijn", wizard: "Tovenaar", knight: "Ridder", dragon: "Draak", kitten: "Kitten", lion: "Leeuwtje", mermaid: "Zeemeermin", soccer: "Voetballer", skateboarder: "Skater", penguin: "Pinguïn", planet: "Planeet", monkey: "Aapje", capybara: "Capibara" },
    oneDay: "1 dag",
    nDays: (n) => `${n} dagen`,
    todayDone: "✓ vandaag",
    brushToday: "poets vandaag!",
    startAgain: "Opnieuw beginnen",
    best: (n) => `beste: ${n}`,
    newStreak: "Nieuw!",
    firstBrush: "eerste keer vandaag",
    reviewAsk: "Voor de grote mensen: vind je Brush Buddy fijn? Een review helpt ons enorm",
    reviewYes: "Review schrijven",
    reviewNo: "Niet nu",
    gateTitle: "Voor volwassenen",
    gateQ: (a, b) => `Hoeveel is ${a} + ${b}?`,
    gateOk: "OK",
    gateWrong: "Niet helemaal. Probeer deze:",
  },
  fr: {
    langName: "Français",
    settings: "Réglages",
    close: "Fermer",
    language: "Langue",
    colour: "Couleur",
    buddy: "Copain",
    sound: "Activer ou couper le son",
    calmToggle: "Activer ou désactiver le mode calme",
    calmOn: "Mode calme activé",
    calmOff: "Mode calme désactivé",
    buddyImg: "Copain de brossage",
    ready: "Prêt",
    done: "Terminé !",
    sectionOf: (a, b) => `${a} sur ${b}`,
    start: "Commencer à brosser",
    again: "Brosser encore",
    pause: "Pause",
    resume: "Reprendre",
    startOver: "Recommencer",
    says: ["Prêt ? On brosse !", "Bravo ! Continue →", "Super brossage !", "Presque brillant !", "Tout propre ! 🎉"],
    // Kept short: these sit around the tooth ring and wrap if they get long.
    sections: { UR: "Haut droite", UF: "Haut devant", UL: "Haut gauche", LL: "Bas gauche", LR: "Bas droite", LF: "Bas devant" },
    surf: { out: { label: "Extérieur", hint: "petits cercles doux" }, top: { label: "Dessus des dents", hint: "doux va-et-vient" }, in: { label: "Intérieur", hint: "petits cercles doux" } },
    frontTeeth: "Dents de devant",
    insideFront: "Intérieur devant",
    brushUpDown: "brosse de haut en bas",
    colourOf: (n) => "Couleur : " + n,
    buddyOf: (n) => "Copain : " + n,
    change: "Changer", isNew: "NOUVEAU", pickBuddy: "Choisis ton copain", iconHead: "Icône de l'app", pickIcon: "Choisis l'icône de l'app", iconSub: "Sur l'écran d'accueil", iconOf: (n) => "Icône de l'app : " + n, back: "Retour", buddyCount: (n) => `${n} copains au choix`, all: "Tous", groups: { people: "Personnages", animals: "Animaux", magic: "Magie" },
    themes: { candy: "Bonbon", rosewater: "Eau de rose", "peach-blossom": "Pêche", rocket: "Fusée", dino: "Dino", ocean: "Océan", sunshine: "Soleil", "mint-coral": "Menthe", bright: "Éclatant" },
    heroes: { fairy: "Fée", "girl-dentist": "Dentiste (fille)", "boy-dentist": "Dentiste (garçon)", "girl-super": "Héroïne", "boy-super": "Héros", unicorn: "Licorne", astronaut: "Astronaute", pirate: "Pirate", puppy: "Chiot", ninja: "Ninja", princess: "Princesse", robot: "Robot", panda: "Panda", dinosaur: "Dinosaure", dolphin: "Dauphin", wizard: "Magicien", knight: "Chevalier", dragon: "Dragon", kitten: "Chaton", lion: "Lionceau", mermaid: "Sirène", soccer: "Footballeur", skateboarder: "Skateuse", penguin: "Pingouin", planet: "Planète", monkey: "Singe", capybara: "Capybara" },
    oneDay: "1 jour",
    nDays: (n) => `${n} jours`,
    todayDone: "✓ aujourd'hui",
    brushToday: "brosse aujourd'hui !",
    startAgain: "On recommence",
    best: (n) => `record : ${n}`,
    newStreak: "Nouveau !",
    firstBrush: "premier brossage du jour",
    reviewAsk: "Pour les grands : Brush Buddy vous plaît ? Un avis nous aide beaucoup",
    reviewYes: "Laisser un avis",
    reviewNo: "Pas maintenant",
    gateTitle: "Pour les adultes",
    gateQ: (a, b) => `Combien font ${a} + ${b} ?`,
    gateOk: "OK",
    gateWrong: "Pas tout à fait. Essayez celle-ci :",
  },
  es: {
    langName: "Español",
    settings: "Ajustes",
    close: "Cerrar",
    language: "Idioma",
    colour: "Color",
    buddy: "Amigo",
    sound: "Activar o silenciar el sonido",
    calmToggle: "Activar o desactivar el modo tranquilo",
    calmOn: "Modo tranquilo activado",
    calmOff: "Modo tranquilo desactivado",
    buddyImg: "Amigo de cepillado",
    ready: "Preparado",
    done: "¡Terminado!",
    sectionOf: (a, b) => `${a} de ${b}`,
    start: "Empezar a cepillar",
    again: "Cepillar otra vez",
    pause: "Pausa",
    resume: "Continuar",
    startOver: "Empezar de nuevo",
    says: ["¿Listo? ¡A cepillar!", "¡Muy bien! Sigue →", "¡Qué bien cepillas!", "¡Casi brillante!", "¡Todo limpio! 🎉"],
    sections: { UR: "Arriba derecha", UF: "Arriba delante", UL: "Arriba izquierda", LL: "Abajo izquierda", LR: "Abajo derecha", LF: "Abajo delante" },
    surf: { out: { label: "Por fuera", hint: "círculos pequeños y suaves" }, top: { label: "Parte de masticar", hint: "suave adelante y atrás" }, in: { label: "Por dentro", hint: "círculos pequeños y suaves" } },
    frontTeeth: "Dientes de delante",
    insideFront: "Por dentro delante",
    brushUpDown: "cepilla arriba y abajo",
    colourOf: (n) => "Color: " + n,
    buddyOf: (n) => "Amigo: " + n,
    change: "Cambiar", isNew: "NUEVO", pickBuddy: "Elige tu amigo", iconHead: "Icono de la app", pickIcon: "Elige el icono de la app", iconSub: "En tu pantalla de inicio", iconOf: (n) => "Icono de la app: " + n, back: "Atrás", buddyCount: (n) => `${n} amigos para elegir`, all: "Todos", groups: { people: "Personas", animals: "Animales", magic: "Magia" },
    themes: { candy: "Caramelo", rosewater: "Agua de rosas", "peach-blossom": "Melocotón", rocket: "Cohete", dino: "Dino", ocean: "Océano", sunshine: "Sol", "mint-coral": "Menta", bright: "Brillante" },
    heroes: { fairy: "Hada", "girl-dentist": "Dentista (niña)", "boy-dentist": "Dentista (niño)", "girl-super": "Heroína", "boy-super": "Héroe", unicorn: "Unicornio", astronaut: "Astronauta", pirate: "Pirata", puppy: "Perrito", ninja: "Ninja", princess: "Princesa", robot: "Robot", panda: "Panda", dinosaur: "Dinosaurio", dolphin: "Delfín", wizard: "Mago", knight: "Caballero", dragon: "Dragón", kitten: "Gatito", lion: "Leoncito", mermaid: "Sirena", soccer: "Futbolista", skateboarder: "Skater", penguin: "Pingüino", planet: "Planeta", monkey: "Monito", capybara: "Capibara" },
    oneDay: "1 día",
    nDays: (n) => `${n} días`,
    todayDone: "✓ hoy",
    brushToday: "¡cepíllate hoy!",
    startAgain: "Empezamos de nuevo",
    best: (n) => `récord: ${n}`,
    newStreak: "¡Nuevo!",
    firstBrush: "primer cepillado de hoy",
    reviewAsk: "Para los mayores: ¿os gusta Brush Buddy? Una reseña nos ayuda muchísimo",
    reviewYes: "Escribir una reseña",
    reviewNo: "Ahora no",
    gateTitle: "Para adultos",
    gateQ: (a, b) => `¿Cuánto es ${a} + ${b}?`,
    gateOk: "OK",
    gateWrong: "No exactamente. Prueba con esta:",
  },
  de: {
    langName: "Deutsch",
    settings: "Einstellungen",
    close: "Schließen",
    language: "Sprache",
    colour: "Farbe",
    buddy: "Freund",
    sound: "Ton an/aus",
    calmToggle: "Ruhemodus an/aus",
    calmOn: "Ruhemodus an",
    calmOff: "Ruhemodus aus",
    buddyImg: "Putzfreund",
    ready: "Bereit",
    done: "Fertig!",
    sectionOf: (a, b) => `${a} von ${b}`,
    start: "Jetzt putzen",
    again: "Nochmal putzen",
    pause: "Pause",
    resume: "Weiter",
    startOver: "Neu anfangen",
    says: ["Bereit? Los geht's!", "Super! Weiter so →", "Toll geputzt!", "Fast blitzblank!", "Alles sauber! 🎉"],
    // Kept short: these sit around the tooth ring and wrap if they get long.
    sections: { UR: "Oben rechts", UF: "Oben vorne", UL: "Oben links", LL: "Unten links", LR: "Unten rechts", LF: "Unten vorne" },
    surf: { out: { label: "Außenseiten", hint: "kleine sanfte Kreise" }, top: { label: "Kauflächen", hint: "sanft hin und her" }, in: { label: "Innenseiten", hint: "kleine sanfte Kreise" } },
    frontTeeth: "Vorderzähne",
    insideFront: "Vorne innen",
    brushUpDown: "putz auf und ab",
    colourOf: (n) => "Farbe: " + n,
    buddyOf: (n) => "Freund: " + n,
    change: "Ändern", isNew: "NEU", pickBuddy: "Wähl deinen Freund", iconHead: "App-Symbol", pickIcon: "Wähl das App-Symbol", iconSub: "Auf deinem Startbildschirm", iconOf: (n) => "App-Symbol: " + n, back: "Zurück", buddyCount: (n) => `${n} Freunde zur Auswahl`, all: "Alle", groups: { people: "Menschen", animals: "Tiere", magic: "Zauber" },
    themes: { candy: "Bonbon", rosewater: "Rosenwasser", "peach-blossom": "Pfirsich", rocket: "Rakete", dino: "Dino", ocean: "Ozean", sunshine: "Sonnenschein", "mint-coral": "Minze", bright: "Knallbunt" },
    heroes: { fairy: "Fee", "girl-dentist": "Zahnärztin", "boy-dentist": "Zahnarzt", "girl-super": "Heldin", "boy-super": "Held", unicorn: "Einhorn", astronaut: "Astronautin", pirate: "Pirat", puppy: "Hündchen", ninja: "Ninja", princess: "Prinzessin", robot: "Roboter", panda: "Panda", dinosaur: "Dinosaurier", dolphin: "Delfin", wizard: "Zauberer", knight: "Ritter", dragon: "Drache", kitten: "Kätzchen", lion: "Löwenbaby", mermaid: "Meerjungfrau", soccer: "Fußballer", skateboarder: "Skaterin", penguin: "Pinguin", planet: "Planet", monkey: "Äffchen", capybara: "Wasserschwein" },
    oneDay: "1 Tag",
    nDays: (n) => `${n} Tage`,
    todayDone: "✓ heute",
    brushToday: "heute putzen!",
    startAgain: "Wir fangen neu an",
    best: (n) => `Rekord: ${n}`,
    newStreak: "Neu!",
    firstBrush: "heute zum ersten Mal",
    reviewAsk: "Für die Großen: Gefällt Ihnen Brush Buddy? Eine Bewertung hilft uns sehr",
    reviewYes: "Bewertung schreiben",
    reviewNo: "Jetzt nicht",
    gateTitle: "Für Erwachsene",
    gateQ: (a, b) => `Wie viel ist ${a} + ${b}?`,
    gateOk: "OK",
    gateWrong: "Nicht ganz. Versuchen Sie diese:",
  },
};
const LANGS = ["en", "nl", "fr", "es", "de"];
function defaultLang() {
  // Match the browser's primary language against what we ship (nl-BE → nl).
  try {
    const pref = (navigator.language || "").toLowerCase().split("-")[0];
    return LANGS.indexOf(pref) >= 0 ? pref : "en";
  } catch (e) { return "en"; }
}
let lang = "en";
try { lang = localStorage.getItem("brushBuddy.lang") || defaultLang(); } catch (e) {}
if (LANGS.indexOf(lang) < 0) lang = "en";
function t() { return I18N[lang] || I18N.en; }
// Shared with streaks.js (loaded after this file).
window.BrushI18n = { t: t, lang: function () { return lang; } };

// ---- Elements --------------------------------------------------------------
const els = {
  app: document.getElementById("app"),
  status: document.getElementById("status"),
  dots: document.getElementById("dots"),
  teeth: document.getElementById("teeth"),
  labels: document.getElementById("labels"),
  arc: document.getElementById("arc"),
  cdRing: document.getElementById("cdRing"),
  buddyBody: document.getElementById("buddyBody"),
  face: document.querySelector(".face"),
  mouth: document.getElementById("mouth"),
  says: document.getElementById("says"),
  surfaceCue: document.getElementById("surfaceCue"),
  primary: document.getElementById("primary"),
  reset: document.getElementById("reset"),
  soundBtn: document.getElementById("soundBtn"),
  calmBtn: document.getElementById("calmBtn"),
  fairy: document.getElementById("fairyLayer"),
};

// ---- Build ring, dots, labels (data-driven from SECTIONS) ------------------
const teethBySection = [];
const dotEls = [];
const labelEls = [];
function buildScene() {
  const teethFrag = document.createDocumentFragment();
  SECTIONS.forEach((sec, si) => {
    const arr = [];
    const N = sec.teeth;
    for (let k = 0; k < N; k++) {
      const ang = sec.center - TEETH_SPAN / 2 + k * (TEETH_SPAN / (N - 1));
      const anchor = document.createElement("div");
      anchor.className = "tooth-anchor";
      anchor.style.transform = `rotate(${ang.toFixed(2)}deg) translateY(-${RING_R}px)`;
      const tooth = document.createElement("div");
      const type = toothType(ang, sec.key[0] === "U" ? "top" : "bottom");
      tooth.className = "tooth " + type;
      const dim = TOOTH_DIMS[type];
      const w = dim.w + rnd(-1, 1.5);
      const h = dim.h + rnd(-1.5, 1.5);
      tooth.style.width = w.toFixed(1) + "px";
      tooth.style.height = h.toFixed(1) + "px";
      tooth.style.margin = `${(-h / 2).toFixed(1)}px 0 0 ${(-w / 2).toFixed(1)}px`;
      tooth.style.borderRadius = dim.radii[(k + si) % dim.radii.length];
      anchor.appendChild(tooth);
      teethFrag.appendChild(anchor);
      arr.push(tooth);
    }
    teethBySection.push(arr);

    // progress dot
    const dot = document.createElement("span");
    dot.className = "dot";
    els.dots.appendChild(dot);
    dotEls.push(dot);

    // label positioned around the ring at the section's center angle
    const rad = (sec.center * Math.PI) / 180;
    const x = 160 + 150 * Math.sin(rad);
    const y = 160 - 150 * Math.cos(rad);
    const lab = document.createElement("div");
    // Side labels sit beside the ring and would run under the mascot in
    // languages with longer words, so they get a width cap and wrap instead.
    lab.className = "qlabel" + (sec.type === "back" ? " side" : "");
    lab.textContent = t().sections[sec.key];
    lab.style.left = x.toFixed(1) + "px";
    lab.style.top = y.toFixed(1) + "px";
    els.labels.appendChild(lab);
    labelEls.push(lab);
  });
  els.teeth.appendChild(teethFrag);
}

// ---- Ring geometry ---------------------------------------------------------
const CD_CIRC = 2 * Math.PI * 46;
const ARC_CIRC = 2 * Math.PI * RING_R;
els.cdRing.style.strokeDasharray = CD_CIRC.toFixed(2);
els.arc.style.strokeDasharray = `${(ARC_CIRC * ARC_SPAN_DEG / 360).toFixed(2)} ${ARC_CIRC.toFixed(2)}`;

// ---- Settings: sound + calm mode ------------------------------------------
let soundOn = true;
let calm = false;
try { calm = localStorage.getItem("brushBuddy.calm") === "1"; } catch (e) {}
function applyCalm() {
  els.app.setAttribute("data-calm", calm ? "true" : "false");
  els.calmBtn.textContent = calm ? "🌙" : "☀️";
  els.calmBtn.setAttribute("aria-pressed", String(calm));
  els.calmBtn.title = calm ? t().calmOn : t().calmOff;
}

// ---- Sound (Web Audio, no assets) -----------------------------------------
let audioCtx = null;
function ensureAudio() {
  if (!audioCtx) {
    try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
    catch (e) { audioCtx = null; }
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
}
function tone(freq, start, dur, type = "sine", gain = 0.16) {
  if (!soundOn || !audioCtx) return;
  const t0 = audioCtx.currentTime + start;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g).connect(audioCtx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}
function sectionBeep() {
  if (calm) { tone(440, 0, 0.2, "sine", 0.07); return; }
  tone(660, 0, 0.16, "triangle"); tone(880, 0.11, 0.16, "triangle");
}
function surfaceTick() { if (!calm) tone(560, 0, 0.09, "sine", 0.06); }
function endSound() {
  if (calm) { tone(523, 0, 0.3, "sine", 0.1); tone(659, 0.18, 0.34, "sine", 0.1); return; }
  [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.16, 0.32, "triangle", 0.2));
}
function buzz(p) { if (calm || !navigator.vibrate) return; try { navigator.vibrate(p); } catch (e) {} }

// ---- Wake lock -------------------------------------------------------------
let wakeLock = null;
async function requestWake() {
  try { if ("wakeLock" in navigator) wakeLock = await navigator.wakeLock.request("screen"); }
  catch (e) {}
}
function releaseWake() { try { wakeLock && wakeLock.release(); } catch (e) {} wakeLock = null; }

// ---- Buddy reaction --------------------------------------------------------
let cheerTimer = null;
function cheerBuddy() {
  els.buddyBody.classList.remove("cheer");
  void els.buddyBody.offsetWidth;
  els.buddyBody.classList.add("cheer");
  clearTimeout(cheerTimer);
  cheerTimer = setTimeout(() => els.buddyBody.classList.remove("cheer"), 600);
}

// ---- Germs (scrub-away, sequenced by surface) ------------------------------
let activeGerms = [];
let germWindowTotal = 0;
let currentWindow = -1;
const GERM_SIZE = 12;
function spawnGermsForSurface(sectionIdx, surfKey) {
  clearGerms();
  teethBySection[sectionIdx].forEach((tooth) => {
    // Each ring tooth points radially outward: its top edge is the OUTER (cheek)
    // tip and its bottom edge is the INNER (tongue) end. Position germs relative
    // to the tooth's own size so "outside/top/inside" land correctly on every
    // tooth shape (incisor / canine / molar).
    const w = parseFloat(tooth.style.width) || 16;
    const h = parseFloat(tooth.style.height) || 24;
    let top;
    if (surfKey === "out") top = -1;                 // outer tip (cheek side)
    else if (surfKey === "in") top = h - GERM_SIZE + 1; // inner end (tongue side)
    else top = (h - GERM_SIZE) / 2;                  // chewing surface (middle)
    const left = (w - GERM_SIZE) / 2;
    const germ = document.createElement("span");
    germ.className = "germ";
    germ.style.left = (left + (Math.random() * 1.2 - 0.6)).toFixed(1) + "px";
    germ.style.top = (top + (Math.random() * 1.2 - 0.6)).toFixed(1) + "px";
    germ.style.animationDelay = (Math.random() * 1.2).toFixed(2) + "s";
    tooth.appendChild(germ);
    activeGerms.push(germ);
  });
  germWindowTotal = activeGerms.length;
}
function popGerm() {
  const germ = activeGerms.pop();
  if (!germ) return;
  germ.classList.add("pop");
  setTimeout(() => germ.remove(), 320);
}
function clearGerms() {
  activeGerms.forEach((g) => g.remove());
  activeGerms = [];
  germWindowTotal = 0;
  els.teeth.querySelectorAll(".germ").forEach((g) => g.remove());
}

// ---- Dirt on the tooth mascot (fades as it gets clean & happy) -------------
// One smudge per section, scattered over the crown, so a smudge fades each time
// a section is completed. Every smudge is generated with a random blobby shape,
// size, tint, rotation and a few scattered sand grains, so no two are alike.
const DIRT = [
  { l: 26, t: 24, s: 16 }, { l: 56, t: 22, s: 13 }, { l: 22, t: 46, s: 15 },
  { l: 60, t: 44, s: 14 }, { l: 34, t: 60, s: 14 }, { l: 50, t: 58, s: 12 },
];
const EARTH = ["#BE9A5E", "#C9A874", "#B0894C", "#B6884A", "#C4A06A", "#A87C42"];
const rnd = (a, b) => a + Math.random() * (b - a);
function blobRadius() {
  const v = () => Math.round(rnd(34, 66));
  return `${v()}% ${v()}% ${v()}% ${v()}% / ${v()}% ${v()}% ${v()}% ${v()}%`;
}
const dirtEls = [];
function buildDirt() {
  const dirt = document.getElementById("dirt");
  DIRT.forEach((d, i) => {
    const w = d.s + rnd(-3, 4);
    const h = d.s * rnd(0.7, 0.95) + rnd(-2, 3);
    const sp = document.createElement("span");
    sp.className = "dirt-spot";
    sp.style.left = (d.l + rnd(-3, 3)).toFixed(1) + "px";
    sp.style.top = (d.t + rnd(-3, 3)).toFixed(1) + "px";
    sp.style.width = w.toFixed(1) + "px";
    sp.style.height = h.toFixed(1) + "px";
    sp.style.background = EARTH[(Math.random() * EARTH.length) | 0];
    sp.style.borderRadius = blobRadius();
    sp.style.boxShadow = "inset -1px -2px 1px rgba(0,0,0,0.16)";
    sp.style.setProperty("--rot", Math.round(rnd(-35, 35)) + "deg");
    sp.style.transitionDelay = (i * 0.05).toFixed(2) + "s";
    // a few random sand grains around the smudge
    const grains = 2 + ((Math.random() * 2) | 0);
    for (let g = 0; g < grains; g++) {
      const gs = rnd(2, 5);
      const gr = document.createElement("span");
      gr.className = "dirt-grain";
      gr.style.width = gs.toFixed(1) + "px";
      gr.style.height = gs.toFixed(1) + "px";
      gr.style.left = (rnd(-4, w - gs + 4)).toFixed(1) + "px";
      gr.style.top = (rnd(-4, h - gs + 4)).toFixed(1) + "px";
      gr.style.borderRadius = blobRadius();
      sp.appendChild(gr);
    }
    dirt.appendChild(sp);
    dirtEls.push(sp);
  });
}
function updateDirt() {
  const cleaned = done ? dirtEls.length : (started ? si : 0);
  dirtEls.forEach((d, i) => d.classList.toggle("clean", i < cleaned));
}

// ---- State machine ---------------------------------------------------------
let si = 0;             // current section index, N_SECTIONS when done
let timeLeft = null;    // seconds left in the current section
let running = false;
let started = false;
let done = false;
let ticker = null;

function curSecs() { return SECTIONS[Math.min(si, N_SECTIONS - 1)].secs; }
function moodIndex() {
  if (!started) return 0;
  if (done) return 4;
  return Math.min(4, Math.round((si / N_SECTIONS) * 4));
}

function enterSection(i, announce) {
  clearGerms();
  currentWindow = -1; // germs for the first surface are spawned by updateBrushing()
  if (announce) { cheerBuddy(); sectionBeep(); buzz([110, 50, 110]); }
}

// Drives the surface cue + the surface-sequenced germs. Within a section the
// single countdown ring keeps running (no hard 18-way split); germs simply move
// outside → top → inside and vanish as the child scrubs.
function surfaceLabel(sec, surfKey) {
  const d = t();
  const s = SURF[surfKey];
  if (sec.type === "front") {
    return `${surfKey === "in" ? "↕️" : "🦷"} ${surfKey === "in" ? d.insideFront : d.frontTeeth} · ${d.brushUpDown}`;
  }
  return `${s.icon} ${d.surf[surfKey].label} · ${d.surf[surfKey].hint}`;
}
function updateBrushing() {
  if (!started || done || timeLeft == null) { els.surfaceCue.textContent = ""; currentWindow = -1; return; }
  const sec = SECTIONS[si];
  const surfaces = sectionSurfaces(sec);
  const winLen = sec.secs / surfaces.length;
  const into = sec.secs - timeLeft;
  const win = Math.min(surfaces.length - 1, Math.floor(into / winLen));
  if (win !== currentWindow) {
    currentWindow = win;
    spawnGermsForSurface(si, surfaces[win]);
    if (into > 0.5) surfaceTick(); // soft "move to the next surface" cue
  }
  els.surfaceCue.textContent = surfaceLabel(sec, surfaces[win]);
  // scrub this surface's germs away across its sub-window
  const inWinRemain = winLen - (into - win * winLen);
  const target = Math.ceil(germWindowTotal * (inWinRemain / winLen));
  while (activeGerms.length > target) popGerm();
}

function render() {
  const mood = moodIndex();
  els.status.textContent = !started ? t().ready : done ? t().done : t().sectionOf(si + 1, N_SECTIONS);

  for (let q = 0; q < N_SECTIONS; q++) {
    const active = started && !done && q === si;
    const completed = done || (started && q < si);
    dotEls[q].classList.toggle("active", active);
    dotEls[q].classList.toggle("done", completed);
    labelEls[q].classList.toggle("active", active);
    labelEls[q].classList.toggle("done", completed);
    teethBySection[q].forEach((t) => {
      t.classList.toggle("active", active);
      t.classList.toggle("done", completed);
    });
  }

  const arcVisible = started && !done;
  els.arc.classList.toggle("show", arcVisible);
  if (arcVisible) els.arc.style.transform = `rotate(${SECTIONS[si].center - 116}deg)`;

  const frac = (started && !done && timeLeft != null) ? (timeLeft / curSecs()) : (done ? 0 : 1);
  els.cdRing.style.strokeDashoffset = (CD_CIRC * (1 - frac)).toFixed(2);

  els.face.classList.toggle("sad", mood === 0);
  els.buddyBody.classList.toggle("excited", done);
  els.mouth.setAttribute("d", MOUTHS[mood]);
  els.mouth.setAttribute("fill", mood >= 4 ? "var(--mouth-excited)" : "transparent");
  els.says.textContent = t().says[mood];

  updateDirt();
  updateBrushing();

  els.primary.textContent = !started ? t().start : done ? t().again : running ? t().pause : t().resume;
}

function tick() {
  if (!running) return;
  if (timeLeft > 1) { timeLeft -= 1; render(); return; }
  if (si < N_SECTIONS - 1) {
    si += 1;
    timeLeft = curSecs();
    enterSection(si, true);
    render();
    return;
  }
  finish();
}

function finish() {
  clearInterval(ticker);
  ticker = null;
  running = false;
  done = true;
  si = N_SECTIONS;
  timeLeft = 0;
  clearGerms();
  render();
  cheerBuddy();
  launchFairy();
  endSound();
  buzz([90, 40, 90, 40, 220]);
  releaseWake();
  document.dispatchEvent(new CustomEvent("brush:complete", { detail: { sections: N_SECTIONS, seconds: 120 } }));
}

// ---- Tooth-fairy finale ----------------------------------------------------
// A cute SVG fairy flies in along a curvy path (animateMotion), flaps her wings,
// then hovers and waves her wand ("cheering"). Reduced-motion: appears centered,
// no flight/flap.
function clearFairy() { els.fairy.innerHTML = ""; }

// Finale: the chosen hero's transparent (alpha) clip floats over the done scene,
// so it works with any colour scheme.
//
// Each clip ships twice because no single format carries alpha everywhere:
// Chrome and Firefox play VP9-in-WebM with its alpha plane and cannot decode
// HEVC alpha; WebKit is exactly the other way round. Every browser on iOS is
// WebKit, so the check is for the engine rather than for the OS. Getting this
// wrong is quiet — the wrong file still plays, just opaque, with the mascot in
// a black box — so prefer per-engine rather than letting <source> negotiate.
const WEBKIT = navigator.vendor === "Apple Computer, Inc.";
function heroSources(hero) {
  const mp4 = `<source src="heroes/${hero}.mp4" type='video/mp4; codecs="hvc1"'>`;
  const webm = `<source src="heroes/${hero}.webm" type="video/webm">`;
  return WEBKIT ? mp4 + webm : webm + mp4;
}

// Last resort when neither clip decodes: the hero's own still, faded in exactly
// like the video it replaces. Every hero ships one, so a buddy preview always
// shows that buddy rather than an empty box.
function showHeroStill(hero) {
  const img = document.createElement("img");
  img.className = "hero-video";
  img.alt = "";
  img.src = `heroes/${hero}.png`;
  els.fairy.appendChild(img);
  requestAnimationFrame(() => img.classList.add("show"));
  return img;
}

let heroFadeTimer = null;
// Play a hero's transparent clip over the scene: fade in, then fade out shortly
// after it ends so it never lingers on top of the controls. Used for the finale
// (isFinale → SVG/reduced-motion fallback) and for previews when picking a hero.
function playHero(hero, isFinale) {
  clearFairy();
  clearTimeout(heroFadeTimer);
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (isFinale && reduced) return launchFairySVG();
  const v = document.createElement("video");
  v.className = "hero-video";
  v.muted = true; v.autoplay = true; v.playsInline = true;
  v.setAttribute("playsinline", "");
  v.innerHTML = heroSources(hero);
  let faded = false;
  const fadeOut = () => {
    if (faded) return; faded = true;
    v.classList.remove("show");
    setTimeout(() => { if (v.parentNode) v.remove(); }, 650);
  };
  // The finale keeps its animated SVG; a preview shows the buddy's still, which
  // is the whole point of the picker.
  const fallback = () => {
    if (v.parentNode) v.remove();
    if (isFinale) { launchFairySVG(); return; }
    const img = showHeroStill(hero);
    heroFadeTimer = setTimeout(() => {
      img.classList.remove("show");
      setTimeout(() => { if (img.parentNode) img.remove(); }, 650);
    }, 2200);
  };
  v.addEventListener("error", fallback, { once: true });
  v.addEventListener("loadeddata", () => {
    if (v.play) v.play().catch(() => {});
    requestAnimationFrame(() => v.classList.add("show"));
  });
  v.addEventListener("ended", () => { heroFadeTimer = setTimeout(fadeOut, 400); }, { once: true });
  els.fairy.appendChild(v);
  setTimeout(() => { if (!v.videoWidth) fallback(); }, 1500);  // asset missing → fallback
  heroFadeTimer = setTimeout(fadeOut, 5000);                   // safety: never linger
}
function launchFairy() { playHero(currentHero(), true); }

function launchFairySVG() {
  const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const flyDur = calm ? 3.2 : 2.6;
  // loopy flight: swoop up from the lower-left, do a loop-the-loop, settle center
  const flyPath = "M -80 800 C 130 560, 285 605, 250 455 C 226 360, 150 360, 178 452 C 198 524, 286 496, 250 412 C 232 362, 210 380, 195 360";
  const motion = reduced ? "" :
    `<animateMotion id="fFly" begin="indefinite" dur="${flyDur}s" fill="freeze" calcMode="paced" path="${flyPath}"/>` +
    `<animateTransform attributeName="transform" additive="sum" type="translate" begin="${flyDur}s" dur="2.8s" repeatCount="indefinite" calcMode="spline" keyTimes="0;0.5;1" keySplines="0.45 0 0.55 1;0.45 0 0.55 1" values="0 0;0 -9;0 0"/>`;
  const flap = (pivot, sign) => reduced ? "" :
    `<animateTransform attributeName="transform" type="rotate" values="0 ${pivot} -4;${sign * 22} ${pivot} -4;0 ${pivot} -4" dur="0.25s" repeatCount="indefinite"/>`;
  const wandAnim = reduced ? "" :
    `<animateTransform attributeName="transform" type="rotate" begin="${flyDur}s" values="0 11 2;-22 11 2;0 11 2" dur="0.8s" repeatCount="indefinite"/>`;
  const twinkle = (begin, dur) => reduced ? "" :
    `<animateTransform attributeName="transform" type="scale" begin="${begin}" dur="${dur}" values="0.5;1.2;0.5" keyTimes="0;0.5;1" repeatCount="indefinite"/>`;
  const gOpen = reduced ? '<g transform="translate(195,360)">' : "<g>";

  const defs =
    '<defs>' +
      '<radialGradient id="fWing" cx="38%" cy="28%" r="80%">' +
        '<stop offset="0%" stop-color="#ffffff" stop-opacity="0.97"/>' +
        '<stop offset="55%" stop-color="#d6e6ff" stop-opacity="0.72"/>' +
        '<stop offset="100%" stop-color="#b79ced" stop-opacity="0.5"/>' +
      '</radialGradient>' +
      '<radialGradient id="fGlow" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="#fff3b0" stop-opacity="0.95"/>' +
        '<stop offset="100%" stop-color="#fff3b0" stop-opacity="0"/>' +
      '</radialGradient>' +
      '<radialGradient id="fHalo" cx="50%" cy="50%" r="50%">' +
        '<stop offset="0%" stop-color="#ffdcec" stop-opacity="0.6"/>' +
        '<stop offset="100%" stop-color="#ffdcec" stop-opacity="0"/>' +
      '</radialGradient>' +
    '</defs>';

  const fairy = [
    '<circle cx="0" cy="-8" r="50" fill="url(#fHalo)"/>',
    `<g>${flap(-9, 1)}<ellipse cx="-32" cy="-20" rx="20" ry="31" fill="url(#fWing)" stroke="#fff" stroke-width="1.4"/><ellipse cx="-27" cy="10" rx="15" ry="22" fill="url(#fWing)" stroke="#fff" stroke-width="1.2"/></g>`,
    `<g>${flap(9, -1)}<ellipse cx="32" cy="-20" rx="20" ry="31" fill="url(#fWing)" stroke="#fff" stroke-width="1.4"/><ellipse cx="27" cy="10" rx="15" ry="22" fill="url(#fWing)" stroke="#fff" stroke-width="1.2"/></g>`,
    '<path d="M0 -2 C -11 -2 -17 6 -19 18 C -23 36 -21 48 0 50 C 21 48 23 36 19 18 C 17 6 11 -2 0 -2 Z" fill="#FF6FAE"/>',
    '<path d="M-19 34 Q0 44 19 34 Q15 48 0 50 Q-15 48 -19 34 Z" fill="#ff96c4"/>',
    '<rect x="-6" y="-12" width="12" height="16" rx="6" fill="#FDE0C4"/>',
    '<line x1="4" y1="-4" x2="12" y2="2" stroke="#FDE0C4" stroke-width="4.4" stroke-linecap="round"/>',
    '<circle cx="0" cy="-26" r="17" fill="#FDE0C4"/>',
    '<circle cx="-9" cy="-21" r="3.4" fill="#ffb0c6" opacity="0.85"/><circle cx="9" cy="-21" r="3.4" fill="#ffb0c6" opacity="0.85"/>',
    '<circle cx="-6" cy="-27" r="2.6" fill="#3a2a2a"/><circle cx="6" cy="-27" r="2.6" fill="#3a2a2a"/>',
    '<circle cx="-5.1" cy="-28" r="0.9" fill="#fff"/><circle cx="6.9" cy="-28" r="0.9" fill="#fff"/>',
    '<path d="M-5 -20 Q0 -15 5 -20" fill="none" stroke="#a85b48" stroke-width="1.7" stroke-linecap="round"/>',
    '<path d="M-17 -28 Q-15 -45 0 -45 Q15 -45 17 -28 Q8 -37 0 -36 Q-8 -37 -17 -28 Z" fill="#8a4b2f"/>',
    '<circle cx="0" cy="-44" r="6.5" fill="#8a4b2f"/>',
    `<g>${wandAnim}<line x1="11" y1="2" x2="36" y2="-22" stroke="#caa05a" stroke-width="2.8" stroke-linecap="round"/><circle cx="38" cy="-24" r="13" fill="url(#fGlow)"/><path d="M38 -34 l3 6.4 7 0.9 -5.2 4.9 1.3 7 -6.1 -3.4 -6.1 3.4 1.3 -7 -5.2 -4.9 7 -0.9 z" fill="#FFD54A" stroke="#F4B400" stroke-width="0.8"/></g>`,
    `<g transform="translate(-46,-34)"><g>${twinkle('0.2s','1.3s')}<text font-size="14">\u2728</text></g></g>`,
    `<g transform="translate(44,18)"><g>${twinkle('0.6s','1.1s')}<text font-size="12">\u2728</text></g></g>`,
    `<g transform="translate(-30,36)"><g>${twinkle('0.9s','1.5s')}<text font-size="10">\u2728</text></g></g>`,
    `<g transform="translate(30,-46)"><g>${twinkle(flyDur + 's','1.2s')}<text font-size="13">\u2b50</text></g></g>`,
  ].join("");

  els.fairy.innerHTML =
    '<svg class="fairy-svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">' +
      defs + gOpen + motion + '<g transform="scale(1.18)">' + fairy + '</g></g>' +
    '</svg>';
  // SMIL begin is on the document timeline, so a fairy inserted late would skip
  // its fly-in. Kick the motion off from "now" so she actually flies in + loops.
  const fly = els.fairy.querySelector("#fFly");
  if (fly && fly.beginElement) { try { fly.beginElement(); } catch (e) {} }
}

// ---- Controls --------------------------------------------------------------
function start() {
  ensureAudio();
  requestWake();
  clearInterval(ticker);
  started = true; running = true; done = false; si = 0; timeLeft = SECTIONS[0].secs;
  clearFairy();
  enterSection(0, false);
  render();
  ticker = setInterval(tick, 1000);
}
function togglePause() {
  running = !running;
  if (running) { ensureAudio(); requestWake(); } else { releaseWake(); }
  render();
}
function reset() {
  clearInterval(ticker);
  ticker = null;
  started = false; running = false; done = false; si = 0; timeLeft = null;
  currentWindow = -1;
  clearGerms();
  clearFairy();
  render();
  releaseWake();
}

els.primary.addEventListener("click", () => {
  if (!started || done) start();
  else togglePause();
});
els.reset.addEventListener("click", reset);
els.soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  els.soundBtn.textContent = soundOn ? "🔊" : "🔇";
  if (soundOn) ensureAudio();
});
els.calmBtn.addEventListener("click", () => {
  calm = !calm;
  try { localStorage.setItem("brushBuddy.calm", calm ? "1" : "0"); } catch (e) {}
  applyCalm();
});

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible" && running) requestWake();
});

// ---- Settings: colour scheme + hero (saved on-device) ----------------------
const THEMES = [
  { key: "candy",        label: "Candy",    accent: "#FF6FAE", accent2: "#B79CED", happy: "#5FD0B6", bg: "#FFF0F7", text: "#6B3A56" },
  { key: "rosewater",    label: "Rosewater",accent: "#F06C9B", accent2: "#C9A7F0", happy: "#5FCBA0", bg: "#FFF4F8", text: "#5C3147" },
  { key: "peach-blossom",label: "Peach",    accent: "#FF8A6B", accent2: "#E59ACB", happy: "#6FCF97", bg: "#FFF3EC", text: "#6B3B33" },
  { key: "rocket",       label: "Rocket",   accent: "#3D6FE0", accent2: "#3FC4D6", happy: "#FF9F45", bg: "#EAF1FF", text: "#1C3061" },
  { key: "dino",         label: "Dino",     accent: "#2FA36B", accent2: "#3FBFD8", happy: "#F2A03D", bg: "#E9F8F0", text: "#173D31" },
  { key: "ocean",        label: "Ocean",    accent: "#13A6A6", accent2: "#54C7E8", happy: "#7FCF6E", bg: "#E5FAF8", text: "#0E4D4D" },
  { key: "sunshine",     label: "Sunshine", accent: "#FF9E2C", accent2: "#FFD24C", happy: "#5CC98B", bg: "#FFF8E8", text: "#5E4220" },
  { key: "mint-coral",   label: "Mint",     accent: "#FF7A6E", accent2: "#57D0C0", happy: "#52C58A", bg: "#EFFAF6", text: "#27514A" },
  { key: "bright",       label: "Bright",   accent: "#2D7DD2", accent2: "#F4C430", happy: "#3FB57E", bg: "#EAF4FF", text: "#1B3A57" },
];
// Shown in the picker by group, in this order. Adding a buddy: an entry here,
// its name in I18N, its assets, and the HEROES lists in sw.js and
// scripts/sync-web-assets.sh (see scripts/video_prompt.md for the art).
const HERO_GROUPS = ["people", "animals", "magic"];
const HEROES = [
  { key: "girl-dentist", label: "Girl Dentist", group: "people" },
  { key: "boy-dentist",  label: "Boy Dentist",  group: "people" },
  { key: "girl-super",   label: "Girl Hero",    group: "people" },
  { key: "boy-super",    label: "Boy Hero",     group: "people" },
  { key: "astronaut",    label: "Astronaut",    group: "people" },
  { key: "pirate",       label: "Pirate",       group: "people" },
  { key: "ninja",        label: "Ninja",        group: "people" },
  { key: "princess",     label: "Princess",     group: "people" },
  { key: "knight",       label: "Knight",       group: "people" },
  { key: "soccer",       label: "Soccer Player", group: "people" },
  { key: "skateboarder", label: "Skater",       group: "people" },
  { key: "puppy",        label: "Puppy",        group: "animals" },
  { key: "panda",        label: "Panda",        group: "animals" },
  { key: "dinosaur",     label: "Dinosaur",     group: "animals" },
  { key: "dolphin",      label: "Dolphin",      group: "animals" },
  { key: "kitten",       label: "Kitten",       group: "animals" },
  { key: "lion",         label: "Lion Cub",     group: "animals" },
  { key: "penguin",      label: "Penguin",      group: "animals" },
  { key: "monkey",       label: "Monkey",       group: "animals" },
  { key: "capybara",     label: "Capybara",     group: "animals" },
  { key: "fairy",        label: "Fairy",        group: "magic" },
  { key: "unicorn",      label: "Unicorn",      group: "magic" },
  { key: "robot",        label: "Robot",        group: "magic" },
  { key: "wizard",       label: "Wizard",       group: "magic" },
  { key: "dragon",       label: "Dragon",       group: "magic" },
  { key: "mermaid",      label: "Mermaid",      group: "magic" },
  { key: "planet",       label: "Planet",       group: "magic" },
];
// Buddies added in this release get a NEW badge in the picker.
const NEW_HEROES = ["astronaut", "pirate", "puppy", "ninja", "princess", "panda", "dinosaur", "dolphin", "robot", "wizard", "knight", "dragon", "kitten", "lion", "mermaid", "soccer", "skateboarder", "penguin", "planet", "monkey", "capybara"];
let heroFilter = "all";

function currentTheme() { try { return localStorage.getItem("brushBuddy.theme") || "candy"; } catch (e) { return "candy"; } }
function currentHero() { try { return localStorage.getItem("brushBuddy.hero") || "fairy"; } catch (e) { return "fairy"; } }

function applyTheme(key) {
  const t = THEMES.find((x) => x.key === key) || THEMES[0];
  const s = document.documentElement.style;
  s.setProperty("--accent", t.accent);
  s.setProperty("--accent2", t.accent2);
  s.setProperty("--happy", t.happy);
  s.setProperty("--bg", t.bg);
  s.setProperty("--text", t.text);
  s.setProperty("--mouth-excited", t.accent);
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", t.accent);
  try { localStorage.setItem("brushBuddy.theme", t.key); } catch (e) {}
}
// Point the home-screen / tab icons at the chosen buddy. iOS reads
// apple-touch-icon and Android reads the manifest, both at "Add to Home Screen"
// time, so picking a buddy before installing makes that mascot the app icon.
// (An already-installed icon can't be changed — an OS limitation.)
function setAppIcons(key) {
  const set = (sel, href) => { const el = document.querySelector(sel); if (el) el.setAttribute("href", href); };
  set('link[rel="manifest"]', `manifests/${key}.webmanifest`);
  set('link[rel="apple-touch-icon"]', `icons/hero-${key}-apple-180.png`);
  set('link[rel="icon"]', `icons/hero-${key}-64.png`);
}
function applyHero(key) {
  try { localStorage.setItem("brushBuddy.hero", key); } catch (e) {}
  setAppIcons(key);
}

function buildSettings() {
  // Rebuilt whenever the language changes, so labels/aria re-translate while the
  // current theme/hero/language selection is re-derived from saved state.
  const lg = document.getElementById("langGrid");
  lg.innerHTML = "";
  LANGS.forEach((code) => {
    const b = document.createElement("button");
    b.className = "lang-pick" + (code === lang ? " sel" : "");
    b.setAttribute("lang", code);
    b.textContent = I18N[code].langName;
    b.setAttribute("aria-label", I18N[code].langName);
    b.addEventListener("click", () => { if (code !== lang) setLang(code); });
    lg.appendChild(b);
  });

  const tg = document.getElementById("themeGrid");
  tg.innerHTML = "";
  THEMES.forEach((th) => {
    const name = t().themes[th.key] || th.label;
    const b = document.createElement("button");
    b.className = "swatch" + (th.key === currentTheme() ? " sel" : "");
    b.title = name;
    b.setAttribute("aria-label", t().colourOf(name));
    b.innerHTML = `<i style="background:${th.bg}"></i><b style="background:${th.accent}"></b>`;
    b.addEventListener("click", () => {
      applyTheme(th.key);
      tg.querySelectorAll(".swatch").forEach((s) => s.classList.remove("sel"));
      b.classList.add("sel");
    });
    tg.appendChild(b);
  });

  buildBuddyRow();
  buildIconRow();
  buildPicker();
}

const heroName = (key) => t().heroes[key] || (HEROES.find((h) => h.key === key) || HEROES[0]).label;

// Settings shows only the current buddy; "Change" opens the full picker.
function buildBuddyRow() {
  const key = currentHero(), d = t();
  const row = document.getElementById("buddyRow");
  row.setAttribute("aria-label", `${d.buddyOf(heroName(key))}. ${d.change}`);
  row.innerHTML = `<img src="icons/hero-${key}-192.png" alt="" />` +
    `<span class="buddy-row-text"><b>${heroName(key)}</b><small>${d.buddyCount(HEROES.length)}</small></span>` +
    `<span class="buddy-row-go">${d.change}<svg width="9" height="14" viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
}

// The iOS app can change its home-screen icon (a separate choice from the buddy;
// iOS shows its own "icon changed" alert, so it is only ever done on a tap).
const nativeIcon = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.icon;
function currentIcon() { try { return localStorage.getItem("brushBuddy.icon") || "girl-dentist"; } catch (e) { return "girl-dentist"; } }
function buildIconRow() {
  if (!nativeIcon) return;
  const key = currentIcon(), d = t();
  const row = document.getElementById("iconRow");
  row.hidden = document.getElementById("iconHead").hidden = false;
  row.setAttribute("aria-label", `${d.iconOf(heroName(key))}. ${d.change}`);
  row.innerHTML = `<img src="icons/app-${key}-180.png" alt="" />` +
    `<span class="buddy-row-text"><b>${heroName(key)}</b><small>${d.iconSub}</small></span>` +
    `<span class="buddy-row-go">${d.change}<svg width="9" height="14" viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
}

// Full-screen picker: filter chips, then one titled grid per group. The same
// picker chooses the buddy (pickerMode "hero") or the iOS app icon ("icon").
let pickerMode = "hero";
function buildPicker() {
  const d = t(), icon = pickerMode === "icon", current = icon ? currentIcon() : currentHero();
  document.getElementById("pickerTitle").textContent = icon ? d.pickIcon : d.pickBuddy;
  document.getElementById("pickerBack").setAttribute("aria-label", d.back);
  const chips = document.getElementById("pickerChips");
  chips.innerHTML = "";
  ["all"].concat(HERO_GROUPS).forEach((g) => {
    const n = g === "all" ? HEROES.length : HEROES.filter((h) => h.group === g).length;
    const b = document.createElement("button");
    b.className = "chip" + (g === heroFilter ? " sel" : "");
    b.setAttribute("aria-pressed", String(g === heroFilter));
    b.innerHTML = `${g === "all" ? d.all : d.groups[g]}<small>${n}</small>`;
    b.addEventListener("click", () => { heroFilter = g; buildPicker(); });
    chips.appendChild(b);
  });
  const body = document.getElementById("pickerBody");
  body.innerHTML = "";
  HERO_GROUPS.filter((g) => heroFilter === "all" || heroFilter === g).forEach((g) => {
    const h3 = document.createElement("h3");
    h3.textContent = d.groups[g];
    const grid = document.createElement("div");
    grid.className = "hero-grid";
    HEROES.filter((h) => h.group === g).forEach((h) => {
      const name = heroName(h.key);
      const b = document.createElement("button");
      b.className = "hero-pick" + (h.key === current ? " sel" : "");
      b.dataset.hero = h.key;
      b.setAttribute("aria-label", icon ? d.iconOf(name) : d.buddyOf(name));
      b.setAttribute("aria-pressed", String(h.key === current));
      b.innerHTML = icon ? `<img class="app-icon" src="icons/app-${h.key}-180.png" alt="" /><span>${name}</span>`
        : `<img src="icons/hero-${h.key}-192.png" alt="" /><span>${name}</span>` +
        (NEW_HEROES.indexOf(h.key) >= 0 ? `<i class="badge-new">${d.isNew}</i>` : "");
      b.addEventListener("click", () => {
        if (icon) {
          try { localStorage.setItem("brushBuddy.icon", h.key); } catch (e) {}
          nativeIcon.postMessage(h.key);
          buildIconRow();
          closePicker();
          return;
        }
        applyHero(h.key);
        buildBuddyRow();
        closePicker();
        closeSettings();
        playHero(h.key, false); // preview the chosen hero, then auto fade-out
      });
      grid.appendChild(b);
    });
    body.append(h3, grid);
  });
}

// Apply the current language to all static chrome (header buttons, settings
// headings, ring labels, reset button), then re-render the dynamic copy.
function applyI18n() {
  const d = t();
  document.documentElement.lang = lang;
  const setText = (id, s) => { const el = document.getElementById(id); if (el) el.textContent = s; };
  if (els.settingsBtn) { els.settingsBtn.setAttribute("aria-label", d.settings); els.settingsBtn.title = d.settings; }
  els.soundBtn.setAttribute("aria-label", d.sound); els.soundBtn.title = d.sound;
  els.calmBtn.setAttribute("aria-label", d.calmToggle);
  setText("settingsTitle", d.settings);
  setText("langHead", d.language);
  setText("colourHead", d.colour);
  setText("buddyHead", d.buddy);
  setText("iconHead", d.iconHead);
  const xClose = document.getElementById("settingsClose");
  if (xClose) xClose.setAttribute("aria-label", d.close);
  const card = document.getElementById("settingsCard");
  if (card) card.setAttribute("aria-label", d.settings);
  els.buddyBody.setAttribute("aria-label", d.buddyImg);
  els.reset.textContent = d.startOver;
  labelEls.forEach((lab, i) => { lab.textContent = d.sections[SECTIONS[i].key]; });
  applyCalm();  // refresh the calm-button title in the new language
  render();     // status, says, primary button, surface cue
}

function setLang(key) {
  lang = (LANGS.indexOf(key) >= 0) ? key : "en";
  try { localStorage.setItem("brushBuddy.lang", lang); } catch (e) {}
  buildSettings();  // re-translate theme/hero/language labels, keep selections
  applyI18n();
  document.dispatchEvent(new CustomEvent("brush:langchange"));
}

const settingsEl = document.getElementById("settings");
const pickerEl = document.getElementById("picker");
function openSettings() { settingsEl.hidden = false; }
function closeSettings() { settingsEl.hidden = true; }
function openPicker(mode) { pickerMode = mode; buildPicker(); pickerEl.hidden = false; document.getElementById("pickerBody").scrollTop = 0; }
function closePicker() { pickerEl.hidden = true; }
document.getElementById("buddyRow").addEventListener("click", () => openPicker("hero"));
document.getElementById("iconRow").addEventListener("click", () => openPicker("icon"));
document.getElementById("pickerBack").addEventListener("click", closePicker);
els.settingsBtn = document.getElementById("settingsBtn");
els.settingsBtn.addEventListener("click", openSettings);
document.getElementById("settingsClose").addEventListener("click", closeSettings);
settingsEl.addEventListener("click", (e) => { if (e.target === settingsEl) closeSettings(); });

// ---- Store review prompt (grown-ups only) ----------------------------------
// After the 3rd completed brush, a small card on the finish screen asks the
// grown-ups for a store review. Kids-category rules: nothing store-related
// happens until a grown-up passes a sum a young child can't do. Only the native
// apps show it — the web build has no store to review in, so no bridge, no card.
//   - at most once per 120 days, at most 3 times ever; "not now" counts
//   - never again once the gate has been passed (we can't know if they rated)
const REVIEW_KEY = "brushBuddy.review.v1";
const REVIEW_AFTER = 3;
const REVIEW_GAP_MS = 120 * 24 * 60 * 60 * 1000;
const REVIEW_MAX_ASKS = 3;
const REVIEW_DELAY_MS = 6000;  // let the hero finale play out first

function reviewBridge() {
  const ios = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.review;
  if (ios) return () => ios.postMessage("request");
  const android = window.BrushBuddyReview;
  if (android && typeof android.requestReview === "function") return () => android.requestReview();
  return null;
}
function loadReview() {
  const blank = { completed: 0, asks: 0, lastAsk: 0, gatePassed: false };
  try { return Object.assign(blank, JSON.parse(localStorage.getItem(REVIEW_KEY)) || {}); } catch (e) { return blank; }
}
function saveReview(r) { try { localStorage.setItem(REVIEW_KEY, JSON.stringify(r)); } catch (e) {} }
function reviewDue(r, now) {
  return !r.gatePassed && r.completed >= REVIEW_AFTER && r.asks < REVIEW_MAX_ASKS &&
    (!r.lastAsk || now - r.lastAsk >= REVIEW_GAP_MS);
}

const reviewEl = document.getElementById("review");
const reviewBody = document.getElementById("reviewBody");
let reviewTimer = null;
let gateAnswer = 0;

function closeReview() { reviewEl.hidden = true; reviewBody.innerHTML = ""; }

function reviewButton(text, cls, onClick) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = cls;
  b.textContent = text;
  if (onClick) b.addEventListener("click", onClick);
  return b;
}

function showReviewCard() {
  const d = t();
  reviewBody.innerHTML = "";
  const p = document.createElement("p");
  p.className = "review-text";
  p.textContent = d.reviewAsk;
  const row = document.createElement("div");
  row.className = "review-row";
  row.append(
    reviewButton(d.reviewNo, "review-btn", closeReview),
    reviewButton(d.reviewYes, "review-btn review-btn-main", () => showGate(false)),
  );
  reviewBody.append(p, row);
  reviewBody.setAttribute("aria-label", d.reviewYes);
  reviewEl.hidden = false;
}

// A two-digit sum with a carry: easy for a parent, out of reach for a 6-year-old.
function showGate(retry) {
  const d = t();
  const rnd = (lo, hi) => lo + Math.floor(Math.random() * (hi - lo + 1));
  const oa = rnd(3, 9), ob = rnd(10 - oa, 9);      // ones always carry
  const a = rnd(1, 4) * 10 + oa, b = rnd(1, 4) * 10 + ob;
  gateAnswer = a + b;
  reviewBody.innerHTML = "";
  const h = document.createElement("h2");
  h.textContent = d.gateTitle;
  const q = document.createElement("p");
  q.className = "review-text";
  q.textContent = (retry ? d.gateWrong + " " : "") + d.gateQ(a, b);
  const form = document.createElement("form");
  form.className = "review-row";
  const input = document.createElement("input");
  input.className = "review-input";
  input.type = "text";
  input.inputMode = "numeric";
  input.pattern = "[0-9]*";
  input.autocomplete = "off";
  input.maxLength = 3;
  input.setAttribute("aria-label", d.gateQ(a, b));
  const ok = reviewButton(d.gateOk, "review-btn review-btn-main");
  ok.type = "submit";
  form.append(input, reviewButton(d.reviewNo, "review-btn", closeReview), ok);
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (parseInt(input.value, 10) !== gateAnswer) { showGate(true); return; }
    const r = loadReview();
    r.gatePassed = true;
    saveReview(r);
    closeReview();
    const ask = reviewBridge();
    if (ask) { try { ask(); } catch (err) {} }
  });
  reviewBody.append(h, q, form);
  reviewBody.setAttribute("aria-label", d.gateTitle);
  reviewEl.hidden = false;
  input.focus();
}

document.addEventListener("brush:complete", () => {
  const r = loadReview();
  r.completed += 1;
  saveReview(r);
  if (!reviewBridge() || !reviewDue(r, Date.now())) return;
  clearTimeout(reviewTimer);
  reviewTimer = setTimeout(() => {
    // Only on the finish screen: not once they've started again or opened settings.
    if (!done || !settingsEl.hidden) return;
    const now = loadReview();
    if (!reviewDue(now, Date.now())) return;
    now.asks += 1;          // showing the card is the ask, so "not now" counts
    now.lastAsk = Date.now();
    saveReview(now);
    showReviewCard();
  }, REVIEW_DELAY_MS);
});
const dropReview = () => { clearTimeout(reviewTimer); closeReview(); };
els.primary.addEventListener("click", dropReview);
els.reset.addEventListener("click", dropReview);
reviewEl.addEventListener("click", (e) => { if (e.target === reviewEl) closeReview(); });

// ---- Init ------------------------------------------------------------------
buildScene();
buildDirt();
applyTheme(currentTheme());
setAppIcons(currentHero());
buildSettings();
applyI18n();
reset();

// ---- Service worker --------------------------------------------------------
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  });
}
