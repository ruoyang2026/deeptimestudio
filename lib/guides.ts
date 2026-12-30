import { GUIDES_EXTRA } from "./guidesExtra";
import { GUIDES_EXTRA2 } from "./guidesExtra2";

export type GuidePhoto = {
  group: "trilobite" | "ammonite" | "brachiopod";
  slug: string;
  caption: string;
};

export type Guide = {
  slug: string;
  title: string;
  description: string;
  /** Search-result title/description overrides (SEO攻坚 2026-12-28):
   *  query term first + honest hook; H1 keeps `title`. */
  metaTitle?: string;
  metaDescription?: string;
  answer: string;
  sections: { heading: string; paragraphs: string[]; list?: string[] }[];
  table?: { caption: string; headers: string[]; rows: string[][] };
  photos: GuidePhoto[];
  faq: { q: string; a: string }[];
  related: string[];
};

export const GUIDES: Guide[] = [
  {
    slug: "is-this-a-fossil-or-a-rock",
    title: "Is This a Fossil or a Rock? How to Tell",
    description:
      "Five checks that separate a real fossil from a suggestive rock: symmetry, repeated structure, shell or bone texture, geology, and comparison with known specimens.",
    answer:
      "Most fossil look-alikes fail one simple test: real fossils show organized biological structure — bilateral symmetry, repeated segments or chambers, shell growth lines, or bone texture — while rocks that merely resemble fossils show random mineral patterns. Run the five checks below; if your find passes three or more, compare it against specimen photos before deciding.",
    sections: [
      {
        heading: "The five checks",
        paragraphs: [
          "No single test is decisive on its own. Paleontologists combine several lines of evidence, and you can do the same with a hand lens and good light.",
        ],
        list: [
          "Symmetry: animals are built to a plan. A trilobite is mirror-symmetric left to right; a brachiopod shell is symmetric across its midline. Random bumps and swirls are usually mineral growth, not anatomy.",
          "Repeated structure: segments, ribs, chambers or growth lines that repeat at regular intervals point to a living organism. Ammonite chambers and trilobite body segments are classic examples.",
          "Texture: fossil shell often keeps fine growth lines or a pearly layer; fossil bone shows a spongy internal structure. Concretions and ironstone nodules are smooth or layered like an onion instead.",
          "Geology: fossils occur in sedimentary rock — limestone, shale, sandstone. A 'fossil' in granite or basalt is almost certainly not one, because those rocks formed from molten material.",
          "Comparison: search for known specimens from the same rock type and region. Our archive holds 4,110 taxa with real specimen photos, so you can compare shape, symmetry and surface detail directly.",
        ],
      },
      {
        heading: "Common look-alikes",
        paragraphs: [
          "Concretions are the most frequent false alarm: hard mineral balls that weather out of shale and can look like eggs, shells or bones. Dendrites — branching manganese stains on rock surfaces — mimic plants but are flat mineral films with no thickness. Septarian nodules crack into patterns that resemble turtle shell. In each case the pattern is mineral, not biological: it does not repeat in an organized way and has no shell, bone or segment structure.",
          "The opposite mistake also happens: real fossils dismissed as rocks. A worn brachiopod or a trilobite fragment may show only a ribbed curve. That is where comparison photos earn their keep — a ribbed fan shape with a straight hinge line is a brachiopod until proven otherwise.",
        ],
      },
      {
        heading: "What to do next",
        paragraphs: [
          "Photograph your find from several angles with a coin or ruler for scale, and note where it was found and in what kind of rock. Then run it through our free identification guide: three questions narrow it to a few likely matches among ammonites, trilobites and brachiopods, with specimen photos to compare.",
        ],
      },
    ],
    table: {
      caption: "Fossil vs look-alike rock: quick diagnostic table",
      headers: ["Check", "Points to fossil", "Points to rock"],
      rows: [
        ["Symmetry", "Mirror symmetry or a clear body plan", "Random, lopsided shapes"],
        ["Structure", "Repeated segments, chambers, ribs or growth lines", "Swirls, stains or onion-like layers"],
        ["Texture", "Shell layers, pearly film, spongy bone interior", "Uniform mineral grain, smooth concretion surface"],
        ["Rock type", "Limestone, shale, sandstone or other sedimentary rock", "Granite, basalt or other igneous rock"],
        ["Match", "Resembles a known species in reference photos", "Matches nothing documented"],
      ],
    },
    photos: [
      { group: "trilobite", slug: "elrathia-kingii", caption: "Elrathia kingii — note the mirror symmetry and repeated body segments." },
      { group: "brachiopod", slug: "acosarina-incisiva", caption: "Acosarina incisiva — a ribbed brachiopod shell with a straight hinge." },
      { group: "ammonite", slug: "dactylioceras-commune", caption: "Dactylioceras commune — regular ribs and a coiled, chambered shell." },
    ],
    faq: [
      {
        q: "Can a fossil look like an ordinary pebble?",
        a: "Yes. Water-worn fossils lose surface detail, and internal molds of shells can look like smooth stones. Symmetry and any surviving ribbing or chamber walls are the clues to look for.",
      },
      {
        q: "Is it a fossil if it is only an imprint?",
        a: "Yes — imprints and molds are fossils too. A shell that dissolved away can leave a detailed negative impression in the rock, and that impression records the organism just as a body fossil does.",
      },
      {
        q: "How can I get a second opinion?",
        a: "Compare your find with reference photos first, then ask a fossil identification community with clear photos, scale and the rock type and general area where it was found. Our free guide narrows ammonites, trilobites and brachiopods to a few likely matches.",
      },
    ],
    related: ["brachiopod-vs-clam", "how-old-is-my-fossil", "ammonite-trilobite-brachiopod"],
  },
  {
    slug: "brachiopod-vs-clam",
    title: "Brachiopod vs Clam: How to Tell Them Apart",
    description:
      "Brachiopods and clams both have two shells, but their symmetry is rotated 90 degrees. The hinge, symmetry plane and shell shape separate them at a glance.",
    metaTitle: "Brachiopod vs Clam: The 90° Symmetry Test (Photos + Table)",
    metaDescription:
      "Brachiopod or clam? One symmetry check separates them: a brachiopod's single shell mirrors across its own midline, a clam's is lopsided. Photo guide + comparison table.",
    answer:
      "Look at the symmetry: a clam's two shells are mirror images of each other (left and right), while a brachiopod's two shells are top and bottom and usually different from each other — each single shell is itself symmetric across its own midline. If one loose shell is symmetric left-to-right, it is a brachiopod; if it is lopsided, it is a clam.",
    sections: [
      {
        heading: "The symmetry test",
        paragraphs: [
          "Brachiopods and bivalves (clams, oysters, mussels) converged on a two-valved shell, but the engineering is rotated. A bivalve's valves sit on the left and right sides of the animal and mirror each other. A brachiopod's valves sit on the top (dorsal) and bottom (ventral); the two valves differ in size and shape, but each valve is symmetric across its own center line.",
          "That gives a one-second test for a single loose shell: draw a line down its middle. If the left half mirrors the right half, brachiopod. If the shell is clearly lopsided with the hinge pushed to one end, clam.",
        ],
      },
      {
        heading: "Other clues",
        paragraphs: [],
        list: [
          "Hinge: brachiopods often have a straight hinge line with teeth and sockets; many Paleozoic brachiopods have a wide, straight back edge. Clam hinges curve and carry ligament structures instead.",
          "Beak and opening: many brachiopods have a small round hole (foramen) at the beak of the larger valve where a fleshy stalk once attached the animal to the sea floor. Clams never have this hole.",
          "Age of the rock: brachiopods dominated Paleozoic seas (Cambrian to Permian) and are the default two-shelled fossil in rocks of that age. Clams take over later and dominate Mesozoic and younger shell beds.",
          "Inside the shell: brachiopods housed a spiral or loop-shaped feeding organ (lophophore), sometimes preserved as delicate calcite spirals. Clams show two muscle scars and a pallial line inside each valve.",
        ],
      },
      {
        heading: "Why it matters",
        paragraphs: [
          "Brachiopods are among the most useful fossils for dating Paleozoic rocks, and our archive documents 1,599 brachiopod species with specimen photos. If your shell passes the symmetry test, comparing it against those photos — ribbing, outline, hinge width — usually narrows it to a genus or a few candidate species.",
        ],
      },
    ],
    table: {
      caption: "Brachiopod vs clam (bivalve) at a glance",
      headers: ["Feature", "Brachiopod", "Clam (bivalve)"],
      rows: [
        ["Valve arrangement", "Top and bottom valves, different from each other", "Left and right valves, mirror images"],
        ["Single shell symmetry", "Symmetric across its own midline", "Lopsided; hinge offset to one end"],
        ["Hinge", "Often straight, with teeth and sockets", "Curved, with ligament; no straight back edge"],
        ["Stalk hole (foramen)", "Often present at the beak", "Never present"],
        ["Typical age", "Dominant in Cambrian–Permian seas", "Dominant from Mesozoic to today"],
      ],
    },
    photos: [
      { group: "brachiopod", slug: "atrypa-desquamata", caption: "Atrypa desquamata — each valve is symmetric across its midline." },
      { group: "brachiopod", slug: "productus-sowerby", caption: "Productus sowerby — a Carboniferous brachiopod with a straight hinge." },
      { group: "brachiopod", slug: "lingula-amabilis", caption: "Lingula amabilis — lingulid brachiopods survive today, little changed." },
    ],
    faq: [
      {
        q: "Are brachiopods related to clams?",
        a: "Only distantly. They belong to different phyla: brachiopods are lophophorates, clams are mollusks. The similar two-valved shell evolved independently.",
      },
      {
        q: "Do brachiopods still exist?",
        a: "Yes, a few hundred species survive, mostly in deeper or marginal marine habitats. In the Paleozoic they were far more diverse and abundant than clams; after the end-Permian extinction the balance flipped.",
      },
      {
        q: "My shell is symmetric but smooth — brachiopod or clam?",
        a: "Symmetry across the midline of a single valve is the brachiopod signature regardless of ribbing. Smooth brachiopods such as lingulids exist, so compare outline and hinge shape with reference photos.",
      },
    ],
    related: ["is-this-a-fossil-or-a-rock", "ammonite-trilobite-brachiopod", "how-old-is-my-fossil"],
  },
  {
    slug: "ammonite-vs-nautilus",
    title: "Ammonite vs Nautilus (and vs Snail): Key Differences",
    description:
      "Ammonites, nautiluses and snails all coil, but chamber walls, suture patterns and coil geometry separate them. How to tell an ammonite fossil from a nautilus or snail shell.",
    metaTitle: "Ammonite vs Nautilus: 5 Differences to Tell Them Apart (Photos)",
    metaDescription:
      "Ammonite vs nautilus vs snail: frilly suture lines, chamber walls and coil shape separate them at a glance. Side-by-side comparison table with specimen photos.",
    answer:
      "An ammonite shell is divided into chambers by walls that meet the outer shell in complex, frilly suture lines, and the coil usually lies in one flat plane with the whorls visible from the side. A nautilus has simple, smoothly curved chamber walls and a rounder, more inflated shell. A snail shell is not chambered at all and coils into a spire like a soft-serve cone.",
    sections: [
      {
        heading: "Sutures: the decisive clue",
        paragraphs: [
          "Where an internal chamber wall (septum) meets the outer shell, it leaves a line called a suture. In ammonites these sutures are intricately folded — fern-like or fractal patterns, especially in Jurassic and Cretaceous species. In nautiluses the suture is a simple, gentle curve. If you can see frilly suture lines on a coiled fossil shell, it is an ammonite.",
          "The tube running through the chambers (siphuncle) also differs: in ammonites it runs along the outer edge of the coil; in nautiluses it passes through the center of each chamber wall. This is visible in cut or broken specimens.",
        ],
      },
      {
        heading: "Shape and age",
        paragraphs: [],
        list: [
          "Coil plane: ammonites and nautiluses coil in a flat plane (planispiral), so the shell looks like a wheel from the side. Most snail shells coil around a central axis into a raised spire — asymmetric, with a distinct top and bottom.",
          "Chambers: ammonites and nautiluses are chambered; the animal lived only in the final, largest chamber. Snail shells are a single undivided tube.",
          "Age: ammonites lived from the Devonian to the end of the Cretaceous (about 66 million years ago) and are extinct. Nautiluses survive today in the Indo-Pacific. A chambered coil in Mesozoic rock with complex sutures is an ammonite; a simple-sutured one may be a nautiloid, which also occurred alongside ammonites.",
          "Ornament: ammonites frequently carry strong ribs, keels or spines. Nautilus shells are smooth with simple growth lines.",
        ],
      },
      {
        heading: "Compare with specimens",
        paragraphs: [
          "Our archive documents 1,130 ammonite species with specimen photos, from smooth Jurassic forms to strongly ribbed Cretaceous ones. Rib spacing, whorl shape and how much of the inner whorls show in the center (the umbilicus) are the features to compare first.",
        ],
      },
    ],
    table: {
      caption: "Ammonite vs nautilus vs snail",
      headers: ["Feature", "Ammonite", "Nautilus", "Snail"],
      rows: [
        ["Chambers", "Yes, many", "Yes, many", "No, single tube"],
        ["Suture lines", "Complex, frilly, fern-like", "Simple smooth curves", "None"],
        ["Coil shape", "Flat plane, wheel-like", "Flat plane, rounder and inflated", "Raised spire, asymmetric"],
        ["Siphuncle position", "Along outer edge", "Through chamber centers", "Not applicable"],
        ["Living today?", "Extinct (ended ~66 Ma)", "Yes, Indo-Pacific", "Yes, everywhere"],
      ],
    },
    photos: [
      { group: "ammonite", slug: "dactylioceras-commune", caption: "Dactylioceras commune — ribbed Jurassic ammonite with an open umbilicus." },
      { group: "ammonite", slug: "mortoniceras-inflatum", caption: "Mortoniceras inflatum — a keeled Cretaceous ammonite." },
    ],
    faq: [
      {
        q: "Is an ammonite a kind of snail?",
        a: "No. Ammonites were cephalopods, related to squid, octopus and nautilus. Snails are gastropods. Both coil their shells, but the internal anatomy is entirely different.",
      },
      {
        q: "Can I tell from a fragment?",
        a: "Often yes. A curved shell fragment with frilly suture lines is ammonite; strong regular ribbing on a planispiral curve also points that way. A smooth fragment with simple curved septa suggests nautiloid.",
      },
      {
        q: "Why are ammonites useful to geologists?",
        a: "They evolved quickly and spread widely through Mesozoic seas, so particular species mark narrow slices of time. That makes them index fossils for dating Jurassic and Cretaceous rocks.",
      },
      {
        q: "What is the difference between an ammonite and a nautilus?",
        a: "Both are chambered cephalopod shells coiled in a flat plane, but ammonite chamber walls meet the shell in complex frilly suture lines while nautilus sutures are simple smooth curves. Ammonites are extinct (ended about 66 million years ago); nautiluses still live in the Indo-Pacific.",
      },
      {
        q: "Are nautiluses living ammonites?",
        a: "No. Nautiluses are the surviving cousins, not descendants, of ammonites. They share the chambered-shell design from a common cephalopod ancestry, but their simple sutures, central siphuncle and smooth inflated shells separate them from any ammonite.",
      },
    ],
    related: ["ammonite-trilobite-brachiopod", "how-old-is-my-fossil", "is-this-a-fossil-or-a-rock"],
  },
  {
    slug: "how-old-is-my-fossil",
    title: "How Old Is My Fossil? Dating a Fossil Find",
    description:
      "A fossil's age comes from the rock layer it was in and the species it belongs to. How geologists bracket fossil ages, and what your find's group tells you.",
    answer:
      "Your fossil is as old as the rock layer it came from, and the fastest estimate comes from identifying it: trilobites lived roughly 521–252 million years ago, ammonites about 400–66 million years ago, and brachiopods range from the Cambrian to today. Narrowing the species and the formation narrows the age, sometimes to within a few million years.",
    sections: [
      {
        heading: "Age comes from the layer, not the fossil alone",
        paragraphs: [
          "Fossils are dated by the sedimentary rock that contains them. Geologists map rock formations, date volcanic ash beds within them with radiometric methods, and correlate layers between regions using index fossils — species that evolved fast and spread widely. So the practical route for a found fossil is: identify it as precisely as you can, note the rock type and general locality, and look up the age range of that species and formation.",
          "A loose fossil with no locality information can still be bracketed by its group, because the three groups in our archive have very different time ranges.",
        ],
      },
      {
        heading: "Age ranges by group",
        paragraphs: [],
        list: [
          "Trilobites: Cambrian to end-Permian, roughly 521–252 million years ago. Any trilobite is at least a quarter of a billion years old; the classic complete specimens from Utah and Morocco are Cambrian to Devonian.",
          "Ammonites: Devonian to end-Cretaceous, roughly 400–66 million years ago, with their peak diversity in the Jurassic and Cretaceous. No ammonite is younger than the dinosaur extinction.",
          "Brachiopods: Cambrian to present day, but the great majority of fossil species are Paleozoic (541–252 million years ago). A ribbed brachiopod in limestone is most often Ordovician to Carboniferous.",
        ],
      },
      {
        heading: "Narrowing it down",
        paragraphs: [
          "Species-level identification is where precision comes from. Many ammonite species lived for only a few million years, so a confident species match effectively dates the rock. Our species pages list the geological age and distribution recorded for each of the 4,110 archived taxa, and the free identification guide narrows a find to a few likely matches to compare.",
          "Be wary of exact ages quoted without a formation or species behind them. 'About 400 million years old' for a Devonian trilobite is honest; a precise figure for an unidentified loose fossil is not.",
        ],
      },
    ],
    table: {
      caption: "Approximate age ranges for the three archive groups",
      headers: ["Group", "Time range", "What it tells you"],
      rows: [
        ["Trilobites", "~521–252 million years ago (Cambrian–Permian)", "Always Paleozoic; never younger than 252 Ma"],
        ["Ammonites", "~400–66 million years ago (Devonian–Cretaceous)", "Mesozoic seas; extinct with the dinosaurs"],
        ["Brachiopods", "Cambrian–present; mostly Paleozoic", "Usually Paleozoic, but group alone is not proof"],
      ],
    },
    photos: [
      { group: "trilobite", slug: "elrathia-kingii", caption: "Elrathia kingii — Cambrian, over 500 million years old." },
      { group: "ammonite", slug: "mortoniceras-inflatum", caption: "Mortoniceras inflatum — Cretaceous, roughly 100 million years old." },
      { group: "brachiopod", slug: "productus-sowerby", caption: "Productus sowerby — Carboniferous brachiopod." },
    ],
    faq: [
      {
        q: "Can a fossil be dated directly?",
        a: "Rarely. Radiometric dating works on volcanic minerals in ash beds above and below fossil layers, bracketing the age. The fossil itself is usually replaced by minerals that cannot be dated directly.",
      },
      {
        q: "My fossil has no locality information. Can I still date it?",
        a: "To a range, yes: identify the group and ideally the species, then use its known time range. Without locality or formation, a range of tens of millions of years is the honest answer for most finds.",
      },
      {
        q: "Are older fossils rarer or more valuable?",
        a: "Not by age alone. Some Cambrian trilobites are abundant and inexpensive, while some much younger fossils are rare. Completeness, species and preparation matter more than age.",
      },
    ],
    related: ["are-trilobites-rare", "how-much-is-my-fossil-worth", "ammonite-trilobite-brachiopod"],
  },
  {
    slug: "real-vs-fake-trilobite",
    title: "Real vs Fake Trilobite: Spotting Casts and Restorations",
    description:
      "Moroccan trilobite casts, composites and heavy restoration are common. The checks that separate a genuine fossil trilobite from a replica: detail, matrix, symmetry and surface.",
    answer:
      "A genuine trilobite shows fine, irregular anatomical detail — eye lenses, segment edges, terrace lines — in rock that matches the fossil's preservation, with natural breaks and imperfections. Casts look soft and uniform, often with bubbles, mold seams or painted surfaces; heavily restored specimens mix real parts with sculpted filler that differs in texture and color under magnification.",
    sections: [
      {
        heading: "Why fakes exist",
        paragraphs: [
          "Complete trilobites are desirable and many species are genuinely scarce, so replicas fill the gap — most famously from Morocco, where both real Devonian trilobites and skilled casts and composites come from the same region. Restoration itself is not fraud: many genuine specimens are repaired or have small parts rebuilt, and honest sellers disclose it. The problem is undisclosed casts and composites sold as untouched fossils.",
        ],
      },
      {
        heading: "Checks that work",
        paragraphs: [],
        list: [
          "Detail under magnification: real trilobite eyes can preserve individual lenses; segment furrows are crisp and slightly irregular. Casts soften fine detail and may show tiny air bubbles or a uniform pitted texture.",
          "Matrix match: the rock around a real fossil is continuous with the fossil's preservation. A trilobite sitting on rock of a different color or grain, with a visible seam or filler line around it, is suspect.",
          "Symmetry and anatomy: composites assembled from parts of several individuals can have mismatched segment counts, a head too large for the body, or left-right asymmetry no living trilobite had. Compare against reference photos of the species.",
          "Surface and weight: resin casts feel lighter and warmer than stone and may show mold lines; painted surfaces look uniform under raking light. A UV torch sometimes reveals filler and paint that fluoresce differently from fossil shell.",
          "Price sanity: a large, perfect, rare species at a common-species price is a warning sign. Genuine complete specimens of scarce species command strong prices precisely because they are scarce.",
        ],
      },
      {
        heading: "Restoration is a spectrum",
        paragraphs: [
          "Between 'untouched' and 'fake' lies most of the market: real trilobites with cracks glued, missing spines rebuilt, or part of the shell sculpted. Ask sellers what percentage is original and whether restoration is disclosed. Our archive's 1,169 trilobite species pages show documented specimens you can use as an anatomical reference for what a species should look like.",
        ],
      },
    ],
    table: {
      caption: "Genuine vs cast/composite trilobite",
      headers: ["Check", "Genuine", "Cast or composite"],
      rows: [
        ["Fine detail", "Crisp lenses, furrows, terrace lines", "Soft, blurred, bubbles or mold seams"],
        ["Matrix", "Rock continuous with fossil", "Seam, filler or mismatched rock"],
        ["Anatomy", "Correct segment count, symmetric", "Mismatched parts, asymmetry"],
        ["Surface", "Natural shell texture and breaks", "Uniform paint, resin feel, UV differences"],
        ["Price", "Matches species scarcity", "Rare species, common price"],
      ],
    },
    photos: [
      { group: "trilobite", slug: "comura-bultyncki", caption: "Comura bultyncki — a Devonian trilobite of the kind also copied as casts." },
      { group: "trilobite", slug: "calymene-blumenbachii", caption: "Calymene blumenbachii — note the crisp segment detail of a genuine specimen." },
      { group: "trilobite", slug: "elrathia-kingii", caption: "Elrathia kingii — an abundant Cambrian species, usually genuine and affordable." },
    ],
    faq: [
      {
        q: "Are all Moroccan trilobites fake?",
        a: "No. Morocco produces genuine, superb Devonian trilobites as well as casts and composites. The checks above, plus buying from sellers who disclose restoration, separate the two.",
      },
      {
        q: "Is a restored trilobite worthless?",
        a: "No. Disclosed restoration is normal in fossil preparation. Value depends on how much is original, the species, and the quality of work — which is why disclosure matters.",
      },
      {
        q: "What is the single best test?",
        a: "Magnification. Genuine shell detail, natural fractures and matrix continuity are very hard to fake convincingly at 10x, while casts and filler usually reveal themselves quickly.",
      },
    ],
    related: ["are-trilobites-rare", "how-much-is-my-fossil-worth", "is-this-a-fossil-or-a-rock"],
  },
  {
    slug: "how-much-is-my-fossil-worth",
    title: "How Much Is My Fossil Worth? What Actually Drives Value",
    description:
      "Fossil value is driven by species rarity, completeness, preparation quality, size and provenance — not age alone. A framework for judging your find without an appraisal promise.",
    answer:
      "Most fossils people find are worth little money — common brachiopods, ammonite fragments and trilobite pieces typically sell for a few dollars to a few tens of dollars — while complete, well-prepared specimens of scarce species can reach hundreds or thousands. Species rarity, completeness, preparation quality, size and documented provenance drive the price; age by itself does not.",
    sections: [
      {
        heading: "The five value factors",
        paragraphs: [],
        list: [
          "Species rarity: a common Elrathia kingii trilobite is abundant because Utah's Wheeler Shale yields them in quantity; a complete specimen of a scarce species is valuable because few exist. Identification comes first — value cannot be judged before the species is known.",
          "Completeness: a whole trilobite with head, body and tail articulated is worth many times a head shield alone. For ammonites, an uncrushed shell with the body chamber intact beats a worn fragment.",
          "Preparation quality: hours of skilled preparation under a microscope are priced in. A professionally prepared specimen and a rough field find of the same species are different products.",
          "Size and aesthetics: large, display-quality specimens with good contrast against matrix command premiums, especially ammonites with iridescent shell and trilobites with spines intact.",
          "Provenance and legality: documented locality and legal export paperwork matter, and some fossils cannot legally be sold at all depending on where they were collected. Undocumented material is worth less and can be unsellable.",
        ],
      },
      {
        heading: "Honest expectations",
        paragraphs: [
          "The fossil market has a very long tail: the great majority of specimens traded are common species at modest prices, and most self-found material — loose brachiopods, ammonite fragments, trilobite molts — has scientific and personal value rather than market value. That is not a disappointment; it is the normal economics of abundant fossils. The exceptions are complete specimens of scarce species, exceptional preservation, and scientifically important material, which belongs in research collections.",
          "This page cannot appraise your fossil, and any site that quotes a firm price from a photo alone is guessing. What you can do is identify it accurately, check completeness against reference specimens, and compare with completed sales of the same species in similar condition — asking prices alone overstate value.",
        ],
      },
      {
        heading: "Start with identification",
        paragraphs: [
          "Every value factor depends on knowing what you have. Our free guide narrows ammonites, trilobites and brachiopods to a few likely matches among 3,898 photographed species, which is the necessary first step before any price comparison means anything.",
        ],
      },
    ],
    table: {
      caption: "What drives fossil value",
      headers: ["Factor", "Raises value", "Lowers value"],
      rows: [
        ["Species", "Scarce, sought-after species", "Abundant, mass-collected species"],
        ["Completeness", "Whole, articulated, uncrushed", "Fragment, molt, worn"],
        ["Preparation", "Professional, detailed, disclosed", "Rough, over-prepared, undisclosed repairs"],
        ["Size / display", "Large, aesthetic, good matrix contrast", "Small, plain, damaged"],
        ["Provenance", "Documented locality, legal paperwork", "Unknown origin, export restrictions"],
      ],
    },
    photos: [
      { group: "trilobite", slug: "elrathia-kingii", caption: "Elrathia kingii — beautiful but abundant, so complete specimens stay affordable." },
      { group: "ammonite", slug: "dactylioceras-commune", caption: "Dactylioceras commune — a common Jurassic ammonite; value turns on completeness." },
    ],
    faq: [
      {
        q: "Is my fossil worth more because it is very old?",
        a: "No. A 500-million-year-old common trilobite can be inexpensive while a much younger rare fossil is valuable. Rarity, completeness and demand set prices, not age.",
      },
      {
        q: "Where can I get a valuation?",
        a: "Compare completed sales of the same species in similar condition, or ask a reputable fossil dealer or auction house. Expect a range, not a single number, and be skeptical of photo-only appraisals.",
      },
      {
        q: "Can I sell a fossil I found?",
        a: "It depends on where it was collected and local law; some places restrict collection or export, and scientifically important finds may belong in a museum. Check the rules for your area before selling.",
      },
    ],
    related: ["real-vs-fake-trilobite", "are-trilobites-rare", "how-old-is-my-fossil"],
  },
  {
    slug: "are-trilobites-rare",
    title: "Are Trilobites Rare? Abundance, Species and Collecting",
    description:
      "Trilobites as a group are abundant fossils, but rarity varies enormously by species and completeness. Why some trilobites are cheap and others are museum pieces.",
    metaTitle: "Are Trilobites Rare? Cheap Species vs Museum Pieces, Explained",
    metaDescription:
      "Are trilobites rare? Some species are collected by the thousands and stay affordable complete; others are genuinely scarce. How rarity, completeness and price actually work.",
    answer:
      "Trilobites overall are not rare — they thrived for about 270 million years and some species are collected by the thousands — but complete specimens of most of the 20,000-plus described species are uncommon, and a minority of species are genuinely scarce. Rarity depends on the species, completeness and locality, not on being a trilobite.",
    sections: [
      {
        heading: "Abundant group, uneven species",
        paragraphs: [
          "Trilobites were among the most successful animals of the Paleozoic, with more than 20,000 described species. A few deposits yield them in industrial quantities: Elrathia kingii from Utah, various Moroccan Devonian species, and Ordovician trilobites from several classic localities are common enough to be affordable starter fossils. At the other extreme, many species are known from a handful of specimens, and soft-bodied or spiny forms that preserve poorly are rare in any condition.",
          "Completeness multiplies the effect. Trilobites molted as they grew, so shed exoskeletons and isolated head shields far outnumber complete articulated bodies. A species that is common as fragments can be scarce complete.",
        ],
      },
      {
        heading: "What makes a trilobite specimen rare",
        paragraphs: [],
        list: [
          "Species with small populations or restricted ranges, known from few localities.",
          "Complete articulation with delicate features — spines, eye lenses, antennae in exceptional deposits.",
          "Large size for the species, or unusual preservation such as pyritization or enrollment.",
          "Localities that are closed, exhausted or protected, cutting off new supply.",
        ],
      },
      {
        heading: "Judging your specimen",
        paragraphs: [
          "Identify the species first, then judge completeness. Our archive documents 1,169 trilobite species with specimen photos and recorded ages and distributions, which gives a reference for what a complete example of your species should look like and where it occurs.",
        ],
      },
    ],
    table: {
      caption: "Trilobite rarity in practice",
      headers: ["Category", "Examples of the pattern", "Typical availability"],
      rows: [
        ["Abundant species", "Mass-collected Cambrian and Devonian species", "Readily available, affordable complete"],
        ["Common as fragments", "Many Ordovician–Devonian species", "Pieces common; complete specimens scarcer"],
        ["Scarce species", "Few localities or poor preservation", "Occasional, higher prices, often restored"],
        ["Exceptional preservation", "Spines, eyes, soft parts, giant size", "Museum-grade; rarely traded"],
      ],
    },
    photos: [
      { group: "trilobite", slug: "elrathia-kingii", caption: "Elrathia kingii — abundant complete from Utah's Wheeler Shale." },
      { group: "trilobite", slug: "calymene-blumenbachii", caption: "Calymene blumenbachii — the classic Silurian trilobite of Dudley, England." },
      { group: "trilobite", slug: "comura-bultyncki", caption: "Comura bultyncki — a Moroccan Devonian species; check for restoration." },
    ],
    faq: [
      {
        q: "How many trilobite species are there?",
        a: "More than 20,000 species have been described, spanning the Cambrian to the end-Permian extinction about 252 million years ago. Our photo archive covers 1,169 of them.",
      },
      {
        q: "Why are some complete trilobites inexpensive?",
        a: "Because a few species occur in enormous numbers in easily worked deposits. Abundance plus efficient collecting and preparation keeps complete specimens affordable.",
      },
      {
        q: "Is a trilobite molt worth less than a body fossil?",
        a: "Usually, yes. Molts are far more common than complete bodies and often lack parts. A complete articulated specimen of the same species is the scarcer find.",
      },
    ],
    related: ["real-vs-fake-trilobite", "how-much-is-my-fossil-worth", "ammonite-trilobite-brachiopod"],
  },
  {
    slug: "ammonite-trilobite-brachiopod",
    title: "Ammonite, Trilobite or Brachiopod? A Visual Guide",
    description:
      "The three fossil groups people find most, side by side: coiled chambered ammonites, segmented trilobites and two-valved brachiopods, with specimen photos.",
    metaTitle: "Ammonite vs Trilobite vs Brachiopod: ID Your Fossil by Shape",
    metaDescription:
      "Coiled shell, segmented body, or two-valved shell? Tell an ammonite, trilobite and brachiopod apart in seconds — comparison table, time ranges and specimen photos.",
    answer:
      "A coiled, chambered shell is an ammonite; a segmented, three-lobed body with a head shield is a trilobite; a two-valved shell that is symmetric across its own midline is a brachiopod. These three groups account for a large share of fossils people pick up, and each has a one-glance signature.",
    sections: [
      {
        heading: "The three signatures",
        paragraphs: [],
        list: [
          "Ammonite: a planispiral coil divided into chambers, often ribbed, sometimes with frilly suture lines where chamber walls meet the shell. Extinct cephalopods, Devonian to end-Cretaceous. Archive: 1,130 species.",
          "Trilobite: an oval, segmented exoskeleton divided lengthwise into three lobes, with a distinct head shield (cephalon), jointed thorax and tail shield (pygidium). Marine arthropods, Cambrian to end-Permian. Archive: 1,169 species.",
          "Brachiopod: two valves, top and bottom, each symmetric across its own midline, often ribbed with a straight hinge. Lophophorates, Cambrian to present, dominant in Paleozoic seas. Archive: 1,599 species.",
        ],
      },
      {
        heading: "Fragments and look-alikes",
        paragraphs: [
          "Fragments are where confusion starts. A ribbed curve could be ammonite shell or brachiopod valve: ammonite ribs cross a coiled whorl and the shell curves in a spiral; brachiopod ribs radiate from a hinge point in a fan. A trilobite fragment shows segmentation and the three-lobed division even in a single segment. A smooth coiled shell with simple chamber walls may be a nautiloid rather than an ammonite, and a lopsided two-valved shell is a clam, not a brachiopod.",
          "When the signature is not obvious, shape plus rock age usually decides: trilobites and most brachiopods mean Paleozoic rock; ammonites mean Mesozoic. Our free identification guide walks through shape, then details, and narrows your find to a few likely matches with photos.",
        ],
      },
    ],
    table: {
      caption: "Ammonite vs trilobite vs brachiopod",
      headers: ["Feature", "Ammonite", "Trilobite", "Brachiopod"],
      rows: [
        ["Body plan", "Coiled chambered shell", "Segmented three-lobed exoskeleton", "Two valves, top and bottom"],
        ["Symmetry clue", "Spiral coil in one plane", "Mirror symmetry, head–thorax–tail", "Each valve symmetric across midline"],
        ["Time range", "~400–66 Ma", "~521–252 Ma", "Cambrian–present, mostly Paleozoic"],
        ["Animal group", "Cephalopod mollusk", "Arthropod", "Lophophorate"],
        ["Archive species", "1,130", "1,169", "1,599"],
      ],
    },
    photos: [
      { group: "ammonite", slug: "dactylioceras-commune", caption: "Ammonite: Dactylioceras commune, coiled and chambered." },
      { group: "trilobite", slug: "elrathia-kingii", caption: "Trilobite: Elrathia kingii, segmented with head shield." },
      { group: "brachiopod", slug: "acosarina-incisiva", caption: "Brachiopod: Acosarina incisiva, two-valved and midline-symmetric." },
    ],
    faq: [
      {
        q: "Which of the three is most common to find?",
        a: "It depends on the rock. Paleozoic limestone commonly yields brachiopods and trilobite fragments; Jurassic and Cretaceous marine rocks commonly yield ammonites. All three are abundant in the right formation.",
      },
      {
        q: "Can all three occur together?",
        a: "Ammonites overlap with trilobites only in the Devonian–Permian, and trilobites end at the Permian. Brachiopods occur with both. A trilobite and a typical Jurassic ammonite never come from the same layer.",
      },
      {
        q: "What if my fossil is none of these?",
        a: "Crinoid stems, corals, bivalves, gastropods and plant fossils are also common finds. The identification guide's shape step includes an 'other' route, and community identification forums handle the full range.",
      },
    ],
    related: ["brachiopod-vs-clam", "ammonite-vs-nautilus", "is-this-a-fossil-or-a-rock"],
  },
];

// 2026-12-28 batch: price/identification guides (lib/guidesExtra.ts).
GUIDES.push(...GUIDES_EXTRA);

// 2026-12-28 batch 2: identification chart, ammonite types, first-fossil
// budgets (lib/guidesExtra2.ts).
GUIDES.push(...GUIDES_EXTRA2);

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
