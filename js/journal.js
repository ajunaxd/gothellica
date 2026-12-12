/* ============================================================
   GOTHELLICA — The Underground Journal
   Editorial content data. Articles marked `placeholder: true`
   are starter drafts — replace body copy with real stories.
   ============================================================ */

const img = (id, w = 1400) =>
  `https://images.unsplash.com/photo-${id}?q=80&w=${w}&auto=format&fit=crop`;

export const JOURNAL = [
  {
    slug: "notes-on-wearing-black-in-daylight",
    issue: "Issue Nº1",
    date: "Dec 2026",
    readTime: "3 min",
    placeholder: true,
    title: "Notes on Wearing Black in Daylight",
    dek: "Black is not a mood. It is a discipline — and it works at noon better than most colours ever will.",
    cover: img("1509631179647-0177331693ae"),
    related: ["velvet-requiem-longsleeve", "eclipse-cap"],
    body: [
      "There is a moment, every morning, where the wardrobe asks a question: who are you going to be today? For most people the answer involves colour, coordination, apology. For the rest of us the answer is simpler. Black. Full stop. The rest is texture.",
      "Daylight is where black actually proves itself. Sunlight separates a matte cotton tee from a washed hoodie from polished leather — three blacks, three different statements, none of them interchangeable. Layer them and the outfit stops being a costume and becomes a material study: heavy against light, rough against smooth, shadow against shadow.",
      "The rule we keep coming back to in the studio: let one piece do the talking. A sleeve print, a sigil chain, a wallet engraved with your own warning. Everything else stays quiet. That restraint is what separates an aesthetic from an accident — and it is the whole design language behind every GOTHELLICA drop.",
    ],
  },
  {
    slug: "the-signet-a-short-history",
    issue: "Issue Nº1",
    date: "Dec 2026",
    readTime: "4 min",
    placeholder: true,
    title: "The Signet: A Short History of the Ring",
    dek: "For a thousand years the signet said: this hand is mine, these words are binding. Ours just says less, colder.",
    cover: img("1605100804763-247f67b3557e"),
    related: ["sigil-signet-ring", "thorn-cross-necklace"],
    body: [
      "A signet ring is the original signature. Cast with an emblem, pressed into hot wax, it turned a hand into a seal — identity you could stamp on anything. Nobles, merchants, officials: if you mattered, you wore your mark where everyone could see it.",
      "We have always loved that the signet is jewelry and paperwork at once. Our Sigil ring borrows the form and empties out the bureaucracy: one dagger, engraved by hand, on blackened steel. No coat of arms. No motto. Just a mark for people who sign nothing.",
      "Wear it on the index finger and it reads as jewellery. Wear it on the pinky and it reads as a sentence. Either way it does the oldest job a ring can do — it tells the truth about whose hand it is on.",
    ],
  },
  {
    slug: "tape-hiss-and-leather",
    issue: "Issue Nº1",
    date: "Dec 2026",
    readTime: "3 min",
    placeholder: true,
    title: "Tape Hiss & Leather: Dressing for the Gig",
    dek: "Sweat, guardrail steel and a five-hour set. What you wear to the show should survive the show.",
    cover: img("1470229722913-7c0e2dbbafd3"),
    related: ["midnight-riding-jacket", "dirge-tank"],
    body: [
      "Every scene has a dress code it never writes down. Ours is simple: nothing you would cry over. The gig is a contact sport — barrier rash, spilled beer, a stranger's elbow keeping time. Dress for the room you are actually entering.",
      "That is why the Midnight Riding jacket exists. Vegetable-tanned leather that scuffs without apologising, matte hardware, a lining printed with our first manifesto. Five years from now it will look better than it does today, because the gig will have finished designing it for you.",
      "And underneath? The oldest trick in the underground: one heavyweight black tee, printed once, worn a hundred times. Tape hiss, leather, cotton. That is the whole uniform. Everything else is commentary.",
    ],
  },
  {
    slug: "inside-the-first-drop-requiem",
    issue: "Issue Nº1",
    date: "Dec 2026",
    readTime: "3 min",
    placeholder: true,
    title: "Inside the First Drop: Requiem ’26",
    dek: "Fourteen pieces, three collections, zero mass production. How the first GOTHELLICA drop came together.",
    cover: img("1441986300917-64674bd600d8"),
    related: ["requiem-tee", "gravewalker-backpack"],
    body: [
      "Requiem ’26 started as a single question: what would we make if nobody had to approve it? Fourteen pieces later, the answer is on the site — personalized tees printed to order, steel jewelry oxidised in the studio, leather wallets engraved one at a time.",
      "Small batches are not a marketing line here; they are a logistics fact. When a run sells out, it retires. The numbered longsleeve will not be reprinted. The jacket run is eighty pieces, full stop. Scarcity is just what honesty looks like when you refuse to flood a warehouse.",
      "This journal is part of the same drop: a place to write down the thinking before the next one lands. New issues arrive with new releases. Until then — wear your darkness, and wear it loud.",
    ],
  },
];

export const getArticle = (slug) => JOURNAL.find((a) => a.slug === slug) || null;
