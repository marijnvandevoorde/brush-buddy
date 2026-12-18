"""Writes scripts/seasonal_buddies.md: a 2027 calendar of seasonal buddies with Gemini still prompts
in the house template (scripts/video_prompt.md, "Making a new buddy")."""
import sys

def gender_line(g):
    return {
        "boy": "GENDER: clearly a little boy (a boyish face). No makeup, no blush.",
        "girl": "GENDER: clearly a little girl. No makeup, no blush.",
        "man": "GENDER: clearly a cheerful grandfatherly man, drawn chibi like the other buddies (not a realistic adult). No makeup, no blush.",
        "neither": ("GENDER: it has NO gender; it must read as neither a boy nor a girl, like a plush toy. A simple, round, friendly face: "
                    "NO eyelashes drawn, no lipstick, no makeup, no blush, no bows, ribbons, hair clips, flowers, hearts or jewellery, no hairstyle."),
    }[g]

def prompt(what, g, look, pose, palette, extra_no="", bg="green"):
    return (
        "Generate an image. Use the four style reference images I uploaded earlier in this chat (the explorer girl, the firefighter boy, "
        "the fox and the star) ONLY as a style reference: match exactly "
        "their 3D Pixar chibi style, rendering, materials, lighting and softness. Do NOT copy their gender, faces, hair, outfits, poses or "
        f"colours. Create a new, completely original character: {what} mascot for a children's toothbrushing app (audience 6-9). "
        f"{gender_line(g)} Chibi proportions: big round head, big sparkly eyes, a big happy smile with shiny white teeth. {look} "
        f"{extra_no}Pose: {pose} Colour palette for the character: ONLY {palette}. Absolutely no pink, magenta, rose, purple or lavender "
        "anywhere on the character, and no blush. Ignore the colours of the reference images. No letters, numbers or writing anywhere. "
        "Full body visible, centered, with generous empty margin all around, especially above the head and to the sides (the character "
        "moves in an animation later). Portrait 9:16. "
        + ("Solid flat chroma-green #00FF00 background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is "
           "green, and no green reflections or green rim light on the character." if bg == "green" else
           "Solid flat chroma-magenta #FF00FF background, no gradient, no ground shadow, no scenery, no text. Nothing on the character is "
           "magenta or pink, and no magenta reflections or magenta rim light on the character. Green on the character is fine.")
        + " Keep the bottom-right corner empty."
    )

