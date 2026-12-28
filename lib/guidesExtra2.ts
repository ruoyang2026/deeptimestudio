import type { Guide } from "./guides";

/**
 * Additional guides, second batch (2026-12-28).
 * - Shark-tooth archive figures: data/shark-teeth/species.json
 *   (80 taxa, 62 genera, 332 specimen photos).
 * - Ammonite archive figures: data/ammonites/species.json (1,130 species);
 *   era counts are by the first period named in each species' age label,
 *   with 126 species labelled "Not verified" and 3 carrying Ordovician age
 *   labels that do not fit ammonoid history. The archive's order field is
 *   the generic "Ammonoidea" for 1,066 of 1,130 species, so this batch does
 *   not publish per-order counts.
 * - Price figures: data/ebay-snapshots.json, snapshot of 2026-12-26
 *   (66 sampled groups; median = median asking price among the sampled
 *   listings kept after pollution titles were excluded, up to 50 listings
 *   returned per query). Median asking prices are not completed-sale
 *   prices, and snapshots are refreshed weekly, so figures will drift.
 */
export const GUIDES_EXTRA2: Guide[] = [
  {
    slug: "shark-tooth-identification-chart",
    title: "Shark Tooth Identification Chart: Serrations, Cusplets and Shape",
    description:
      "Identify a fossil shark tooth by three features — serrations, side cusplets and crown shape — with a chart of the teeth collectors meet most, the Otodus lineage from obliquus to megalodon, and links into our 80-taxon shark-teeth archive.",
    metaTitle: "Shark Tooth Identification Chart: Serrations, Cusplets, Shape",
    metaDescription:
      "Shark tooth identification chart: serrated or smooth, side cusplets or none, blade, awl or pavement crown. Covers megalodon, angustidens, tiger, sand tiger, crow shark and the Otodus evolution sequence, backed by 80 archived taxa.",
    answer:
      "Three features identify most fossil shark teeth: whether the cutting edges are serrated or smooth, whether small side points (cusplets) flank the main crown, and the crown's overall shape — broad blade, narrow awl, hooked cockscomb or flat crushing pavement. A big serrated blade with no cusplets points to megalodon; the same blade with cusplets points to its older relative angustidens; a smooth, unserrated blade points to the extinct mako hastalis. The chart below works through the teeth collectors meet most, and every name in it has a species page with specimen photos in our shark-teeth archive of 80 taxa across 62 genera.",
    sections: [
      {
        heading: "Read the tooth in this order",
        paragraphs: [
          "Start with the cutting edges, then the shoulders, then the silhouette. Serrations separate the cutting-tooth sharks (megalodon, tiger, crow shark) from the grasping-tooth sharks (makos, sand tigers) whose smooth blades held fish rather than slicing large prey. Cusplets — the small side points at the base of the crown — then separate close relatives: they are prominent in early Otodus and in sand tigers, and absent in megalodon and the great white. Finally, crown shape and root build confirm the family: thick roots with a dark band (the bourlette) belong to the Otodus lineage, while comb-like multi-point crowns belong to cow sharks and flat pavement teeth to shell-crushers such as Ptychodus.",
          "One warning before the chart: a single shark carries different teeth in different jaw positions. Front teeth are tall and symmetric, side teeth lean and shorten, and in some species the upper and lower teeth differ completely — Hemipristis, the snaggletooth, has serrated upper teeth and smooth, awl-like lower teeth in the same mouth. So a chart narrows a tooth to a genus or a few candidates; exact species from a worn side tooth alone is often more than the evidence allows. Compare against specimen photos of the same jaw position, not just the same name.",
        ],
      },
      {
        heading: "The Otodus sequence: how megalodon got its tooth",
        paragraphs: [
          "The most collected fossil shark teeth form one evolutionary sequence, and the chart features change step by step along it. Otodus obliquus (roughly 60–45 million years ago) has a broad triangular crown with smooth or only faintly serrated edges and strong side cusplets. In Otodus auriculatus (roughly 50–37 million years ago) the serrations become clear while the cusplets remain. Otodus angustidens (roughly 33–22 million years ago) is fully serrated with smaller cusplets, and Otodus chubutensis (roughly 23–13 million years ago) shrinks the cusplets to vestiges. Otodus megalodon (roughly 23–3.6 million years ago) completes the trend: coarse regular serrations, clean shoulders with no cusplets, a thick root and a pronounced bourlette, at the largest size of the lineage.",
          "That sequence is why cusplets are the single most useful identification feature in this group: their size roughly dates the tooth within the lineage. It is also a simplified ladder — researchers debate whether these names are separate species or successive segments (chronospecies) of one evolving line, and the date ranges overlap. Treat the sequence as a practical identification tool, not a family tree carved in stone. Each of the five has its own page in our archive, with photos showing the cusplet and serration stages side by side.",
        ],
      },
      {
        heading: "Beyond Otodus: the other shapes in the chart",
        paragraphs: [],
        list: [
          "Smooth blades (hastalis, makos): unserrated, pointed crowns for grasping fish. Cosmopolitodus hastalis, the extinct broad-tooth mako, is the common fossil example; a smooth blade rules out megalodon no matter how large it is.",
          "Cockscomb teeth (tiger shark, Galeocerdo): a serrated crown that hooks sideways with a deep notch on one edge — unmistakable once seen, and the easiest common tooth to identify.",
          "Awls with cusplets (sand tiger, Carcharias; Striatolamia): a long narrow spike flanked by one or two pairs of small cusplets, often with fine striations on the crown face.",
          "Needle teeth (Scapanorhynchus, goblin-shark relatives): very slender, slightly curved spikes with striated enamel and small cusplets, from Cretaceous seas.",
          "Serrated Cretaceous blades (Squalicorax the crow shark, Cretoxyrhina the ginsu shark): curved serrated crowns without the Otodus bourlette; Squalicorax usually leans strongly to one side, Cretoxyrhina is a larger, straighter blade with small cusplets.",
          "Crushing pavement (Ptychodus): low, ridged, almost rectangular teeth that paved the mouth for crushing shellfish — nothing like a blade, and a reminder that not every shark tooth cuts.",
          "Combs and whorls (Hexanchus the cow shark; Helicoprion): cow-shark lower teeth carry a row of points like a comb, while Helicoprion teeth form a spiral whorl — a tooth row, not a single tooth, and rarely traded as isolated specimens.",
          "Great white (Carcharodon carcharias): a serrated triangular blade without cusplets, but smaller and thinner-rooted than megalodon. It is a living, CITES Appendix II species whose teeth are trade-regulated; we do not recommend buying them, and the fossil Otodus teeth above are the uncomplicated alternative.",
        ],
      },
      {
        heading: "Using the archive to confirm an identification",
        paragraphs: [
          "Our shark-teeth archive documents 80 taxa in 62 genera with 332 specimen photos, from Cretaceous crow sharks to living species whose teeth also enter the fossil record. Work the chart to a shortlist, then compare your tooth against the species pages for that shortlist — crown outline, serration coarseness, cusplet size and root shape — and check the recorded age against where your tooth was found. A tooth that matches angustidens in shape but comes from a Pliocene deposit deserves a second look: age and locality are part of the identification, not decoration.",
        ],
      },
    ],
    table: {
      caption: "Shark tooth identification chart: serrations, cusplets and crown shape",
      headers: ["Tooth", "Serrations", "Side cusplets", "Shape clue"],
      rows: [
        ["Otodus megalodon", "Coarse, regular", "Absent", "Broad blade, thick root with bourlette; largest of the lineage"],
        ["Otodus angustidens", "Coarse", "Present, small", "Narrower blade than megalodon, cusplets at the shoulders"],
        ["Otodus obliquus", "Smooth to faint", "Present, strong", "Broad triangular crown; the early Otodus form"],
        ["Cosmopolitodus hastalis (extinct mako)", "None — smooth blade", "Absent", "Pointed grasping blade; smooth edges rule out megalodon"],
        ["Galeocerdo (tiger shark)", "Coarse", "Absent", "Cockscomb crown, hooked sideways with a deep notch"],
        ["Carcharias / Striatolamia (sand tiger)", "None", "One–two pairs", "Long awl-like spike, often striated"],
        ["Hemipristis serra (snaggletooth)", "Upper teeth serrated; lowers smooth", "Absent", "Two tooth shapes in one mouth — check jaw position"],
        ["Squalicorax kaupi (crow shark)", "Fine to coarse", "Absent", "Curved Cretaceous blade leaning to one side"],
        ["Cretalamna appendiculata", "None", "Present, broad", "Smooth Cretaceous crown with wide cusplets"],
        ["Scapanorhynchus texanus", "None", "Small", "Slender striated needle, goblin-shark relative"],
        ["Ptychodus mortoni", "None", "Absent", "Flat ridged pavement tooth for crushing shellfish"],
        ["Hexanchus (cow shark)", "None", "Row of points", "Comb-like multi-point lower tooth"],
        ["Carcharodon carcharias (great white)", "Fine", "Absent", "Living species, CITES Appendix II — trade regulated, not recommended"],
      ],
    },
    photos: [],
    faq: [
      {
        q: "What are the small side points on a shark tooth?",
        a: "They are cusplets — small secondary points flanking the main crown. In the Otodus lineage their size tracks evolution: strong in obliquus, smaller in angustidens, vestigial in chubutensis and absent in megalodon, so cusplets are one of the best clues for placing a big serrated tooth in that sequence.",
      },
      {
        q: "Can a worn tooth still be identified?",
        a: "Usually to genus or family, not always to species. Wear removes serrations and cusplets first, which are exactly the chart's key features. Crown outline, root shape and the age and locality of the deposit then carry the identification, and an honest label may stop at the genus.",
      },
      {
        q: "Why do two teeth from the same species look different?",
        a: "Jaw position. Front teeth are tall and symmetric, side teeth lean and shorten, and some species — Hemipristis is the classic case — have serrated uppers and smooth lowers. Compare your tooth with reference photos from the same jaw position before deciding it is a different species.",
      },
    ],
    related: [
      "megalodon-vs-great-white-vs-angustidens",
      "megalodon-tooth-worth-by-size",
      "best-first-fossil-under-25-50-100",
    ],
  },
  {
    slug: "types-of-ammonites",
    title: "Types of Ammonites: By Shape, Suture Line and Age",
    description:
      "The main types of ammonites classified three ways — shell shape from classic spirals to straight and corkscrew heteromorphs, suture lines from goniatitic to ammonitic, and geological age — with counts from our archive of 1,130 ammonite species.",
    metaTitle: "Types of Ammonites: Shape, Suture Line and Age (1,130 Species)",
    metaDescription:
      "Types of ammonites explained: planispiral, heteromorph, straight and corkscrew shells; goniatitic, ceratitic and ammonitic sutures; Devonian to Cretaceous — with species counts from our 1,130-species archive.",
    answer:
      "Ammonites sort into types three ways. By shell shape: the classic flat spiral (planispiral), plus heteromorphs that uncoiled into straight, hooked, loosely coiled or corkscrew shells. By suture line — the seam where chamber walls meet the shell: simple zigzag goniatitic sutures in Devonian–Carboniferous forms, partly frilled ceratitic sutures in Triassic forms, and fully fractal ammonitic sutures in Jurassic–Cretaceous forms. By age: ammonoids run from the Devonian to the end of the Cretaceous, and our archive of 1,130 species is heaviest in the Triassic (322 species by age label), Permian (211) and Carboniferous (179) — a research-archive profile, not the Jurassic–Cretaceous mix that dominates the collector market.",
    sections: [
      {
        heading: "Types by shell shape",
        paragraphs: [
          "Most ammonites coil in one flat plane, but the proportions vary enough to name. In evolute shells the whorls overlap little, so every whorl shows in a wide-open spiral — Dactylioceras commune is the textbook example. In involute shells the final whorl wraps over the earlier ones, leaving a tight spiral with a narrow centre. Disc-shaped oxycones are compressed with a sharp keel around the rim, built for slicing through water; inflated sphaerocones are the opposite, almost spherical. Ribs, keels, tubercles and spines decorate all of these, and the combination of whorl shape and ornament is what species identification actually keys on.",
          "Heteromorphs broke the spiral rule, mostly in the Cretaceous. Baculites grew a straight, tapering shell like a stone cigar. Scaphites and Hoploscaphites coiled tightly, then sent the final body chamber out into a hook. Crioceratites and Ancyloceras coiled loosely with gaps between whorls, Ancyloceras finishing in a U-shaped hook. Eubostrychoceras and Didymoceras wound into corkscrew towers, and Nipponites tied itself into something close to a paperclip. These are not deformities — each shape is the normal adult form of its species — and they are among the most sought-after ammonite types precisely because they look wrong.",
        ],
      },
      {
        heading: "Types by suture line",
        paragraphs: [],
        list: [
          "Goniatitic: simple zigzag sutures with smooth, undivided lobes and saddles. The pattern of Devonian and Carboniferous ammonoids such as Goniatites — and the quickest way to recognise a Paleozoic ammonoid fragment.",
          "Ceratitic: lobes frilled and serrated, saddles still smooth. The hallmark of Triassic ammonoids such as Ceratites, and a transitional stage between the other two patterns.",
          "Ammonitic: both lobes and saddles intricately subdivided into fern-like, almost fractal patterns. The pattern of Jurassic and Cretaceous ammonites proper, and the feature that separates a true ammonite from a nautilus, whose sutures stay simple curves.",
        ],
      },
      {
        heading: "Types by age — and what our archive actually holds",
        paragraphs: [
          "Ammonoids appear in the Devonian, diversify through the Carboniferous and Permian, are nearly wiped out at the end-Permian extinction, recover as the ceratitic Triassic forms, suffer again at the end-Triassic extinction, and then dominate Jurassic and Cretaceous seas as true ammonites until the end-Cretaceous extinction about 66 million years ago. Traditional classification groups them into orders — Agoniatitida and Goniatitida for the early forms, Ceratitida for the Triassic radiation, Phylloceratida and Lytoceratida for long-lived conservative lines, Ammonitida for the Jurassic–Cretaceous majority, with heteromorphs mostly in the suborder Ancyloceratina.",
          "Our archive's 1,130 species do not mirror that history evenly, and the table says so plainly. Counting by the first period named in each species' age label, the Triassic (322), Permian (211) and Carboniferous (179) dominate, while the Jurassic (115) and Cretaceous (107) — the ammonites most collectors actually buy — are the smaller part, and 126 species carry a 'Not verified' age label. Three further entries carry Ordovician age labels that do not fit ammonoid history at all and should be treated as unverified. We also do not publish per-order counts: the archive's order field is the generic 'Ammonoidea' for 1,066 of the 1,130 species, so order-level tallies would be invented precision. What the archive is good for is specimen comparison — photos, age and distribution per species — across a span of ammonoid history most photo collections never reach.",
        ],
      },
    ],
    table: {
      caption:
        "Ammonite types by age, with species counts in this archive (1,130 total; counted by first period named in each age label)",
      headers: ["Age", "Species in archive", "Typical suture", "Representative types"],
      rows: [
        ["Devonian", "67", "Goniatitic", "Agoniatites and other early ammonoids"],
        ["Carboniferous", "179", "Goniatitic", "Goniatites and relatives"],
        ["Permian", "211", "Goniatitic to ceratitic", "Late Paleozoic ammonoids before the end-Permian crash"],
        ["Triassic", "322", "Ceratitic", "Ceratites and the post-extinction recovery fauna"],
        ["Jurassic", "115", "Ammonitic", "Dactylioceras, Perisphinctes, Hildoceras"],
        ["Cretaceous", "107", "Ammonitic", "Cleoniceras, Mortoniceras, plus heteromorphs such as Baculites"],
        ["Age not verified", "126 (+3 with Ordovician labels that do not fit ammonoid history)", "—", "Counted honestly rather than assigned an age"],
      ],
    },
    photos: [
      { group: "ammonite", slug: "dactylioceras-commune", caption: "Dactylioceras commune — the classic evolute planispiral, every whorl visible." },
      { group: "ammonite", slug: "baculites-grandis", caption: "Baculites grandis — a heteromorph that uncoiled into a straight shell." },
      { group: "ammonite", slug: "ancyloceras-matheronianum", caption: "Ancyloceras matheronianum — loosely coiled heteromorph ending in a hook." },
    ],
    faq: [
      {
        q: "What is a heteromorph ammonite?",
        a: "An ammonite whose shell departs from the flat spiral — straight like Baculites, hooked like Scaphites, loosely coiled like Ancyloceras, or corkscrewed like Eubostrychoceras. Heteromorphs are mostly Cretaceous, and the odd shapes are normal adult forms, not damage or deformity.",
      },
      {
        q: "How do suture lines help identify an ammonite?",
        a: "Suture complexity roughly tracks age: simple zigzag goniatitic sutures mean Devonian–Carboniferous, partly frilled ceratitic sutures mean Triassic, and fully fractal ammonitic sutures mean Jurassic–Cretaceous. Even a shell fragment with visible sutures can usually be placed in the right era.",
      },
      {
        q: "Which type of ammonite is most common to buy?",
        a: "Jurassic and Cretaceous planispiral ammonites — Dactylioceras, Perisphinctes, Cleoniceras and their kin — dominate the collector market because they are abundant, complete and display well. That market mix is the reverse of our archive, where Triassic and Paleozoic species are the majority.",
      },
    ],
    related: [
      "ammonite-vs-nautilus",
      "shark-tooth-identification-chart",
      "best-first-fossil-under-25-50-100",
    ],
  },
  {
    slug: "best-first-fossil-under-25-50-100",
    title: "Best First Fossil Under $25, $50 and $100",
    description:
      "First-fossil recommendations in three budgets, ranked by median asking price from our eBay snapshot of 2026-12-26: shark teeth and golden ammonites under $25, Elrathia and Cleoniceras under $50, Phacops and Spinosaurus under $100 — with what each budget really buys.",
    metaTitle: "Best First Fossil Under $25, $50 and $100 (Snapshot Prices)",
    metaDescription:
      "Best first fossil by budget from a dated eBay snapshot (2026-12-26, median asking prices): Squalicorax and Otodus obliquus under $25, Elrathia and megalodon under $50, Phacops and Spinosaurus under $100.",
    answer:
      "By median asking price in our eBay snapshot of 2026-12-26, the strongest first fossils are: under $25, a Squalicorax crow-shark tooth (typical about $10 across 93 listings), a Hemipristis snaggletooth tooth (about $22, 250 listed) or a small Otodus obliquus tooth (about $24, 585 listed); under $50, a complete Elrathia kingii trilobite (about $26, 142 listed), a polished Cleoniceras ammonite (about $36, 540 listed) or a small megalodon tooth (about $35, 480 listed); under $100, a Phacops trilobite (about $60, 270 listed) or a Spinosaurus tooth (about $71, 4,299 listed). Typical here means median asking price in that snapshot — not a completed-sale price — and shipping and tax come on top.",
    sections: [
      {
        heading: "How these budgets were built",
        paragraphs: [
          "Every price on this page comes from one dated source: our eBay listing snapshot of 2026-12-26, covering 66 sampled fossil groups. For each group we take the median asking price among the sampled listings kept after pollution titles (replicas, jewellery, name plates and the like) were excluded — up to 50 listings returned per query. A pick sits in a budget tier when its median asking price falls in that tier, which means at least half the sampled listings were asking at or below the tier ceiling. That is a statement about the market's centre on one date, not a promise about any individual specimen, and the snapshot is refreshed weekly so medians drift.",
          "Two deliberate exclusions. The Globidens median (about $5) and Pliosaurus median (about $10) in the same snapshot are probably dragged down by mislabelled cheap teeth, so neither is recommended on the strength of those numbers. And 'mosasaur' (about $16) and 'mosasaurus' (about $35) largely search the same pool of teeth under two labels, so they are left out rather than double-counted. Picks below also favour groups in our Best Picker — the species we already rank for buyers — so each recommendation can be followed into photos, typical prices and live listings there.",
        ],
      },
      {
        heading: "Under $25: real teeth and golden ammonites",
        paragraphs: [
          "This tier buys genuine, identifiable fossils, mostly small ones. Shark teeth dominate because phosphate and river deposits yield them in quantity: Squalicorax kaupi (typical about $10, 93 listed) is a serrated Cretaceous crow-shark tooth; Striatolamia macrota (about $13, 49 listed) and Scapanorhynchus texanus (about $15, 141 listed) are elegant awl and needle teeth; Hemipristis serra (about $22, 250 listed) shows the snaggletooth's steak-knife serrations; and Otodus obliquus (about $24, 585 listed) is the entry point to the megalodon lineage, cusplets and all. Expect small crowns at these medians — the price is low because supply is deep, not because the fossils are fake, but a large pristine example of any of them costs more.",
          "Two non-tooth options stand out. Itagnostus interstrictus (about $13, 54 listed) is a tiny, complete Cambrian trilobite — whole every time, which almost no other trilobite at this price can claim. Promicroceras planicosta (about $20, 41 listed) is a small ammonite preserved in golden pyrite from Lyme Regis; at this median the specimens are small, but the shine is real and it is the prettiest object in the tier.",
        ],
      },
      {
        heading: "Under $50: the classic first fossils",
        paragraphs: [
          "This is the tier where complete, display-sized specimens of famous species appear. Elrathia kingii (typical about $26, 142 listed) is the classic first trilobite: complete, Cambrian, over 500 million years old, and abundant enough from Utah that fakes are pointless. Cleoniceras (about $36, 540 listed) is the most-listed ammonite in the snapshot — polished Madagascar spirals, often with iridescent shell — and Perisphinctes (about $30, 137 listed) is the cheapest large ammonite by the centimetre. Hildoceras bifrons (about $31, 29 listed) adds a named Whitby classic with a keel, though the thinner listing count means less choice.",
          "The headline name also enters here, with a caveat. Otodus megalodon's median asking price is about $35 across 480 listings — but that median is set by small, worn and fragmentary teeth, which dominate the listings. A $35 megalodon tooth is a real megalodon tooth; it is not the hand-sized serrated blade of the posters, which lives in a different price world. Buy it as a genuine piece of the most famous shark that ever lived, sized honestly, and it is a fine first fossil. Triceratops teeth (about $37, 273 listed) make the same point for dinosaurs: a real, leaf-shaped chewing tooth of an iconic animal, at a price set by abundance.",
        ],
      },
      {
        heading: "Under $100: presence, eyes and a river monster",
        paragraphs: [
          "At this tier a first fossil can anchor a shelf. Phacops (typical about $60, 270 listed) is the most-listed trilobite in the snapshot, a Moroccan Devonian phacopid with big compound eyes whose lenses you can count; Crotalocephalus (about $62, 153 listed) and Hollardops mesocristata (about $75, 126 listed) are its spiny-tailed and crested stablemates, the complete-specimen workhorses of the Moroccan market. Because Moroccan trilobites are also where restoration concentrates, this is the tier where asking for back and matrix photos and a restoration statement matters most — see our seller checklist before buying.",
          "For teeth, Spinosaurus (about $71, 4,299 listed) is the most-listed dinosaur tooth in the snapshot by an order of magnitude; at the median you are buying a solid conical crown from Morocco's Kem Kem beds, with larger and more complete teeth above it. Douvilleiceras (about $75, 220 listed) is the chunky, tuberculate Cretaceous ammonite for buyers who want bulk and completeness in one spiral. In every case the median describes the middle of the market: better specimens sit above it, and the budget works because half the listings sit at or below it — not because every example costs the typical figure.",
        ],
      },
      {
        heading: "Before you spend",
        paragraphs: [
          "Budget for the delivered total, not the listing price: shipping, and import tax on international purchases, regularly add a meaningful percentage, and some fossil material cannot legally be exported from its country of origin. Compare several listings of similar size and condition against the typical figure, ask for back and matrix photos and a restoration disclosure, and treat a price far below typical for the claimed size and species as a reason to ask more questions rather than to bid faster. Prices here are median asking prices from the 2026-12-26 snapshot, refreshed weekly on this site; completed-sale prices can differ in either direction.",
        ],
      },
    ],
    table: {
      caption:
        "Best first fossils by budget tier (eBay snapshot 2026-12-26; typical = median asking price among sampled listings, not completed-sale prices)",
      headers: ["Budget (by median)", "Pick", "Listed", "Typical asking price"],
      rows: [
        ["Under $25", "Squalicorax kaupi tooth (crow shark)", "93", "~$10"],
        ["Under $25", "Itagnostus interstrictus (tiny complete trilobite)", "54", "~$13"],
        ["Under $25", "Promicroceras planicosta (golden pyrite ammonite)", "41", "~$20"],
        ["Under $25", "Hemipristis serra tooth (snaggletooth)", "250", "~$22"],
        ["Under $25", "Otodus obliquus tooth (early megalodon lineage)", "585", "~$24"],
        ["$25–50", "Elrathia kingii (complete Cambrian trilobite)", "142", "~$26"],
        ["$25–50", "Perisphinctes ammonite", "137", "~$30"],
        ["$25–50", "Otodus megalodon tooth (small teeth set this median)", "480", "~$35"],
        ["$25–50", "Cleoniceras ammonite (polished, iridescent)", "540", "~$36"],
        ["$25–50", "Triceratops tooth", "273", "~$37"],
        ["$50–100", "Phacops trilobite (big compound eyes)", "270", "~$60"],
        ["$50–100", "Crotalocephalus trilobite", "153", "~$62"],
        ["$50–100", "Spinosaurus tooth", "4,299", "~$71"],
        ["$50–100", "Douvilleiceras ammonite", "220", "~$75"],
        ["$50–100", "Hollardops mesocristata trilobite", "126", "~$75"],
      ],
    },
    photos: [
      { group: "trilobite", slug: "elrathia-kingii", caption: "Elrathia kingii — complete, Cambrian and affordable: the classic first trilobite." },
      { group: "ammonite", slug: "promicroceras-planicosta", caption: "Promicroceras planicosta — small ammonite in golden pyrite, the under-$25 showpiece." },
      { group: "ammonite", slug: "perisphinctes-sp", caption: "Perisphinctes — the cheapest large ammonite by the centimetre." },
    ],
    faq: [
      {
        q: "If I buy only one first fossil, which should it be?",
        a: "For most people, a complete Elrathia kingii trilobite (typical asking price about $26 in our 2026-12-26 snapshot): it is a whole animal, over 500 million years old, recognisable at a glance and almost never faked. If you prefer a spiral, a polished Cleoniceras ammonite (about $36 typical) is the equivalent safe pick.",
      },
      {
        q: "Does 'typical' mean that is what I will pay?",
        a: "No. Typical is the median asking price among sampled listings in the 2026-12-26 snapshot — half the sampled listings asked at or below it, half above — and asking prices are not completed-sale prices. Size, completeness and restoration move individual specimens well away from the median, and shipping and import tax are extra.",
      },
      {
        q: "Why is a megalodon tooth in the under-$50 tier?",
        a: "Because small, worn and fragmentary megalodon teeth dominate the 480 listings in the snapshot and pull the median asking price to about $35. Large, complete crowns cost far more. The tier buys a genuine megalodon tooth, honestly sized — not a trophy specimen.",
      },
    ],
    related: [
      "what-to-ask-ebay-fossil-seller",
      "shark-tooth-identification-chart",
      "types-of-ammonites",
    ],
  },
];
