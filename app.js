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
// Back zones are brushed outside → top → inside, fronts outside → inside.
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
    calmToggle: "Toggle calm mode", calmName: "Calm mode", calmSub: "Softer colours and sounds, slower animation, no cheers",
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
    first: "First:",
    sparkling: "Every tooth is sparkling",
    cheers: { early: ["Great start!", "Nice and gentle", "Brush brush brush!", "Let's go!"], mid: ["Looking shiny!", "Bye-bye germs!", "Keep going!", "So sparkly!", "You've got this!"], late: ["Almost there!", "Last bit!", "Wow, sparkling!"] },
    insideFront: "Inside front",
    brushUpDown: "brush up & down",
    colourOf: (n) => "Colour: " + n,
    buddyOf: (n) => "Buddy: " + n,
    change: "Change", isNew: "NEW", special: "SPECIAL", pickBuddy: "Pick your buddy", iconHead: "App icon", pickIcon: "Pick the app icon", iconSub: "On your home screen", iconOf: (n) => "App icon: " + n, back: "Back", buddyCount: (n) => `${n} buddies to pick from`, all: "All", groups: { people: "People", animals: "Animals", magic: "Magic" },
    themes: { candy: "Candy", rosewater: "Rosewater", "peach-blossom": "Peach", rocket: "Rocket", dino: "Dino", ocean: "Ocean", sunshine: "Sunshine", "mint-coral": "Mint", bright: "Bright" },
    heroes: { fairy: "Fairy", "girl-dentist": "Girl Dentist", "boy-dentist": "Boy Dentist", "girl-super": "Girl Hero", "boy-super": "Boy Hero", unicorn: "Unicorn", astronaut: "Astronaut", pirate: "Pirate", puppy: "Puppy", ninja: "Ninja", princess: "Princess", robot: "Robot", panda: "Panda", dinosaur: "Dinosaur", dolphin: "Dolphin", wizard: "Wizard", knight: "Knight", dragon: "Dragon", kitten: "Kitten", lion: "Lion Cub", mermaid: "Mermaid", soccer: "Soccer Player", skateboarder: "Skater", penguin: "Penguin", planet: "Planet", monkey: "Monkey", capybara: "Capybara", firefighter: "Firefighter", police: "Police Officer", cowboy: "Cowboy", builder: "Builder", chef: "Chef", explorer: "Explorer", axolotl: "Axolotl", ghost: "Ghost", ballerina: "Ballerina", racer: "Racer", nurse: "Nurse", doctor: "Doctor", zookeeper: "Zookeeper", bunny: "Bunny", fox: "Fox", koala: "Koala", sloth: "Sloth", owl: "Owl", bear: "Bear Cub", elephant: "Elephant", giraffe: "Giraffe", yeti: "Yeti", phoenix: "Phoenix", rainbow: "Rainbow Cloud", star: "Star", genie: "Genie", santa: "Santa", reindeer: "Reindeer", firework: "Firework", threekings: "Three Kings", goat: "Lucky Goat", liondancer: "Lion Dancer", fanous: "Lantern", eid: "Eid", irishdancer: "Irish Dancer", goldfish: "Goldfish", easterbell: "Easter Bell", easterbunny: "Easter Bunny", dreidel: "Dreidel", carnival: "Carnival", holi: "Holi", frog: "Frog", koinobori: "Carp Streamer", mooncake: "Mooncake", bee: "Honey Bee", diwali: "Diwali", pumpkin: "Pumpkin", muertos: "Día de Muertos", turkey: "Turkey", sinterklaas: "Sinterklaas", piet: "Piet", earthmonkey: "Lucky Monkey" },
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
    calmToggle: "Rustmodus aan/uit", calmName: "Rustmodus", calmSub: "Zachtere kleuren en geluiden, tragere animatie, geen aanmoedigingen",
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
    first: "Eerst:",
    sparkling: "Elke tand glanst",
    cheers: { early: ["Goed begin!", "Zacht en rustig", "Poets poets poets!", "Daar gaan we!"], mid: ["Dat glimt al!", "Dag bacteriën!", "Ga zo door!", "Zo blinkend!", "Jij kan dit!"], late: ["Bijna klaar!", "Laatste stukje!", "Wauw, stralend!"] },
    insideFront: "Binnenkant voor",
    brushUpDown: "poets op en neer",
    colourOf: (n) => "Kleur: " + n,
    buddyOf: (n) => "Maatje: " + n,
    change: "Wijzig", isNew: "NIEUW", special: "SPECIAAL", pickBuddy: "Kies je maatje", iconHead: "App-icoon", pickIcon: "Kies het app-icoon", iconSub: "Op je beginscherm", iconOf: (n) => "App-icoon: " + n, back: "Terug", buddyCount: (n) => `${n} maatjes om uit te kiezen`, all: "Alle", groups: { people: "Mensen", animals: "Dieren", magic: "Magie" },
    themes: { candy: "Snoep", rosewater: "Rozenwater", "peach-blossom": "Perzik", rocket: "Raket", dino: "Dino", ocean: "Oceaan", sunshine: "Zonneschijn", "mint-coral": "Munt", bright: "Helder" },
    heroes: { fairy: "Fee", "girl-dentist": "Tandarts (meisje)", "boy-dentist": "Tandarts (jongen)", "girl-super": "Held (meisje)", "boy-super": "Held (jongen)", unicorn: "Eenhoorn", astronaut: "Astronaut", pirate: "Piraat", puppy: "Puppy", ninja: "Ninja", princess: "Prinses", robot: "Robot", panda: "Panda", dinosaur: "Dino", dolphin: "Dolfijn", wizard: "Tovenaar", knight: "Ridder", dragon: "Draak", kitten: "Kitten", lion: "Leeuwtje", mermaid: "Zeemeermin", soccer: "Voetballer", skateboarder: "Skater", penguin: "Pinguïn", planet: "Planeet", monkey: "Aapje", capybara: "Capibara", firefighter: "Brandweerman", police: "Politieagente", cowboy: "Cowboy", builder: "Bouwvakker", chef: "Kok", explorer: "Ontdekkingsreizigster", axolotl: "Axolotl", ghost: "Spookje", ballerina: "Ballerina", racer: "Coureur", nurse: "Verpleger", doctor: "Dokter", zookeeper: "Dierenverzorger", bunny: "Konijntje", fox: "Vosje", koala: "Koala", sloth: "Luiaard", owl: "Uil", bear: "Beertje", elephant: "Olifantje", giraffe: "Giraf", yeti: "Yeti", phoenix: "Feniks", rainbow: "Regenboogwolkje", star: "Sterretje", genie: "Wensgeest", santa: "Kerstman", reindeer: "Rendier", firework: "Vuurpijl", threekings: "Driekoningen", goat: "Geluksgeitje", liondancer: "Leeuwendanser", fanous: "Lantaarn", eid: "Suikerfeest", irishdancer: "Ierse danseres", goldfish: "Goudvisje", easterbell: "Paasklok", easterbunny: "Paashaas", dreidel: "Dreidel", carnival: "Carnaval", holi: "Holi", frog: "Kikker", koinobori: "Karpervlag", mooncake: "Maancake", bee: "Honingbij", diwali: "Diwali", pumpkin: "Pompoen", muertos: "Día de Muertos", turkey: "Kalkoen", sinterklaas: "Sinterklaas", piet: "Piet", earthmonkey: "Geluksaapje" },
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
    calmToggle: "Activer ou désactiver le mode calme", calmName: "Mode calme", calmSub: "Couleurs et sons plus doux, animation plus lente, sans encouragements",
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
    first: "D’abord :",
    sparkling: "Chaque dent brille",
    cheers: { early: ["Super début !", "Tout doux", "Brosse, brosse !", "C'est parti !"], mid: ["Ça brille !", "Bye bye microbes !", "Continue !", "Tout brillant !", "Tu gères !"], late: ["Presque fini !", "Dernier bout !", "Waouh, ça brille !"] },
    insideFront: "Intérieur devant",
    brushUpDown: "brosse de haut en bas",
    colourOf: (n) => "Couleur : " + n,
    buddyOf: (n) => "Copain : " + n,
    change: "Changer", isNew: "NOUVEAU", special: "SPÉCIAL", pickBuddy: "Choisis ton copain", iconHead: "Icône de l'app", pickIcon: "Choisis l'icône de l'app", iconSub: "Sur l'écran d'accueil", iconOf: (n) => "Icône de l'app : " + n, back: "Retour", buddyCount: (n) => `${n} copains au choix`, all: "Tous", groups: { people: "Personnages", animals: "Animaux", magic: "Magie" },
    themes: { candy: "Bonbon", rosewater: "Eau de rose", "peach-blossom": "Pêche", rocket: "Fusée", dino: "Dino", ocean: "Océan", sunshine: "Soleil", "mint-coral": "Menthe", bright: "Éclatant" },
    heroes: { fairy: "Fée", "girl-dentist": "Dentiste (fille)", "boy-dentist": "Dentiste (garçon)", "girl-super": "Héroïne", "boy-super": "Héros", unicorn: "Licorne", astronaut: "Astronaute", pirate: "Pirate", puppy: "Chiot", ninja: "Ninja", princess: "Princesse", robot: "Robot", panda: "Panda", dinosaur: "Dinosaure", dolphin: "Dauphin", wizard: "Magicien", knight: "Chevalier", dragon: "Dragon", kitten: "Chaton", lion: "Lionceau", mermaid: "Sirène", soccer: "Footballeur", skateboarder: "Skateuse", penguin: "Pingouin", planet: "Planète", monkey: "Singe", capybara: "Capybara", firefighter: "Pompier", police: "Policière", cowboy: "Cow-boy", builder: "Constructeur", chef: "Cheffe", explorer: "Exploratrice", axolotl: "Axolotl", ghost: "Fantôme", ballerina: "Ballerine", racer: "Pilote", nurse: "Infirmier", doctor: "Docteure", zookeeper: "Soigneur", bunny: "Lapin", fox: "Renard", koala: "Koala", sloth: "Paresseux", owl: "Hibou", bear: "Ourson", elephant: "Éléphant", giraffe: "Girafe", yeti: "Yéti", phoenix: "Phénix", rainbow: "Nuage arc-en-ciel", star: "Étoile", genie: "Génie", santa: "Père Noël", reindeer: "Renne", firework: "Feu d'artifice", threekings: "Roi mage", goat: "Chevreau", liondancer: "Danseur lion", fanous: "Lanterne", eid: "Aïd", irishdancer: "Danseuse irlandaise", goldfish: "Poisson rouge", easterbell: "Cloche de Pâques", easterbunny: "Lapin de Pâques", dreidel: "Toupie", carnival: "Carnaval", holi: "Holi", frog: "Grenouille", koinobori: "Carpe volante", mooncake: "Gâteau de lune", bee: "Abeille", diwali: "Diwali", pumpkin: "Citrouille", muertos: "Día de Muertos", turkey: "Dindon", sinterklaas: "Saint Nicolas", piet: "Piet", earthmonkey: "Petit singe" },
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
    calmToggle: "Activar o desactivar el modo tranquilo", calmName: "Modo tranquilo", calmSub: "Colores y sonidos más suaves, animación más lenta, sin ánimos",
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
    first: "Primero:",
    sparkling: "Cada diente brilla",
    cheers: { early: ["¡Buen comienzo!", "Suave, suave", "¡Cepilla, cepilla!", "¡Vamos!"], mid: ["¡Qué brillo!", "¡Adiós, gérmenes!", "¡Sigue así!", "¡Qué reluciente!", "¡Tú puedes!"], late: ["¡Casi listo!", "¡El último trocito!", "¡Guau, brillante!"] },
    insideFront: "Por dentro delante",
    brushUpDown: "cepilla arriba y abajo",
    colourOf: (n) => "Color: " + n,
    buddyOf: (n) => "Amigo: " + n,
    change: "Cambiar", isNew: "NUEVO", special: "ESPECIAL", pickBuddy: "Elige tu amigo", iconHead: "Icono de la app", pickIcon: "Elige el icono de la app", iconSub: "En tu pantalla de inicio", iconOf: (n) => "Icono de la app: " + n, back: "Atrás", buddyCount: (n) => `${n} amigos para elegir`, all: "Todos", groups: { people: "Personas", animals: "Animales", magic: "Magia" },
    themes: { candy: "Caramelo", rosewater: "Agua de rosas", "peach-blossom": "Melocotón", rocket: "Cohete", dino: "Dino", ocean: "Océano", sunshine: "Sol", "mint-coral": "Menta", bright: "Brillante" },
    heroes: { fairy: "Hada", "girl-dentist": "Dentista (niña)", "boy-dentist": "Dentista (niño)", "girl-super": "Heroína", "boy-super": "Héroe", unicorn: "Unicornio", astronaut: "Astronauta", pirate: "Pirata", puppy: "Perrito", ninja: "Ninja", princess: "Princesa", robot: "Robot", panda: "Panda", dinosaur: "Dinosaurio", dolphin: "Delfín", wizard: "Mago", knight: "Caballero", dragon: "Dragón", kitten: "Gatito", lion: "Leoncito", mermaid: "Sirena", soccer: "Futbolista", skateboarder: "Skater", penguin: "Pingüino", planet: "Planeta", monkey: "Monito", capybara: "Capibara", firefighter: "Bombero", police: "Policía", cowboy: "Vaquero", builder: "Albañil", chef: "Cocinera", explorer: "Exploradora", axolotl: "Ajolote", ghost: "Fantasma", ballerina: "Bailarina", racer: "Piloto", nurse: "Enfermero", doctor: "Doctora", zookeeper: "Cuidador", bunny: "Conejito", fox: "Zorro", koala: "Koala", sloth: "Perezoso", owl: "Búho", bear: "Osito", elephant: "Elefante", giraffe: "Jirafa", yeti: "Yeti", phoenix: "Fénix", rainbow: "Nube arcoíris", star: "Estrella", genie: "Genio", santa: "Papá Noel", reindeer: "Reno", firework: "Fuego artificial", threekings: "Rey Mago", goat: "Cabrita", liondancer: "Danza del león", fanous: "Farolillo", eid: "Eid", irishdancer: "Bailarina irlandesa", goldfish: "Pececito", easterbell: "Campana de Pascua", easterbunny: "Conejo de Pascua", dreidel: "Peonza", carnival: "Carnaval", holi: "Holi", frog: "Rana", koinobori: "Carpa voladora", mooncake: "Pastel de luna", bee: "Abejita", diwali: "Diwali", pumpkin: "Calabaza", muertos: "Día de Muertos", turkey: "Pavo", sinterklaas: "San Nicolás", piet: "Piet", earthmonkey: "Monito de la suerte" },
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
    calmToggle: "Ruhemodus an/aus", calmName: "Ruhemodus", calmSub: "Sanftere Farben und Töne, langsamere Animation, kein Anfeuern",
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
    first: "Zuerst:",
    sparkling: "Jeder Zahn glänzt",
    cheers: { early: ["Toller Start!", "Schön sanft", "Putz, putz, putz!", "Los geht's!"], mid: ["Das glänzt schon!", "Tschüss, Keime!", "Weiter so!", "So blitzblank!", "Du schaffst das!"], late: ["Fast geschafft!", "Letztes Stück!", "Wow, strahlend!"] },
    insideFront: "Vorne innen",
    brushUpDown: "putz auf und ab",
    colourOf: (n) => "Farbe: " + n,
    buddyOf: (n) => "Freund: " + n,
    change: "Ändern", isNew: "NEU", special: "SPEZIAL", pickBuddy: "Wähl deinen Freund", iconHead: "App-Symbol", pickIcon: "Wähl das App-Symbol", iconSub: "Auf deinem Startbildschirm", iconOf: (n) => "App-Symbol: " + n, back: "Zurück", buddyCount: (n) => `${n} Freunde zur Auswahl`, all: "Alle", groups: { people: "Menschen", animals: "Tiere", magic: "Zauber" },
    themes: { candy: "Bonbon", rosewater: "Rosenwasser", "peach-blossom": "Pfirsich", rocket: "Rakete", dino: "Dino", ocean: "Ozean", sunshine: "Sonnenschein", "mint-coral": "Minze", bright: "Knallbunt" },
    heroes: { fairy: "Fee", "girl-dentist": "Zahnärztin", "boy-dentist": "Zahnarzt", "girl-super": "Heldin", "boy-super": "Held", unicorn: "Einhorn", astronaut: "Astronautin", pirate: "Pirat", puppy: "Hündchen", ninja: "Ninja", princess: "Prinzessin", robot: "Roboter", panda: "Panda", dinosaur: "Dinosaurier", dolphin: "Delfin", wizard: "Zauberer", knight: "Ritter", dragon: "Drache", kitten: "Kätzchen", lion: "Löwenbaby", mermaid: "Meerjungfrau", soccer: "Fußballer", skateboarder: "Skaterin", penguin: "Pinguin", planet: "Planet", monkey: "Äffchen", capybara: "Wasserschwein", firefighter: "Feuerwehrmann", police: "Polizistin", cowboy: "Cowboy", builder: "Bauarbeiter", chef: "Köchin", explorer: "Entdeckerin", axolotl: "Axolotl", ghost: "Gespenst", ballerina: "Ballerina", racer: "Rennfahrer", nurse: "Krankenpfleger", doctor: "Ärztin", zookeeper: "Tierpfleger", bunny: "Häschen", fox: "Fuchs", koala: "Koala", sloth: "Faultier", owl: "Eule", bear: "Bärchen", elephant: "Elefant", giraffe: "Giraffe", yeti: "Yeti", phoenix: "Phönix", rainbow: "Regenbogenwolke", star: "Sternchen", genie: "Wunschgeist", santa: "Weihnachtsmann", reindeer: "Rentier", firework: "Feuerwerk", threekings: "Sternsinger", goat: "Glückszicklein", liondancer: "Löwentänzer", fanous: "Laterne", eid: "Zuckerfest", irishdancer: "Irische Tänzerin", goldfish: "Goldfisch", easterbell: "Osterglocke", easterbunny: "Osterhase", dreidel: "Dreidel", carnival: "Karneval", holi: "Holi", frog: "Frosch", koinobori: "Karpfenfahne", mooncake: "Mondkuchen", bee: "Honigbiene", diwali: "Diwali", pumpkin: "Kürbis", muertos: "Día de Muertos", turkey: "Truthahn", sinterklaas: "Nikolaus", piet: "Piet", earthmonkey: "Glücksäffchen" },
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
  scene: document.getElementById("scene"),
  cheer: document.getElementById("cheerLine"),
  card: document.getElementById("zoneCard"),
  zcBadge: document.getElementById("zcBadge"),
  zcBig: document.getElementById("zcBig"),
  zcSmall: document.getElementById("zcSmall"),
  zcZone: document.getElementById("zcZone"),
  zcSurf: document.getElementById("zcSurf"),
  zcHint: document.getElementById("zcHint"),
  primary: document.getElementById("primary"),
  reset: document.getElementById("reset"),
  soundBtn: document.getElementById("soundBtn"),
  calmSwitch: document.getElementById("calmSwitch"),
  fairy: document.getElementById("fairyLayer"),
};