# (month, date line, occasion, who celebrates, key, title, gender, note, prompt args)
B = [
 ("February", "Sat 6 Feb", "Lunar New Year (Year of the Goat; Lantern Festival 20 Feb)", "Chinese, Vietnamese (Tết), Korean (Seollal) families and many others",
  "goat", "Fire Goat kid", "neither",
  "2027 is the Year of the Goat. A baby goat in New Year red and gold, not a realistic farm goat. Vietnamese Tết and Korean Seollal fall on the same day.",
  ("a cute little baby goat celebrating Lunar New Year", "neither",
   "Soft cream-white fluffy wool, two small rounded golden horns, little golden hooves. A bright red quilted festive jacket with gold frog-button fastenings and a small gold cloud pattern at the hem. NO zodiac symbols or characters on it.",
   "standing on its hind legs, holding up a small red envelope with a plain gold border in both front hooves toward the viewer, body three-quarter toward the viewer, looking at the camera.",
   "cream white, red, gold, orange and warm brown")),
 ("February", "Sat 6 Feb", "Lunar New Year", "as above",
  "liondancer", "Lion dance kid", "boy",
  "Second option for the same day, a person instead of an animal. Keep the lion head friendly and round, not fierce.",
  ("a cute little lion dance performer boy", "boy",
   "Short black hair. He wears loose red trousers and a gold sash, and holds a big round friendly lion-dance lion head with fluffy orange-and-gold fur trim, huge cartoon eyes and a wide happy mouth (NOT scary, no sharp teeth), pushed up on top of his own head like a giant hat so his own face is fully visible. ",
   "standing with one fist raised in a cheer and the other hand steadying the lion head on top of his head, body three-quarter toward the viewer, looking at the camera.",
   "red, gold, orange, white, black and sky blue")),
 ("February", "Sun 7 to Tue 9 Feb", "Carnival (Mardi Gras 9 Feb)", "Belgium (Aalst, Binche), the Netherlands, Germany, Brazil, Venice",
  "carnival", "Carnival kid", "girl",
  "Generic carnival, deliberately not the Gilles of Binche (UNESCO heritage, with strict rules on who may wear the costume).",
  ("a cute little carnival girl in a harlequin costume", "girl",
   "Curly brown hair in two puffs. A harlequin costume of big diamonds in yellow, sky blue, orange and red, a ruffled white collar, a small jester hat with three bells, and a simple sky-blue eye mask pushed up on her forehead so her eyes are fully visible. Little paper confetti dots in yellow, blue and orange float around her.",
   "jumping with joy, one arm flung up tossing a handful of confetti, body three-quarter toward the viewer, looking at the camera.",
   "yellow, sky blue, orange, red, white and brown")),
 ("February", "about Mon 8 Feb to Tue 9 / Wed 10 Mar", "Ramadan (dates follow the moon sighting; check a week before)", "Muslim families everywhere",
  "fanous", "Ramadan lantern", "neither",
  "A lantern (fanous), not a person: no figures praying and no Arabic writing, which image models garble and which can be sacred text. Ramadan is a good brushing moment to name in the store copy: after iftar and before suhoor. The crescent is a shape on the lantern, not a religious symbol worn by a person.",
  ("a cute little Ramadan lantern (fanous)", "neither",
   "The body is a round-bellied brass lantern with panels of warm amber and sky-blue glass, a little dome roof with a small brass crescent moon on top, and a soft warm candle glow inside its belly. Tiny brass arms and short legs. Its face is on the front glass panel.",
   "standing, waving hello with one hand and holding a tiny golden star up in the other, body three-quarter toward the viewer, looking at the camera.",
   "brass gold, amber, warm orange, sky blue, deep navy blue and white")),
 ("March", "about Tue 9 / Wed 10 Mar", "Eid al-Fitr, end of Ramadan", "Muslim families everywhere",
  "eid", "Eid kid", "boy",
  "Festive clothes and sweets, nothing devotional. Eid al-Adha (about 16 May) can reuse him or the lantern; a sheep is a poor fit because of the sacrifice.",
  ("a cute little boy dressed up for Eid", "boy",
   "Short dark hair. A long festive white tunic (kurta/thobe style) with gold embroidery at the collar and cuffs, a small round white embroidered cap, sandals. He carries a small gold-wrapped box of sweets with a sky-blue ribbon.",
   "standing, offering the box of sweets toward the viewer with both hands and a big grin, body three-quarter toward the viewer, looking at the camera.",
   "white, gold, sky blue, navy blue, warm brown and orange")),
 ("March", "Wed 17 Mar", "St Patrick's Day", "Ireland and the Irish everywhere",
  "irishdancer", "Irish dancer", "girl",
  "Green, so made on magenta (see the top). Not a leprechaun: that's a cliché many Irish people dislike.",
  ("a cute little Irish dancer girl", "girl",
   "Bouncy ginger curls with a small gold headband. An emerald-green Irish dance dress with gold Celtic-knot embroidery and a short flared skirt, white ankle socks and black lace-up dance shoes, a small green shamrock brooch on the dress.",
   "mid-dance: up on her toes with one leg kicked forward, arms straight down by her sides as Irish dancers hold them, body three-quarter toward the viewer, looking at the camera.",
   "emerald green, gold, white, black and ginger orange", "", "magenta")),
 ("March", "Sat 20 / Sun 21 Mar", "Nowruz, Persian New Year (spring equinox)", "Iranian, Afghan, Kurdish, Central Asian, Azerbaijani families",
  "goldfish", "Nowruz goldfish", "neither",
  "The goldfish of the haft-sin table. No sprouts (sabzeh): they're green.",
  ("a cute little goldfish celebrating Nowruz", "neither",
   "A round, shiny orange-gold goldfish with big flowing fins and a fan tail, tiny fins used like little hands. It floats inside a perfectly round clear glass bubble of water, like a fishbowl it carries around, with a few small air bubbles.",
   "floating upright in its bubble, waving with one fin and doing a happy tail flick, body three-quarter toward the viewer, looking at the camera.",
   "orange, gold, white, sky blue and clear glass")),
 ("March", "Mon 22 / Tue 23 Mar (sources differ by a day)", "Holi, festival of colours", "Hindu families, India, Nepal and the diaspora",
  "holi", "Holi kid", "girl",
  "Redo (Dec 2026): the first one was on magenta, and its see-through powder cloud mixed with the background into a pink haze no key removes. Now on green, with no green powder, and the thrown powder in yellow and orange only (the keyer cleans green out of warm colours, not out of blue).",
  ("a cute little girl celebrating Holi", "girl",
   "Black hair in a long plait. A plain white kurta and trousers playfully splashed with patches of bright yellow, orange, red and sky-blue colour powder. Her hand is dusted yellow.",
   "laughing, tossing a small handful of yellow and orange powder up into the air with one hand, the powder as a few small, dense, opaque puffs and specks (no big see-through cloud), holding a small brass water squirter in the other, body three-quarter toward the viewer, looking at the camera.",
   "white, yellow, orange, red, sky blue, brass gold and black", "NO green powder anywhere. ")),
 ("March", "Sun 28 Mar", "Easter (Orthodox Easter Sun 2 May)", "Christian families; in Belgium and France the bells bring the eggs",
  "easterbell", "Easter bell", "neither",
  "Belgian: the church bells fly to Rome and drop the eggs in the garden on the way back. The Easter bunny is the other choice for Easter.",
  ("a cute little flying Easter bell", "neither",
   "The body is a shiny round golden church bell with a small clapper peeking out underneath like little feet, a pair of fluffy white wings on its back and a sky-blue ribbon bow tied at its top. It carries a small woven basket of chocolate eggs wrapped in shiny gold, sky-blue and orange foil.",
   "flying, wings spread, holding the basket out toward the viewer as if about to drop an egg, body three-quarter toward the viewer, looking at the camera.",
   "gold, white, sky blue, orange and chocolate brown")),
 ("March", "Sun 28 Mar", "Easter", "Germany, the Netherlands, the UK, the US, Australia and many more; the bell is the Belgian and French one",
  "easterbunny", "Easter bunny", "neither",
  "Where the eggs come from in most countries. It must not look like the bunny already in the app (`bunny`: white, sky-blue bandana): caramel fur, a basket of painted eggs on its back, a paintbrush.",
  ("a cute little Easter bunny", "neither",
   "Soft warm caramel-brown fur with a cream tummy, muzzle and fluffy cotton tail, long upright ears that are cream inside (NOT pink), a small brown nose. A little sunny-yellow waistcoat with two round buttons. On its back it wears a small woven basket like a backpack, full of painted eggs in yellow, orange, sky blue and red with simple dots and zigzag stripes. It holds one sky-blue painted egg in one paw and a small paintbrush in the other.",
   "standing, holding the painted egg up toward the viewer and the paintbrush in the other paw, body three-quarter toward the viewer, looking at the camera.",
   "caramel brown, cream, sunny yellow, orange, sky blue and red")),
 ("May", "Wed 5 May", "Kodomo no Hi, Children's Day", "Japan",
  "koinobori", "Carp streamer", "neither",
  "Japan's day for children: carp streamers fly for every child in the house.",
  ("a cute little carp streamer (koinobori) fish", "neither",
   "A soft fabric carp shaped like a windsock, with big round eyes, a round open mouth that is also its smile, a clear bright red head and back (a true fire-engine red, NOT coral, salmon or pink), scale patterns in red, royal blue and gold, a cream-white belly, and a flowing tail with gold and royal-blue fins. Tiny gold fabric fins used like little hands. No coral, salmon, peach or pink anywhere, also not on the fins or the face.",
   "swimming upright in the air as if in the wind, tail swishing, waving one fin, body three-quarter toward the viewer, looking at the camera.",
   "true red, royal blue, sky blue, gold, black and cream white")),
 ("September", "Wed 15 Sep", "Mid-Autumn Festival", "Chinese, Vietnamese (Tết Trung Thu, a children's festival), Korean (Chuseok, 14-16 Sep) families",
  "mooncake", "Mooncake", "neither",
  "Not the moon rabbit: a bunny is already in the app.",
  ("a cute little mooncake", "neither",
   "The body is a round golden-brown baked mooncake with a pretty embossed flower-and-swirl pattern on its face-side rim (NO characters or writing), a soft yellow egg-yolk centre showing where a small bite is missing at the top. Tiny arms and legs. It carries a small round red paper lantern on a stick.",
   "standing, holding the lantern up high, body three-quarter toward the viewer, looking at the camera.",
   "golden brown, yellow, red, orange and cream")),
 ("October", "Fri 29 Oct", "Diwali, festival of lights", "Hindu, Sikh and Jain families",
  "diwali", "Diwali kid", "girl",
  "Lights and sweets, no deities. Lehengas are often pink: say no.",
  ("a cute little girl celebrating Diwali", "girl",
   "Black hair in a neat bun with a small gold hair ornament (allowed: it's part of the outfit). A festive orange-and-gold lehenga (long skirt and short top) with a sky-blue sash and gold embroidery. She carries a small clay oil lamp (diya) in her cupped hands with a warm glowing flame.",
   "standing, holding the glowing diya forward toward the viewer with both hands, body three-quarter toward the viewer, looking at the camera.",
   "orange, gold, saffron, sky blue, terracotta and black")),
 ("October", "Sun 31 Oct", "Halloween", "Belgium, the Netherlands, the US, UK, Ireland (its birthplace)",
  "pumpkin", "Pumpkin", "neither",
  "Friendly, not spooky. A ghost is already in the app. Made on magenta for the green stem.",
  ("a cute little friendly jack-o'-lantern pumpkin", "neither",
   "A round, shiny orange pumpkin body with a curly green stem and one small green leaf on top, a carved friendly smiling face with a warm candle glow inside, tiny arms and legs. It holds a small round candy bucket.",
   "standing, holding the candy bucket up toward the viewer as if saying trick or treat, body three-quarter toward the viewer, looking at the camera.",
   "orange, warm yellow, green, brown and black", "", "magenta")),
 ("November", "Thu 11 Nov", "Sint-Maarten, St Martin's lantern walk", "Flanders (west), the Netherlands, Germany",
  "lantern", "St Martin's lantern kid", "girl",
  "Children walk the streets with paper lanterns and sing for sweets.",
  ("a cute little girl on a St Martin's lantern walk", "girl",
   "Wavy blond hair under a knitted sky-blue beanie, a cosy orange coat with big buttons, a sky-blue scarf, brown boots. She holds a round glowing paper lantern shaped like a smiling orange sun on a short wooden stick.",
   "walking along cheerfully, holding the lantern up, mouth open as if singing, body three-quarter toward the viewer, looking at the camera.",
   "orange, warm yellow, sky blue, brown and white")),
 ("November", "Thu 25 Nov", "Thanksgiving", "United States",
  "turkey", "Turkey", "neither",
  "Brush Buddy sells in the US; a Thanksgiving buddy lands there.",
  ("a cute little turkey", "neither",
   "A round, fluffy brown turkey with a big fan of tail feathers in orange, gold, red and brown, a small orange beak and a little red wattle, orange feet. It wears a tiny brown pilgrim-style hat with a gold buckle.",
   "standing, tail fanned out wide, one wing raised in a wave, body three-quarter toward the viewer, looking at the camera.",
   "brown, orange, gold, red and cream")),
 ("December", "Sun 5 / Mon 6 Dec", "Sinterklaas", "Belgium and the Netherlands",
  "sinterklaas", "Sinterklaas", "man",
  "Sinterklaas alone: no Piet. A chibi saint, kindly, not a realistic bishop.",
  ("a cute, kindly Sinterklaas (Saint Nicholas)", "man",
   "A long fluffy white beard, warm smiling face, a tall red mitre with gold edging and one plain round gold jewel on the front (NO cross, no religious symbols anywhere), a long red cape with gold trim over a white robe, white gloves, a gold ring, and a tall golden staff with a curl at the top (plain, no cross). He carries a small sack of gingerbread and a chocolate letter-shaped treat with no actual letter on it.",
   "standing, holding the staff in one hand and offering a piece of gingerbread toward the viewer with the other, body three-quarter toward the viewer, looking at the camera.",
   "red, gold, white, cream and warm brown")),
 ("December", "Fri 24 Dec (sundown) to Sat 1 Jan", "Hanukkah", "Jewish families",
  "dreidel", "Dreidel", "neither",
  "The spinning top of the holiday. NO Hebrew letters on its sides: models garble them. Plain shapes instead.",
  ("a cute little dreidel (spinning top)", "neither",
   "The body is a shiny blue-and-silver four-sided spinning top with a little handle on top like a tuft of hair and a pointed tip it balances on. Its sides have simple silver star-and-swirl shapes (NO letters). Tiny arms. A few small gold coins float around it.",
   "balancing on its tip mid-spin, arms out wide with joy, body three-quarter toward the viewer, looking at the camera.",
   "royal blue, sky blue, silver, white and gold")),
 ("December", "Sat 25 Dec", "Christmas", "Christian families and almost everyone in Europe and the US",
  "santa", "Santa", "man",
  "A generic Santa. No green on him: no holly.",
  ("a cute, jolly Santa Claus", "man",
   "A round belly, a long fluffy white beard, a red suit and hat with white fur trim and a white pompom, a wide black belt with a gold buckle, black boots, white gloves. He carries a big brown sack of wrapped presents in red, gold and sky-blue paper over one shoulder.",
   "standing, waving hello with his free hand and a big laugh, body three-quarter toward the viewer, looking at the camera.",
   "red, white, black, gold, sky blue and brown")),
 ("December", "Sat 25 Dec", "Christmas", "as above",
  "reindeer", "Reindeer", "neither",
  "Not Rudolph: he is a 1939 character (Robert L. May), not just a song, and his name and look are licensed out by Character Arts. A generic reindeer with a plain dark nose, called Reindeer.",
  ("a cute little reindeer", "neither",
   "Soft warm-brown fur with a cream belly and muzzle, a plain dark-brown nose (NOT red, NOT glowing), small rounded antlers, a red knitted scarf, and a red collar with one small gold jingle bell.",
   "prancing on its hind legs, front hooves raised happily, body three-quarter toward the viewer, looking at the camera.",
   "warm brown, cream, dark brown, red and gold")),
 ("December", "Fri 31 Dec", "New Year's Eve", "everyone",
  "firework", "Firework", "neither",
  "A rocket that's already popped into a happy burst; no fuse, no fire, nothing a child could copy.",
  ("a cute little firework", "neither",
   "The body is a round, shiny sky-blue rocket shape with gold stripes, and around its head a big burst of sparkles in gold, orange, sky blue and white like a starry crown. Tiny arms and legs.",
   "jumping up with both arms in the air as the sparkle burst crowns its head, body three-quarter toward the viewer, looking at the camera.",
   "sky blue, gold, orange, white and navy blue")),
]

B2 = [
 ("January 2028", "Wed 26 Jan 2028 (ship by 29 Dec 2027)", "Lunar New Year 2028 (Year of the Monkey; Lantern Festival 9 Feb)", "Chinese, Vietnamese (Tết), Korean (Seollal) families and many others",
  "earthmonkey", "Earth Monkey kid", "neither",
  "The goat's successor: 2028 is the Year of the (Earth) Monkey. It shows only around Lunar New Year 2028, like the goat in 2027. It must not look like the gymnast monkey already in the app (`monkey`): festive red and gold, a peach, no leotard.",
  ("a cute little baby monkey celebrating Lunar New Year", "neither",
   "Soft warm golden-brown fur with a light cream face, ears and tummy, a long curly tail. A bright red quilted festive jacket with gold frog-button fastenings and a small gold cloud pattern at the hem, and a little round red-and-gold cap. It holds a big round peach (orange-gold with a green leaf). NO zodiac symbols or characters on it.",
   "sitting up with its tail curled into a spiral, offering the peach toward the viewer with both hands, body three-quarter toward the viewer, looking at the camera.",
   "golden brown, cream, red, gold, orange and a little leaf green")),
 ("January", "Wed 6 Jan 2027 (ship by 23 Dec) or 2028", "Three Kings: Driekoningen, Reyes, Epiphany", "Belgium, the Netherlands, Spain, Latin America",
  "threekings", "Three Kings kid", "boy",
  "In Flanders children go door to door singing in paper crowns with a star on a stick; in Spain the Kings bring the presents. One kid, not the three kings: no king of a particular skin colour to get wrong.",
  ("a cute little boy dressed up as one of the Three Kings for Driekoningen", "boy",
   "Short brown hair under a big golden paper crown with points and coloured paper jewels, a royal-blue cape with gold trim over a red tunic, brown boots. He holds a big golden paper star on a stick, with a few gold streamers.",
   "standing, holding the star up high on its stick, mouth open as if singing, body three-quarter toward the viewer, looking at the camera.",
   "gold, royal blue, red, white and brown")),
 ("April", "Wed 21 Apr (sundown) to Thu 29 Apr", "Passover (Pesach)", "Jewish families. Not New Year: that's Rosh Hashanah, below",
  "frog", "Passover frog", "neither",
  "The frogs from the Passover story are the children's favourite (\"frogs here, frogs there\"). A frog is green, so it's made on magenta.",
  ("a cute little frog for Passover", "neither",
   "A round, shiny bright-green frog with a pale yellow belly, big round eyes on top of its head, long springy legs. It holds a square piece of matzah (a flat, pale-golden cracker with neat rows of little dots and browned stripes).",
   "mid-hop, legs springing, holding the matzah up in both hands like a prize, body three-quarter toward the viewer, looking at the camera.",
   "bright green, pale yellow, golden beige, brown and white", "", "magenta")),
 ("October", "Fri 1 Oct (sundown) to Sun 3 Oct", "Rosh Hashanah, Jewish New Year", "Jewish families",
  "bee", "Honey bee", "neither",
  "Apples dipped in honey for a sweet year. Hebcal gives 1-3 October 2027.",
  ("a cute little honey bee for Rosh Hashanah", "neither",
   "A round fuzzy bee with soft yellow and dark-brown stripes, small shiny see-through wings, two little antennae with round tips. It carries a round red apple (NO leaf) with one slice cut out and a little drip of golden honey from a small wooden honey dipper.",
   "hovering, holding the apple up toward the viewer with the honey dipper in its other hand, body three-quarter toward the viewer, looking at the camera.",
   "honey yellow, dark brown, red, gold and white")),
 ("November", "Mon 1 to Tue 2 Nov", "Día de los Muertos", "Mexico and Mexican families everywhere",
  "muertos", "Día de los Muertos kid", "girl",
  "A day of remembering family with flowers, music and sweets, not Halloween. Cute and warm: marigolds and a soft face paint, no skulls or skeletons.",
  ("a cute little girl celebrating Día de los Muertos", "girl",
   "Long black hair in two braids, a crown of bright orange marigold flowers. Soft, cute face paint (not scary): white around her eyes with little orange flowers and sky-blue swirls on her cheeks and forehead, her smile and teeth unpainted. A white embroidered blouse with orange and blue flowers and a wide flowing skirt in orange, yellow and sky blue. She holds a small bouquet of marigolds.",
   "twirling so her skirt swirls out, holding the marigolds up, body three-quarter toward the viewer, looking at the camera.",
   "marigold orange, yellow, white, sky blue, black and gold")),
 ("December", "Sun 5 / Mon 6 Dec", "Sinterklaas", "Belgium and the Netherlands",
  "piet", "Piet", "girl",
  "A sooty Piet (roetveegpiet): her own natural face with a few smudges from the chimney. Nothing of the old caricature.",
  ("a cute little Piet, the helper of Sinterklaas, after climbing down a chimney", "girl",
   "Light-brown hair in a ponytail. Her own natural light skin with just two or three small grey soot smudges, one on a cheek and one on the tip of her nose, like she just came down a chimney. NO black or dark face paint, NO red painted lips, NO earrings, NO curly black wig. A colourful velvet page costume: puffed sleeves and short puffed breeches in royal blue and gold, a white ruffled collar, a matching beret with a big orange feather, tights and little black shoes. She carries a small jute sack of round gingerbread cookies.",
   "standing, tossing a few cookies from the sack toward the viewer with a big grin, body three-quarter toward the viewer, looking at the camera.",
   "royal blue, gold, orange, white, black and warm brown")),
]