// ---- The mouth: two jaws seen from above, the ring and the buddy -----------
// One SVG, viewBox units. The jaws are superellipses (straighter sides than a
// circle, like a real U-shaped jaw); teeth are placed by arc length along them.
// The gap between the jaws grows with the height the layout leaves, so tall
// phones get a roomier mouth instead of empty bands (buildScene measures it).
const CX = 150, CY = 158;
const ARCH_E = 2 / 2.3;
function archCurve(dir, A, B, cy) {
  const PH = (86 * Math.PI) / 180, N = 600, pts = [];
  for (let i = 0; i <= N; i++) {
    const p = -PH + (2 * PH * i) / N, s = Math.sin(p), c = Math.cos(p);
    pts.push([CX + A * Math.sign(s) * Math.abs(s) ** ARCH_E, cy + dir * B * Math.abs(c) ** ARCH_E]);
  }
  const len = [0];
  for (let i = 1; i < pts.length; i++) len.push(len[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const mid = len[N / 2];
  const at = (s) => { // s = arc length from the midline, negative = screen left
    const target = mid + s;
    let i = 1; while (i < len.length - 1 && len[i] < target) i++;
    const f = (target - len[i - 1]) / (len[i] - len[i - 1]);
    return {
      x: pts[i - 1][0] + f * (pts[i][0] - pts[i - 1][0]),
      y: pts[i - 1][1] + f * (pts[i][1] - pts[i - 1][1]),
      ang: Math.atan2(pts[i][1] - pts[i - 1][1], pts[i][0] - pts[i - 1][0]) * 180 / Math.PI,
    };
  };
  return { at, half: mid, dir };
}
// A 5-8 year old's mouth, per side from the midline: central + lateral incisor,
// canine, two baby molars, the 6-year molar. [width along the arch, depth]
const TOOTH_ORDER = ["inc1", "inc2", "canine", "m1", "m2", "m6"];
const TOOTH_DIM = {
  U: { inc1: [17, 10], inc2: [13, 9], canine: [14, 14], m1: [16, 19], m2: [19, 22], m6: [22, 23] },
  L: { inc1: [11, 9], inc2: [12, 9], canine: [13, 13], m1: [17, 18], m2: [20, 20], m6: [22, 21] },
};
// Tooth shapes seen from above in a ±10 box; -y is the cheek side. Rounded
// outlines; molars are bumpy crowns with soft white cusp domes and no groove lines.
function crown(cusps) {
  // a squircle that bulges over each cusp and dips a little between them
  const angs = cusps.map(([x, y]) => Math.atan2(y, x)).sort((a, b) => a - b), pts = [];
  for (let i = 0; i < 72; i++) {
    const q = (2 * Math.PI * i) / 72;
    const dmin = Math.min(...angs.map((a) => Math.abs(((q - a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI)));
    const bump = 1 - (0.08 * (1 - Math.cos(Math.min(dmin, Math.PI / angs.length) * angs.length))) / 2;
    const c = Math.cos(q), sn = Math.sin(q), sq = (Math.abs(c) ** 3 + Math.abs(sn) ** 3) ** (-1 / 3);
    pts.push((10 * c * sq * bump).toFixed(2) + "," + (10 * sn * sq * bump).toFixed(2));
  }
  const domes = cusps.map(([x, y]) => `<ellipse cx="${(x * 9.2).toFixed(1)}" cy="${(y * 9.2).toFixed(1)}" rx="${cusps.length > 4 ? 2.8 : 3.4}" ry="3.2" class="cusp"/>`).join("");
  return { d: "M" + pts.join(" L") + "Z", x: domes };
}
const SHAPES = {
  // front tooth: broad on the lip side, narrowing to the tongue side, with a white biting edge
  inc1: { d: "M-10,-3 C-10,-9.5 -5,-10 0,-10 C5,-10 10,-9.5 10,-3 C9,3.5 3.8,10 0,10 C-3.8,10 -9,3.5 -10,-3Z",
    x: '<path d="M-7.8,-4.2 Q0,-6.2 7.8,-4.2" class="edge"/>' },
  // canine: a rounded diamond with one white point
  canine: { d: "M-10,-0.5 C-9,-7 -4,-10 0,-10 C4,-10 9,-7 10,-0.5 C8.5,6 4,10 0,10 C-4,10 -8.5,6 -10,-0.5Z",
    x: '<circle cx="0" cy="-2.2" r="2.2" class="tip"/>' },
  molar: crown([[-0.48, -0.46], [0.48, -0.46], [-0.48, 0.46], [0.48, 0.46]]),
  m6: crown([[-0.56, -0.48], [0, -0.56], [0.56, -0.46], [-0.46, 0.48], [0.48, 0.48]]),
};
SHAPES.inc2 = SHAPES.inc1; SHAPES.m1 = SHAPES.m2 = SHAPES.molar;
const toothMarkup = (sh) => `<path d="${sh.d}" class="body"/>${sh.x}`;
// Which teeth make each zone: [jaw, side (-1 left, 0 both, 1 right), tooth indexes].
// Front is canine to canine, back is the three molars.
const ZONE_TEETH = { UL: ["U", -1, [3, 4, 5]], UF: ["U", 0, [0, 1, 2]], UR: ["U", 1, [3, 4, 5]], LL: ["L", -1, [3, 4, 5]], LF: ["L", 0, [0, 1, 2]], LR: ["L", 1, [3, 4, 5]] };

function germMarkup(x, y, r) {
  const spikes = [0, 60, 120, 180, 240, 300].map((a) => { const t = (a * Math.PI) / 180; return `<circle cx="${(Math.cos(t) * r * 1.08).toFixed(1)}" cy="${(Math.sin(t) * r * 1.08).toFixed(1)}" r="${(r * 0.26).toFixed(1)}"/>`; }).join("");
  return `<g transform="translate(${x.toFixed(1)},${y.toFixed(1)})"><g class="germ" style="animation-delay:${(Math.random() * 1.2).toFixed(2)}s"><g fill="#5FA84A">${spikes}</g><circle r="${r}" fill="#86CB6A" stroke="#5FA84A" stroke-width="1"/><circle cx="${-r * 0.36}" cy="${-r * 0.12}" r="${r * 0.2}" fill="#21303a"/><circle cx="${r * 0.36}" cy="${-r * 0.12}" r="${r * 0.2}" fill="#21303a"/><path d="M${-r * 0.3},${r * 0.32} Q0,${r * 0.56} ${r * 0.3},${r * 0.32}" stroke="#21303a" stroke-width="1" fill="none" stroke-linecap="round"/></g></g>`;
}
const starMarkup = (x, y, r) => `<path d="M${x} ${y - r} Q${x + r * 0.18} ${y - r * 0.18} ${x + r} ${y} Q${x + r * 0.18} ${y + r * 0.18} ${x} ${y + r} Q${x - r * 0.18} ${y + r * 0.18} ${x - r} ${y} Q${x - r * 0.18} ${y - r * 0.18} ${x} ${y - r}Z" fill="#FFC93C"/>`;

// The buddy, 100 x 112. Plaque is a soft film hugging its edges plus two spots
// where plaque really collects (the dip between the cusps, the gap between the
// roots); never on the face. The film fades zone by zone, the spots go at zones
// 2 and 4, the tint whitens, and the germs on it leave at zones 1 and 4.
const BUDDY = "M50 15 C44 6 30 4 22 9 C10 16 7 32 9 46 C11 58 15 64 17 74 C20 92 22 108 31 107 C39 106 42 86 50 86 C58 86 61 106 69 107 C78 108 80 92 83 74 C85 64 89 58 91 46 C93 32 90 16 78 9 C70 4 56 6 50 15 Z";
const TINT = ["#F3E6C6", "#F5EBD1", "#F7F0DD", "#FAF5E8", "#FCF9F1", "#FEFCF8", "#FFFFFF"];
const BROWS = ["M30 35 Q37 34 43.5 29.5 M56.5 29.5 Q63 34 70 35", "M31 33 Q38 31 44 32 M56 32 Q62 31 69 33", "M31 32 Q38 28.5 44 30.5 M56 30.5 Q62 28.5 69 32"];
const SCENE_DEFS = `<defs><filter id="sh" x="-20%" y="-20%" width="140%" height="150%"><feDropShadow dx="0" dy="3" stdDeviation="3" flood-opacity=".14"/></filter>
  <filter id="film" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="3.2"/></filter>
  <radialGradient id="cusp" cx="40%" cy="35%" r="65%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <radialGradient id="palate" cx="50%" cy="20%" r="80%"><stop offset="0" stop-color="#F8C2D1"/><stop offset="1" stop-color="#FCDDE6"/></radialGradient>
  <radialGradient id="tongue" cx="50%" cy="70%" r="70%"><stop offset="0" stop-color="#FBB3C7"/><stop offset=".8" stop-color="#F59BB6"/><stop offset="1" stop-color="#EF8DAB"/></radialGradient>
  <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".6" stop-color="#fff" stop-opacity=".45"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
  <radialGradient id="enC" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#FFFDF7"/><stop offset=".6" stop-color="#F7EEDC"/><stop offset="1" stop-color="#E8D8B8"/></radialGradient>
  <radialGradient id="enW" cx="40%" cy="35%" r="75%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E4EEF2"/></radialGradient>
  <clipPath id="buddyClip"><path d="${BUDDY}"/></clipPath></defs>
  <style>.tooth .body{fill:url(#enC)} .tooth .cusp{fill:url(#cusp)} .tooth.done .body{fill:url(#enW)}</style>`;

// Zone parts and buddy parts that render() updates; rebuilt by buildScene().
let zoneEls = [];   // per SECTIONS index: { hl, teeth: [g], spots: [{x,y,rot,d}], r }
let sceneEls = {};
let sceneGap = -1;
function jawGap() {
  // viewBox height is 262 + 2 * gap for a width of 316: match the box's shape.
  const r = els.scene.getBoundingClientRect();
  if (!r.width || !r.height) return 0;
  return Math.max(0, Math.min(80, Math.round((316 * r.height / r.width - 262) / 2)));
}
function buildScene() {
  const g = jawGap();
  sceneGap = g;
  const ARCH = { U: archCurve(-1, 124, 96, 146 - g), L: archCurve(1, 112, 90, 170 + g) };
  const vbY = 24 - g, vbH = 262 + 2 * g;
  const placed = {};
  ["U", "L"].forEach((a) => {
    const raw = []; let s = 0;
    TOOTH_ORDER.forEach((t, i) => { const [w, d] = TOOTH_DIM[a][t]; s += (i ? 2 : 1) + w / 2; raw.push({ t, s, w, d }); s += w / 2; });
    const k = (ARCH[a].half * 0.93) / s;
    placed[a] = raw.map((r) => ({ t: r.t, s: r.s * k, w: r.w * k, d: r.d * k }));
  });
  const seg = (arch, s0, s1) => {
    const pts = [];
    for (let i = 0; i <= 28; i++) { const p = arch.at(s0 + ((s1 - s0) * i) / 28); pts.push(p.x.toFixed(1) + "," + p.y.toFixed(1)); }
    return "M" + pts.join(" L");
  };
  const local = (p, rot, ox, oy) => { const r = (rot * Math.PI) / 180; return [p.x + Math.cos(r) * ox - Math.sin(r) * oy, p.y + Math.sin(r) * ox + Math.cos(r) * oy]; };

  // roof of the mouth inside the top jaw, tongue inside the bottom one, so top,
  // bottom and "the tongue side" read at a glance
  const inner = (dir, A, B, cy, close) => {
    const PH = (80 * Math.PI) / 180, pts = [];
    for (let i = 0; i <= 36; i++) {
      const p = -PH + (2 * PH * i) / 36, sn = Math.sin(p), c = Math.cos(p);
      pts.push([CX + A * Math.sign(sn) * Math.abs(sn) ** ARCH_E, cy + dir * B * Math.abs(c) ** ARCH_E]);
    }
    const [x1] = pts[36], [x0, y0] = pts[0];
    return "M" + pts.map((q) => q[0].toFixed(1) + "," + q[1].toFixed(1)).join(" L") +
      ` Q${x1.toFixed(1)},${(cy + close).toFixed(1)} ${CX},${(cy + close * 1.15).toFixed(1)} Q${x0.toFixed(1)},${(cy + close).toFixed(1)} ${x0.toFixed(1)},${y0.toFixed(1)}Z`;
  };
  const uTop = 146 - g - 96 + 26, lBot = 170 + g + 90 - 29;
  let gums = `<path d="${inner(-1, 98, 70, 146 - g, 12)}" fill="url(#palate)"/>
    <g fill="none" stroke="#F2AFC2" stroke-width="2" stroke-linecap="round">${[0, 1, 2].map((i) => `<path d="M${CX - 6},${uTop + 8 + i * 9} q-8,-4 -${16 - i * 2},2 M${CX + 6},${uTop + 8 + i * 9} q8,-4 ${16 - i * 2},2"/>`).join("")}<path d="M${CX},${uTop + 4} V${uTop + 30}" stroke-width="1.4"/></g>
    <path d="${inner(1, 83, 61, 170 + g, -16)}" fill="url(#tongue)"/>
    <path d="M${CX},${lBot - 34} Q${CX - 1.5},${lBot - 18} ${CX},${lBot - 8}" fill="none" stroke="#E7809F" stroke-width="2" stroke-linecap="round"/>`;
  let hls = "", teeth = "", tags = "", stars = "";
  ["U", "L"].forEach((a) => { const end = ARCH[a].half * 0.93 - 6, d = seg(ARCH[a], -end, end); gums += `<path d="${d}" class="gum-rim"/><path d="${d}" class="gum"/>`; });
  const zoneInfo = SECTIONS.map((sec, q) => {
    const [a, side, idx] = ZONE_TEETH[sec.key], arch = ARCH[a];
    const list = [];
    (side === 0 ? [-1, 1] : [side]).forEach((sd) => idx.forEach((i) => list.push({ ...placed[a][i], s: placed[a][i].s * sd })));
    list.sort((p, r) => p.s - r.s);
    const lim = arch.half * 0.93 - 6, f = list[0], l = list[list.length - 1];
    const s0 = Math.max(-lim, f.s - f.w / 2 + 1), s1 = Math.min(lim, l.s + l.w / 2 - 1);
    hls += `<path d="${seg(arch, s0, s1)}" class="gum-hl" data-z="${q}"/>`;
    const spots = list.map((t) => {
      const p = arch.at(t.s), rot = arch.dir === -1 ? p.ang : p.ang + 180;
      teeth += `<g transform="translate(${p.x.toFixed(1)},${p.y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${(t.w / 20).toFixed(3)},${(t.d / 20).toFixed(3)})" class="tooth" data-z="${q}">${toothMarkup(SHAPES[t.t])}</g>`;
      return { p, rot, d: t.d };
    });
    const mid = arch.at((s0 + s1) / 2), mrot = arch.dir === -1 ? mid.ang : mid.ang + 180;
    if (q === 0) { const [bx, by] = local(mid, mrot, 0, -27); tags = `<g id="startTag" transform="translate(${bx.toFixed(1)},${by.toFixed(1)})"><circle r="10.5" class="tag"/><text y="4.6" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="14" fill="#fff">1</text></g>`; }
    const [sx, sy] = local(mid, mrot, 9, -24); stars += starMarkup(sx, sy, 5);
    return { spots, r: list.length > 3 ? 4.8 : 5.8, local };
  });

  const R = Math.min(84, 68 + g * 0.6), bs = (0.94 * R) / 70;
  const buddySparkles = [[97, 8, 9], [1, 30, 6], [99, 76, 6], [4, 98, 7]].map(([x, y, r]) => starMarkup(x, y, r)).join("");
  els.scene.setAttribute("viewBox", `-8 ${vbY} 316 ${vbH}`);
  els.scene.innerHTML = `${SCENE_DEFS}
    <ellipse cx="${CX}" cy="${CY}" rx="160" ry="${(vbH / 2).toFixed(0)}" fill="url(#glow)"/>${gums}${hls}
    <g class="teeth">${teeth}</g><g id="germLayer"></g><g id="toothStars" class="stars">${stars}</g>${tags}
    <circle cx="${CX}" cy="${CY}" r="${R}" class="ring-bg"/><circle cx="${CX}" cy="${CY}" r="${R - 4}" fill="#fff" opacity=".55"/>
    <circle cx="${CX}" cy="${CY}" r="${R}" class="ring-track"/>
    <circle id="ringFg" cx="${CX}" cy="${CY}" r="${R}" class="ring-fg" transform="rotate(-90 ${CX} ${CY})"/>
    <circle id="ringKnob" r="6.5" class="ring-knob"/>
    <g transform="translate(${(CX - 50 * bs).toFixed(1)},${(CY - 57 * bs).toFixed(1)}) scale(${bs.toFixed(3)})"><g class="buddy-float"><g id="buddyBody" class="buddy-body">
      <path id="buddyFill" d="${BUDDY}" stroke="rgba(107,58,86,.2)" stroke-width="1.6" filter="url(#sh)"/>
      <g id="buddyFilm" clip-path="url(#buddyClip)"><path d="${BUDDY}" fill="none" stroke="#D8B45A" stroke-width="16" opacity=".5" filter="url(#film)"/>
        <g fill="#D3AC50" opacity=".55" filter="url(#film)"><ellipse id="spotTop" cx="50" cy="13" rx="12" ry="6"/><ellipse id="spotRoot" cx="50" cy="96" rx="7" ry="10"/></g></g>
      <g clip-path="url(#buddyClip)"><path id="buddyShine" d="M24 16 C17 22 15 31 19 38 C26 32 30 25 30 20 C29 17 27 15 24 16Z" fill="#fff"/>
        <path id="buddyShine2" d="M80 20 Q86 30 84 44" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".9"/></g>
      <path id="buddyBrows" stroke="#2A2A2A" stroke-width="2.2" fill="none" stroke-linecap="round"/>
      <g class="eyes"><ellipse cx="38.5" cy="47" rx="6.3" ry="8.2" fill="#2A2A2A"/><ellipse cx="61.5" cy="47" rx="6.3" ry="8.2" fill="#2A2A2A"/>
      <circle cx="36.6" cy="43.8" r="2.3" fill="#fff"/><circle cx="59.6" cy="43.8" r="2.3" fill="#fff"/></g>
      <ellipse cx="27" cy="59" rx="6" ry="4" fill="#F6A6A6" opacity=".85"/><ellipse cx="73" cy="59" rx="6" ry="4" fill="#F6A6A6" opacity=".85"/>
      <g transform="translate(35,54) scale(.3)"><path id="mouth" stroke="#2A2A2A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>
      <g id="buddyGerm1">${germMarkup(14, 30, 5.5)}</g><g id="buddyGerm2">${germMarkup(87, 70, 5.5)}</g>
      <g id="buddySparkles" class="stars">${buddySparkles}</g>
    </g></g></g>`;

  const $ = (id) => els.scene.querySelector("#" + id);
  zoneEls = zoneInfo.map((z, q) => ({
    ...z,
    hl: els.scene.querySelector(`.gum-hl[data-z="${q}"]`),
    teeth: Array.from(els.scene.querySelectorAll(`.tooth[data-z="${q}"]`)),
  }));
  sceneEls = {
    germs: $("germLayer"), toothStars: $("toothStars"), startTag: $("startTag"),
    ringFg: $("ringFg"), knob: $("ringKnob"), R, circ: 2 * Math.PI * R,
    body: $("buddyBody"), fill: $("buddyFill"), film: $("buddyFilm"), spotTop: $("spotTop"), spotRoot: $("spotRoot"),
    shine: $("buddyShine"), shine2: $("buddyShine2"), brows: $("buddyBrows"), mouth: $("mouth"),
    germ1: $("buddyGerm1"), germ2: $("buddyGerm2"), sparkles: $("buddySparkles"),
  };
  els.buddyBody = sceneEls.body;
  // the germ layer is new and empty: let updateBrushing() put this surface's germs back
  activeGerms = []; germWindowTotal = 0; currentWindow = -1;
}
// The cheer under the title: a new line each zone (early / middle / last zone),
// random, never the same one twice in a brush.
let cheerSi = -1, cheersUsed = new Set(), cheerTimer2 = null;
function renderCheer() {
  const brushing = started && !done;
  if (!brushing) { cheerSi = -1; if (!started) cheersUsed.clear(); return; }
  if (si === cheerSi) return;
  cheerSi = si;
  const c = t().cheers, pool = si < 2 ? c.early : si < N_SECTIONS - 1 ? c.mid : c.late;
  const fresh = pool.filter((x) => !cheersUsed.has(x)), pick = (fresh.length ? fresh : pool)[Math.floor(Math.random() * (fresh.length || pool.length))];
  cheersUsed.add(pick);
  const el = els.cheer;
  el.classList.add("swap");
  clearTimeout(cheerTimer2);
  cheerTimer2 = setTimeout(() => { el.textContent = pick; el.classList.remove("swap"); }, el.textContent ? 300 : 0);
}
// Re-fit the mouth when the space for it changes (rotation, split screen).
if (window.ResizeObserver) {
  new ResizeObserver(() => { if (Math.abs(jawGap() - sceneGap) > 2) { buildScene(); render(); } }).observe(els.scene);
}

// ---- Settings: sound + calm mode ------------------------------------------
let soundOn = true;
let calm = false;
try { calm = localStorage.getItem("brushBuddy.calm") === "1"; } catch (e) {}
function applyCalm() {
  els.app.setAttribute("data-calm", calm ? "true" : "false");
  els.calmSwitch.checked = calm;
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
  const b = els.buddyBody;
  b.classList.remove("cheer");
  b.getBoundingClientRect(); // restart the animation
  b.classList.add("cheer");
  clearTimeout(cheerTimer);
  cheerTimer = setTimeout(() => els.buddyBody.classList.remove("cheer"), 600);
}

// ---- Germs (scrub-away, sequenced by surface) ------------------------------
// One germ per tooth of the zone, on the side to brush: the cheek edge, the
// middle (chewing top) or the tongue edge, in the tooth's own coordinates.
let activeGerms = [];
let germWindowTotal = 0;
let currentWindow = -1;
function spawnGermsForSurface(sectionIdx, surfKey) {
  clearGerms();
  const z = zoneEls[sectionIdx];
  const off = { out: -0.34, top: 0, in: 0.34 }[surfKey];
  z.spots.forEach((t) => {
    const [x, y] = z.local(t.p, t.rot, 0, off * t.d);
    sceneEls.germs.insertAdjacentHTML("beforeend", germMarkup(x, y, z.r));
    activeGerms.push(sceneEls.germs.lastElementChild);
  });
  germWindowTotal = activeGerms.length;
}
function popGerm() {
  const germ = activeGerms.pop();
  if (!germ) return;
  germ.firstElementChild.classList.add("pop");
  setTimeout(() => germ.remove(), 320);
}
function clearGerms() {
  activeGerms = [];
  germWindowTotal = 0;
  if (sceneEls.germs) sceneEls.germs.innerHTML = "";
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
  if (announce) { cheerBuddy(); sectionBeep(); }  // never vibrate: the phone stands by the sink and would walk off
}

// Drives the zone card's surface row + the surface-sequenced germs. Within a
// section the single countdown ring keeps running (no hard 18-way split); germs
// simply move outside → top → inside and vanish as the child scrubs.
function updateBrushing() {
  if (!started || done || timeLeft == null) { currentWindow = -1; return -1; }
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
  // scrub this surface's germs away across its sub-window
  const inWinRemain = winLen - (into - win * winLen);
  const target = Math.ceil(germWindowTotal * (inWinRemain / winLen));
  while (activeGerms.length > target) popGerm();
  return win;
}

// A tooth seen from the side, with the part to brush drawn in colour.
const SURF_TOOTH = `<path d="M5 6 Q5 2 9 2 Q12 3.5 15 2 Q19 2 19 6 Q19 11 17 13 L16 21 Q15 23 14 21 L12 15 L10 21 Q9 23 8 21 L7 13 Q5 11 5 6Z" fill="#fff" stroke="rgba(107,58,86,.35)" stroke-width="1.3"/>`;
const SURF_EDGE = { out: "M2.5 4 Q1.5 9 4.5 13.5", top: "M6 0.4 Q12 -0.8 18 0.4", in: "M21.5 4 Q22.5 9 19.5 13.5" };
function surfChip(s, state) {
  return `<span class="zc-chip ${state}"><svg viewBox="0 -2 24 26" aria-hidden="true">${SURF_TOOTH}<path d="${SURF_EDGE[s]}" class="zc-edge" fill="none" stroke-width="3" stroke-linecap="round"/></svg></span>`;
}
function renderCard(win) {
  const d = t();
  const phase = !started ? "ready" : done ? "done" : "brushing";
  els.card.className = "zcard " + phase;
  els.zcBadge.className = "zc-badge " + phase;
  els.zcSurf.innerHTML = "";
  if (phase === "ready") {
    els.zcBadge.style.setProperty("--p", "0%");
    els.zcBig.textContent = "2"; els.zcSmall.textContent = "min";
    els.zcZone.textContent = d.says[0];
    els.zcHint.textContent = d.first + " " + d.sections[SECTIONS[0].key];
    return;
  }
  if (phase === "done") {
    els.zcBadge.style.setProperty("--p", "100%");
    els.zcBig.textContent = "✓"; els.zcSmall.textContent = "";
    els.zcZone.textContent = d.says[4];
    els.zcHint.textContent = d.sparkling;
    return;
  }
  const sec = SECTIONS[si], surfaces = sectionSurfaces(sec), k = surfaces[Math.max(0, win)];
  els.zcBadge.style.setProperty("--p", (si / N_SECTIONS * 100).toFixed(1) + "%");
  els.zcBig.textContent = String(si + 1); els.zcSmall.textContent = "/" + N_SECTIONS;
  els.zcZone.textContent = d.sections[sec.key];
  els.zcSurf.innerHTML = surfaces.map((s, i) => surfChip(s, i < win ? "past" : i === win ? "on" : "")).join("") + "<strong></strong>";
  els.zcSurf.lastChild.textContent = d.surf[k].label;
  els.zcHint.textContent = sec.type === "front" ? d.brushUpDown : d.surf[k].hint;
}

function render() {
  const mood = moodIndex();
  els.app.dataset.phase = !started ? "ready" : done ? "done" : "brushing";

  for (let q = 0; q < N_SECTIONS; q++) {
    const active = started && !done && q === si;
    const completed = done || (started && q < si);
    zoneEls[q].hl.classList.toggle("on", active);
    zoneEls[q].hl.classList.toggle("next", !started && q === 0);
    zoneEls[q].teeth.forEach((tooth) => {
      tooth.classList.toggle("active", active);
      tooth.classList.toggle("done", completed);
    });
  }
  sceneEls.startTag.style.display = started ? "none" : "";
  sceneEls.toothStars.style.display = done ? "" : "none";

  // countdown ring around the buddy, with a knob at its end while brushing
  const frac = (started && !done && timeLeft != null) ? (timeLeft / curSecs()) : 1;
  sceneEls.ringFg.style.strokeDasharray = `${(sceneEls.circ * frac).toFixed(1)} ${sceneEls.circ.toFixed(1)}`;
  sceneEls.ringFg.classList.toggle("happy", done);
  const brushing = started && !done, th = 2 * Math.PI * frac;
  sceneEls.knob.style.display = brushing ? "" : "none";
  sceneEls.knob.setAttribute("cx", (CX + sceneEls.R * Math.sin(th)).toFixed(1));
  sceneEls.knob.setAttribute("cy", (CY - sceneEls.R * Math.cos(th)).toFixed(1));

  // buddy: whitens and loses its film, spots and germs zone by zone
  const cleaned = done ? N_SECTIONS : started ? si : 0;
  sceneEls.fill.setAttribute("fill", TINT[cleaned]);
  sceneEls.film.setAttribute("opacity", ((N_SECTIONS - cleaned) / N_SECTIONS).toFixed(2));
  sceneEls.spotTop.style.opacity = cleaned < 2 ? 1 : 0;
  sceneEls.spotRoot.style.opacity = cleaned < 4 ? 1 : 0;
  sceneEls.shine.setAttribute("opacity", done ? 1 : 0.75);
  sceneEls.shine2.style.display = done ? "" : "none";
  sceneEls.germ1.style.display = cleaned === 0 ? "" : "none";
  sceneEls.germ2.style.display = cleaned < 4 ? "" : "none";
  sceneEls.sparkles.style.display = done ? "" : "none";
  sceneEls.brows.setAttribute("d", BROWS[Math.min(2, mood)]);
  sceneEls.mouth.setAttribute("d", MOUTHS[mood]);
  sceneEls.mouth.classList.toggle("open", mood >= 4);
  els.buddyBody.classList.toggle("excited", done);

  renderCard(updateBrushing());
  renderCheer();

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
els.calmSwitch.addEventListener("change", () => {
  calm = els.calmSwitch.checked;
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
  { key: "firefighter",  label: "Firefighter",  group: "people" },
  { key: "police",       label: "Police Officer", group: "people" },
  { key: "cowboy",       label: "Cowboy",       group: "people" },
  { key: "builder",      label: "Builder",      group: "people" },
  { key: "chef",         label: "Chef",         group: "people" },
  { key: "explorer",     label: "Explorer",     group: "people" },
  { key: "ballerina",    label: "Ballerina",    group: "people" },
  { key: "racer",        label: "Racer",        group: "people" },
  { key: "nurse",        label: "Nurse",        group: "people" },
  { key: "doctor",        label: "Doctor",       group: "people" },
  { key: "zookeeper",     label: "Zookeeper",    group: "people" },
  { key: "puppy",        label: "Puppy",        group: "animals" },
  { key: "panda",        label: "Panda",        group: "animals" },
  { key: "dinosaur",     label: "Dinosaur",     group: "animals" },
  { key: "dolphin",      label: "Dolphin",      group: "animals" },
  { key: "kitten",       label: "Kitten",       group: "animals" },
  { key: "lion",         label: "Lion Cub",     group: "animals" },
  { key: "penguin",      label: "Penguin",      group: "animals" },
  { key: "monkey",       label: "Monkey",       group: "animals" },
  { key: "capybara",     label: "Capybara",     group: "animals" },
  { key: "axolotl",      label: "Axolotl",      group: "animals" },
  { key: "bunny",         label: "Bunny",        group: "animals" },
  { key: "fox",           label: "Fox",          group: "animals" },
  { key: "koala",         label: "Koala",        group: "animals" },
  { key: "sloth",         label: "Sloth",        group: "animals" },
  { key: "owl",           label: "Owl",          group: "animals" },
  { key: "bear",          label: "Bear Cub",     group: "animals" },
  { key: "elephant",      label: "Elephant",     group: "animals" },
  { key: "giraffe",       label: "Giraffe",      group: "animals" },
  { key: "fairy",        label: "Fairy",        group: "magic" },
  { key: "unicorn",      label: "Unicorn",      group: "magic" },
  { key: "robot",        label: "Robot",        group: "magic" },
  { key: "wizard",       label: "Wizard",       group: "magic" },
  { key: "dragon",       label: "Dragon",       group: "magic" },
  { key: "mermaid",      label: "Mermaid",      group: "magic" },
  { key: "planet",       label: "Planet",       group: "magic" },
  { key: "ghost",        label: "Ghost",        group: "magic" },
  { key: "yeti",          label: "Yeti",         group: "magic" },
  { key: "phoenix",       label: "Phoenix",      group: "magic" },
  { key: "rainbow",      label: "Rainbow Cloud", group: "magic" },
  { key: "star",         label: "Star",         group: "magic" },
  { key: "genie",        label: "Genie",        group: "magic" },
  // seasonal: shown only around their celebration (seasons.js)
  { key: "santa", label: "Santa", group: "people" },
  { key: "reindeer", label: "Reindeer", group: "animals" },
  { key: "firework", label: "Firework", group: "magic" },
  { key: "threekings", label: "Three Kings", group: "people" },
  { key: "goat", label: "Lucky Goat", group: "animals" },
  { key: "liondancer", label: "Lion Dancer", group: "people" },
  { key: "fanous", label: "Lantern", group: "magic" },
  { key: "eid", label: "Eid", group: "people" },
  { key: "irishdancer", label: "Irish Dancer", group: "people" },
  { key: "goldfish", label: "Goldfish", group: "animals" },
  { key: "easterbell", label: "Easter Bell", group: "magic" },
  { key: "easterbunny", label: "Easter Bunny", group: "animals" },
  { key: "dreidel", label: "Dreidel", group: "magic" },
  { key: "carnival", label: "Carnival", group: "people" },
  { key: "holi", label: "Holi", group: "people" },
  { key: "frog", label: "Frog", group: "animals" },
  { key: "koinobori", label: "Carp Streamer", group: "magic" },
  { key: "mooncake", label: "Mooncake", group: "magic" },
  { key: "bee", label: "Honey Bee", group: "animals" },
  { key: "diwali", label: "Diwali", group: "people" },
  { key: "pumpkin", label: "Pumpkin", group: "magic" },
  { key: "muertos", label: "Día de Muertos", group: "people" },
  { key: "turkey", label: "Turkey", group: "animals" },
  { key: "sinterklaas", label: "Sinterklaas", group: "people" },
  { key: "piet", label: "Piet", group: "people" },
  { key: "earthmonkey", label: "Lucky Monkey", group: "animals" },
];
// Buddies added in this release get a NEW badge in the picker, for 14 days from
// the first launch that ships them (a new list restarts the clock).
const NEW_HEROES = ["builder", "ballerina", "racer", "nurse", "doctor", "zookeeper", "bunny", "fox", "koala", "sloth", "owl", "bear", "elephant", "giraffe", "yeti", "phoenix", "rainbow", "star", "genie"];
const NEW_DAYS = 14;
const newHeroesShown = (() => {
  try {
    const id = NEW_HEROES.join(","), saved = JSON.parse(localStorage.getItem("brushBuddy.newHeroes") || "null");
    if (!saved || saved.id !== id) { localStorage.setItem("brushBuddy.newHeroes", JSON.stringify({ id, since: Date.now() })); return true; }
    return Date.now() - saved.since < NEW_DAYS * 864e5;
  } catch (e) { return true; }
})();
// A seasonal buddy is NEW the whole time it is in season: it appears then, and a
// release-based badge would have run out before its window opens.
const isSeasonalHero = (key) => !!(window.BrushSeasons && BrushSeasons.isSeasonal(key));
const isNewHero = (key) => !isSeasonalHero(key) && newHeroesShown && NEW_HEROES.indexOf(key) >= 0;
let heroFilter = "all";
// Seasonal buddies show only around their celebration (seasons.js), by the
// phone's own date; the child's buddy and the app icon always stay in the list.
const shownHeroes = () => (window.BrushSeasons ? BrushSeasons.shown(HEROES, new Date(), [currentHero(), currentIcon()]) : HEROES);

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
    `<span class="buddy-row-text"><b>${heroName(key)}</b><small>${d.buddyCount(shownHeroes().length)}</small></span>` +
    `<span class="buddy-row-go">${d.change}<svg width="9" height="14" viewBox="0 0 10 16" aria-hidden="true"><path d="M2 2l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></span>`;
}

// The iOS app can change its home-screen icon (a separate choice from the buddy;
// iOS shows its own "icon changed" alert, so it is only ever done on a tap).
const nativeIcon = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.icon;
// Only these have an iOS icon set: each costs ~1.1 MB of download.
const APP_ICONS = ["girl-dentist", "boy-dentist", "girl-super", "boy-super", "mermaid", "fairy", "pirate", "knight", "unicorn", "dinosaur", "puppy", "kitten", "panda"];
function currentIcon() { let k; try { k = localStorage.getItem("brushBuddy.icon"); } catch (e) {} return APP_ICONS.indexOf(k) >= 0 ? k : "girl-dentist"; }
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
  const heroes = icon ? HEROES.filter((h) => APP_ICONS.indexOf(h.key) >= 0) : shownHeroes();
  const chips = document.getElementById("pickerChips");
  chips.innerHTML = "";
  ["all"].concat(HERO_GROUPS).forEach((g) => {
    const n = g === "all" ? heroes.length : heroes.filter((h) => h.group === g).length;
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
    heroes.filter((h) => h.group === g).forEach((h) => {
      const name = heroName(h.key);
      const b = document.createElement("button");
      b.className = "hero-pick" + (h.key === current ? " sel" : "");
      b.dataset.hero = h.key;
      b.setAttribute("aria-label", icon ? d.iconOf(name) : d.buddyOf(name));
      b.setAttribute("aria-pressed", String(h.key === current));
      b.innerHTML = icon ? `<img class="app-icon" src="icons/app-${h.key}-180.png" alt="" /><span>${name}</span>`
        : `<img src="icons/hero-${h.key}-192.png" alt="" /><span>${name}</span>` +
        (isSeasonalHero(h.key) ? `<i class="badge-new badge-special">${d.special}</i>` : isNewHero(h.key) ? `<i class="badge-new">${d.isNew}</i>` : "");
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
  setText("calmName", d.calmName); setText("calmSub", d.calmSub);
  setText("settingsTitle", d.settings);
  setText("langHead", d.language);
  setText("colourHead", d.colour);
  setText("buddyHead", d.buddy);
  setText("iconHead", d.iconHead);
  const xClose = document.getElementById("settingsClose");
  if (xClose) xClose.setAttribute("aria-label", d.close);
  const card = document.getElementById("settingsCard");
  if (card) card.setAttribute("aria-label", d.settings);
  els.scene.setAttribute("aria-label", d.buddyImg);
  els.reset.setAttribute("aria-label", d.startOver); els.reset.title = d.startOver;
  applyCalm();
  render();     // zone card, primary button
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