def video(subject, g, action, keep_in, bg="green"):
    he, his = {"boy": ("He", "his"), "man": ("He", "his"), "girl": ("She", "her"), "neither": ("It", "its")}[g]
    stays = {"boy": "He stays clearly the same little boy the whole time.",
             "girl": "She stays clearly the same little girl the whole time.",
             "man": "He stays clearly the same kindly grandfatherly man, chibi like the other buddies, the whole time.",
             "neither": "It stays genderless the whole time: do not add eyelashes, makeup, blush, bows or anything that makes it look like a boy or a girl."}[g]
    c, hexa = ("green", "#00FF00") if bg == "green" else ("magenta", "#FF00FF")
    return (f"Animate this exact cute 3D Pixar-style {subject}; keep {his} design, colors and style identical, and do not add any pink{', magenta or purple: nothing on the character turns magenta' if bg == 'magenta' else ''}. {stays} "
            f"Fixed camera, no camera movement, no zoom. {action} Settles back into exactly the starting pose. Bouncy, smooth, playful character "
            f"animation for a children's app. The whole body including {keep_in} stays fully inside the frame at all times, never cropped. "
            f"Background stays solid flat chroma-{c} {hexa} the entire time: no scenery, no ground, no shadows on the background, no text. "
            f"Keep the bottom-right corner of the frame empty at all times. Matte, even studio lighting on the character: no {c} reflections, "
            f"no {c} rim light, no motion blur, crisp edges. No sound needed.")

# Flow refuses some words (it blocked "genie" and "lamp"): the subjects describe what is seen, not the celebration.
# key -> (subject, action, what must stay in frame)
VIDEO = {
 "earthmonkey": ("baby monkey in a red festive jacket", "It hops from foot to foot, tosses the peach up and catches it with its curly tail, swings it back into its hands, holds it out toward the camera and gives a big toothy grin.", "its tail and the peach at the top of the toss"),
 "goat": ("baby goat in a red festive jacket", "It hops up and down twice on its hind legs, holds the red envelope out toward the camera with both hooves, does a happy little head-shake so its ears flop, and gives a big toothy grin.", "its horns at the top of each hop"),
 "liondancer": ("little boy with a lion-dance lion head", "He pulls the lion head down over himself; the lion head blinks its big eyes twice, shakes its fluffy fur and opens its mouth wide in a happy roar; he lifts it back up onto his head and gives a big toothy grin.", "the whole lion head"),
 "carnival": ("little carnival girl in a harlequin costume", "She jumps and tosses a handful of confetti up high; the confetti rains down around her and fades away before it reaches the bottom of the frame; she shakes her head so the bells on her jester hat jingle, and gives a big toothy grin.", "her hat and the confetti at its highest point"),
 "fanous": ("little brass lantern character with a warm glow inside", "It waves hello, its warm glow pulses brighter twice like a happy heartbeat, it holds the tiny golden star up so it twinkles, and it gives a big toothy grin.", "the crescent moon on its roof and the raised star"),
 "eid": ("little boy in a festive white tunic", "He opens the small gold box, takes out one sweet and pops it in his mouth, his cheeks puff up happily, then he holds the box out toward the camera to share and gives a big toothy grin.", "the box held out"),
 "irishdancer": ("little Irish dancer girl", "With her arms held still by her sides, she does a quick, bouncy step dance: two kicks, a little hop and a toe tap, her curls bouncing; then she lands neatly and gives a big toothy grin.", "her feet at the top of each kick and hop"),
 "goldfish": ("little goldfish in a round water bubble", "It swims a happy loop-the-loop inside its bubble, blows three little bubbles that float up and pop, waves a fin and gives a big toothy grin.", "the whole round bubble"),
 "holi": ("little girl splashed with coloured powder", "She tosses the handful of yellow and orange powder up into the air; it pops into a few small, dense, opaque puffs and specks that fall and vanish quickly, with no see-through haze lingering in the air; she giggles, gives a little squirt of clear water from the squirter, and gives a big toothy grin.", "the powder cloud at its highest point"),
 "easterbunny": ("caramel Easter bunny with a basket of painted eggs on its back", "It adds a last dot of paint to the egg with its paintbrush, holds the egg up to admire it, does two bouncy hops so the eggs in its basket bob, and gives a big toothy grin with its two big front teeth.", "its ears at the top of each hop and the basket on its back"),
 "easterbell": ("little flying golden bell with white wings", "It flaps its wings and flies a small figure-eight, swings from side to side like a ringing bell with a happy ding-dong wobble, drops one egg that it catches again in the basket, and gives a big toothy grin.", "its wings and the basket the whole time"),
 "koinobori": ("little fabric carp streamer fish", "It ripples and swishes in an invisible breeze from head to tail like a windsock, does one happy twirl in the air, waves a fin and gives a big toothy grin.", "its whole flowing tail"),
 "mooncake": ("little mooncake character holding a lantern", "It swings the lantern gently on its stick so it glows, looks up at it with wonder, does a little happy hop and gives a big toothy grin. The lantern stays on the same side and never moves further out.", "the lantern on its stick"),
 "diwali": ("little girl in an orange-and-gold festive outfit holding a small clay oil light", "She holds the little light forward; its flame flickers and grows brighter, a few tiny golden sparkles rise from it and fade away; she does a little twirl that swirls her skirt and gives a big toothy grin.", "the sparkles at their highest point"),
 "pumpkin": ("little friendly jack-o'-lantern pumpkin", "It holds the candy bucket up, shakes it so the sweets rattle, its carved smile glows brighter, it does a little hop and gives a big toothy grin.", "its stem and leaf at the top of the hop"),
 "lantern": ("little girl with a glowing sun-shaped paper lantern", "She walks on the spot, swinging the lantern gently in time as if singing, the lantern glowing warmly; she lifts it high, gives it a little twirl and gives a big toothy grin.", "the lantern at its highest point"),
 "turkey": ("little turkey with a big fan of tail feathers", "Its tail fan is already fully spread and stays exactly that size: it gives it a proud little shake, bobs its head, waves a wing and gives a big toothy grin. It stays on the spot, no steps to the sides.", "the whole tail fan, which never gets wider"),
 "sinterklaas": ("kindly old man in a red mitre and cape with a white beard", "He taps his tall staff on the floor once, strokes his long white beard with a twinkle in his eye, holds the gingerbread out toward the camera and gives a big warm toothy smile.", "the top of his mitre and staff"),
 "dreidel": ("little spinning-top character", "It spins round on its tip twice, wobbles playfully, catches its balance with its arms out wide, and gives a big toothy grin.", "its handle and tip the whole time"),
 "santa": ("jolly round man in a red suit with a white beard", "He waves, laughs a big belly laugh so his belly jiggles, swings the sack off his shoulder, pulls out one small wrapped present and holds it toward the camera, and gives a big toothy grin.", "his hat's pompom and the sack"),
 "reindeer": ("little reindeer with a red scarf", "It prances on the spot, kicking its front hooves happily, shakes its head so the little bell jingles and its scarf flaps, and gives a big toothy grin.", "its antlers and raised hooves"),
 "firework": ("little firework rocket character", "It crouches, jumps up and the sparkle burst around its head blooms bigger and twinkles, a few sparkles drift away and fade; it lands softly and gives a big toothy grin.", "the sparkle burst at its biggest"),
 "threekings": ("little boy in a golden paper crown holding a paper star on a stick", "He turns the star round on its stick so it twinkles, sings a few happy notes with his mouth open, adjusts his crown that slips a little, and gives a big toothy grin.", "the star at the top of its stick"),
 "frog": ("little green frog holding a flat cracker", "It does two springy hops on the spot, holding the cracker up like a prize, takes a crunchy bite out of one corner, and gives a big toothy grin.", "its legs at the top of each hop"),
 "bee": ("little honey bee holding an apple and a honey dipper", "It buzzes in a small happy circle, its wings a soft shimmer, dips the honey dipper and drizzles a golden drop of honey onto the apple slice, and gives a big toothy grin.", "its wings and antennae the whole time"),
 "muertos": ("little girl with a marigold flower crown and cute face paint", "She sways happily from side to side so her skirt swings gently (it never flares out wider than at the start), lifts the marigolds up to smell them, and gives a big toothy grin.", "her skirt and the raised flowers"),
 "piet": ("little girl in a blue-and-gold page costume with a feathered beret and a few soot smudges", "She dips into the sack and tosses one round gingerbread cookie straight up above her head, catches it and pops it in her mouth, her feather bobbing, and gives a big toothy grin.", "the feather on her beret and the cookie at the top of its toss"),
}

out = ["""# Seasonal buddies: a 2027 calendar

One buddy (sometimes two to choose from) per celebration, in date order, with
the Gemini still prompt for each. Same pipeline as every buddy: still in
Gemini, video in Flow (the still as first
AND last frame), then "Making a new buddy" in `video_prompt.md`. A video
prompt shows under a buddy once its still is done (`STILL_ONLY` in
`gen_seasonal_buddies.py`); a buddy with both still and video goes to `DONE`
and leaves this list.

**Style references:** start each Gemini chat by uploading the four on the
Desktop, `ref-explorer-girl.jpg`, `ref-firefighter-boy.jpg`, `ref-fox.jpg`
and `ref-star.jpg` (copies of `art/stills/explorer`, `firefighter`, `fox` and
`star`), with "These are style references for the images I'll ask for." Every
prompt then refers to them by name, so they are not attached again. A girl, a
boy, a gender-neutral animal and an object with a face: so the style doesn't
lean girly, as it did with the fairy alone.

**Ship by** is about two weeks before the day, so the NEW badge (14 days after
the release that ships a buddy) runs into the celebration. In the app a
seasonal buddy shows from two weeks before the day to a week after it
(`seasons.js`). Moon-based dates are in there for 2027 and 2028; its test
fails 9 months before they run out (CI runs monthly): add the next year's
dates, and that year's zodiac animal, then. Moon-based dates
(Ramadan, Eid, Holi) can move by a day: check a week before.

**On purpose, everywhere:** no religious figures praying, no deities, no
holy writing (Arabic and Hebrew script come out garbled and can be sacred
text), no letters or numbers at all. Celebrations are shown by what children
love about them: lanterns, sweets, colours, costumes. Every prompt keeps the
house rules: no pink or purple on the character, and a #00FF00
background (green buddies: magenta, below).

**Green buddies** are made on magenta #FF00FF instead of green, and keyed
with `KEY=magenta scripts/key-hero-clip.sh ...`. They are marked in the
table. Pink still never appears (the house rule, and it would key out).

**Gender balance** of this set: 7 girls, 3 boys, 2 men (Santa, Sinterklaas),
14 neither.

## The list

| Date 2027 | Celebration | Buddy | Gender | Ship by |
|---|---|---|---|---|
"""]
import datetime
ship = {"goat":"2 Feb (1.4)","liondancer":"2 Feb (1.4)","carnival":"2 Feb (1.4)","fanous":"2 Feb (1.4)","eid":"late Feb",
        "irishdancer":"3 Mar","goldfish":"6 Mar","holi":"8 Mar","easterbell":"14 Mar","easterbunny":"14 Mar","koinobori":"21 Apr","mooncake":"1 Sep",
        "diwali":"15 Oct","pumpkin":"15 Oct","lantern":"28 Oct","turkey":"11 Nov","sinterklaas":"22 Nov","dreidel":"10 Dec",
        "santa":"10 Dec","reindeer":"10 Dec","firework":"17 Dec"}
# Still and video both made (art/stills and art/videos, which git ignores): left out of the md.
DONE = ["santa", "reindeer", "firework", "threekings", "goat", "liondancer", "fanous", "eid", "irishdancer",
        "goldfish", "easterbell", "easterbunny", "dreidel"]
# Still done, video not yet: these show their video prompt.
# Still done, video not yet, most urgent first (the next time it comes round after 18 Dec 2026):
# these get their video prompt in a section at the top.
STILL_ONLY = [("carnival", "Sun 7 to Tue 9 Feb 2027 (window from 24 Jan)"), ("holi", "Mon 22 / Tue 23 Mar 2027 (window from 8 Mar)"),
              ("frog", "Wed 21 Apr 2027 (window from 7 Apr)"), ("koinobori", "Wed 5 May 2027 (window from 21 Apr)"),
              ("mooncake", "Wed 15 Sep 2027 (window from 1 Sep)"), ("bee", "Fri 1 Oct 2027 (window from 17 Sep)"),
              ("diwali", "Fri 29 Oct 2027 (window from 15 Oct)"), ("pumpkin", "Sun 31 Oct 2027 (window from 15 Oct)"),
              ("muertos", "Mon 1 Nov 2027 (window from 18 Oct)"), ("lantern", "Thu 11 Nov 2027 (window from 28 Oct)"),
              ("turkey", "Thu 25 Nov 2027 (window from 8 Nov)"), ("sinterklaas", "Sun 5 Dec 2027 (window from 8 Nov)"),
              ("piet", "Sun 5 Dec 2027 (window from 8 Nov)"), ("earthmonkey", "Wed 26 Jan 2028 (window from 12 Jan)")]
STILL_KEYS = [k for k, _ in STILL_ONLY]
def still_done(key):
    return f"\n\nStill done: `art/stills/{key}.jpg`; its video prompt is at the top." if key in STILL_KEYS else ""
ALL = {e[4]: e for e in B + B2}
B = [e for e in B if e[4] not in DONE]
B2 = [e for e in B2 if e[4] not in DONE]
REDO = {"sinterklaas": "the first one had a big gold cross on his mitre", "koinobori": "the first one came out coral and salmon, too close to pink"}
_redo = ["## Redo these two stills first\n\nThen replace `art/stills/<key>.jpg` and make the video from the new still (its prompt is in the list below).\n\n"]
for _k, _why in REDO.items():
    _e = ALL[_k]
    _redo.append(f"### {_e[5]} (`{_k}`): {_why}\n\nStill:\n\n```\n{prompt(*_e[8])}\n```\n\n")
_top = _redo + ["## Still done: make the video, most urgent first\n\n"
        "Ordered by the next time the celebration comes round. The still is `art/stills/<key>.jpg`; in Flow, image-to-video "
        "with that still as first AND last frame, then \"Making a new buddy\" in `video_prompt.md` (and `scripts/loop-hero-clip.sh` "
        "if it ends in another pose).\n\n"]
for _i, (_k, _when) in enumerate(STILL_ONLY, 1):
    _e = ALL[_k]; _bg = "magenta" if _e[8][-1] == "magenta" else "green"
    _top.append(f"### {_i}. {_e[5]} (`{_k}`, {_e[6]}): {_when}\n\n**{_e[2].split(' (')[0]}.** Still: `art/stills/{_k}.jpg`"
                + (" (magenta)" if _bg == "magenta" else "") + ".\n\nVideo:\n\n```\n"
                + video(VIDEO[_k][0], _e[6], *VIDEO[_k][1:], bg=_bg) + "\n```\n\n")
out[0] = out[0].replace("## The list", "".join(_top) + "## The list", 1)
out[0] = out[0].replace("## The list", "**In the app** (still and video in `art/`, prompts kept in `gen_seasonal_buddies.py`): "
    + ", ".join(f"{ALL[k][5]} (`{k}`)" for k in DONE) + ".\n\n## Not in the app yet: the calendar", 1)

for m,d,occ,who,key,title,g,note,args in B:
    mag = " (magenta)" if args[-1] == "magenta" else ""
    out.append(f"| {d} | {occ.split(' (')[0]} | {title} (`{key}`){mag} | {g} | {ship[key]} |\n")
out.append("""
Five more (the 2028 Monkey, Passover, Rosh Hashanah, Día de los Muertos,
Piet) are at the back, under "Also coming".

Left out, and why:
- **Dragon Boat Festival** (9 Jun) and **Vesak** (about 20 May): a dragon is already in the app; Vesak's lanterns repeat the fanous.
- **Eid al-Adha** (about 16-17 May): the Eid kid or the lantern again, not a sheep.

""")

month = None
for m,d,occ,who,key,title,g,note,args in B:
    if m != month:
        out.append(f"## {m}\n\n"); month = m
    out.append(f"### {d}: {title} (`{key}`, {g})\n\n**{occ}.** {who}.\n\n{note}\n\nStill:\n\n```\n{prompt(*args)}\n```{still_done(key)}\n\n")
out.append("## Also coming\n\nAdded later, same rules; dates and windows are in `seasons.js` too.\n\n| Date | Celebration | Buddy | Gender |\n|---|---|---|---|\n")
for m,d,occ,who,key,title,g,note,args in B2:
    mag = " (magenta)" if args[-1] == "magenta" else ""
    out.append(f"| {d} | {occ.split(' (')[0]} | {title} (`{key}`){mag} | {g} |\n")
out.append("\n")
for m,d,occ,who,key,title,g,note,args in B2:
    out.append(f"### {m}, {d}: {title} (`{key}`, {g})\n\n**{occ}.** {who}.\n\n{note}\n\nStill:\n\n```\n{prompt(*args)}\n```{still_done(key)}\n\n")
text = "".join(out)
for bad in ("NO pink",):
    pass
open(sys.argv[1], "w").write(text)
print(len(B), "buddies;", len(text), "chars")
