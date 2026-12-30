import type { Guide } from "./guides";

/**
 * Additional guides (2026-12-28). Price figures come from this site's eBay
 * listing snapshot of 2026-12-26 (exact-name queries; "typical" = median
 * asking price among listings found, not a record of completed sales).
 * Snapshots are refreshed weekly, so counts and medians will drift.
 */
export const GUIDES_EXTRA: Guide[] = [
  {
    slug: "spinosaurus-tooth-price",
    title: "Spinosaurus Tooth Price: Why $35 vs a T. rex Tooth at $20,000",
    description:
      "A Spinosaurus tooth can cost less than a pizza while a large T. rex tooth is listed in five figures. The gap is mostly supply: thousands of Spinosaurus teeth are listed at any time, far fewer Tyrannosaurus teeth — and size, completeness and locality do the rest.",
    metaTitle: "Spinosaurus Tooth Price vs T. rex Tooth: Why the Huge Gap?",
    metaDescription:
      "Spinosaurus tooth price explained with listing data: 4,299 listed at a ~$71 median asking price vs 257 Tyrannosaurus teeth at ~$404. Supply, size and locality, not fame, set the price.",
    answer:
      "Supply sets the floor. In our eBay snapshot of 2026-12-26 (exact-name queries, median asking price), 4,299 Spinosaurus teeth were listed with a typical asking price of about $71, while only 257 Tyrannosaurus teeth were listed with a typical asking price of about $404 — and the highest asking price in that sample was $11,999.99. Small, worn Spinosaurus teeth commonly sit in a roughly $35 band, while a large, complete T. rex tooth can be listed in the $20,000 order of magnitude. Those two numbers describe opposite ends of two very different markets, not two comparable teeth.",
    sections: [
      {
        heading: "Thousands of Spinosaurus teeth, hundreds of T. rex teeth",
        paragraphs: [
          "Spinosaurus teeth come overwhelmingly from the Kem Kem beds of Morocco, a commercial fossil deposit worked at scale for decades. The animal also shed and replaced its teeth through life, like other theropods, so isolated teeth accumulated in large numbers. The result is a deep, competitive market: with over four thousand listings in a single snapshot, sellers of ordinary teeth compete on price, and the median asking price stays low.",
          "Tyrannosaurus teeth come mainly from the Hell Creek and Lance formations of North America, where collecting is slower, much land is private or restricted, and complete large teeth are genuinely scarce. A few hundred listings, many of them small fragments or shed crowns, is a thin market — and thin markets price the best pieces by what one motivated buyer will pay, not by a going rate.",
          "The same pattern shows in other theropods from the same snapshot: Carcharodontosaurus, another Kem Kem predator, had 526 listings at a typical asking price of about $220; Suchomimus 117 at about $90; Majungasaurus from Madagascar 110 at about $63. Where teeth are plentiful and commercially collected, prices stay modest even for famous animals.",
        ],
      },
      {
        heading: "What the $35 and $20,000 figures really mean",
        paragraphs: [
          "The roughly $35 figure is the common band for a small, worn or incomplete Spinosaurus tooth — a real fossil, but one of thousands like it. It is not the price of a large, complete, well-preserved Spinosaurus crown, which costs substantially more. The roughly $20,000 figure is the order of magnitude of asking prices for the largest, most complete T. rex teeth; our snapshot's highest Tyrannosaurus asking price was $11,999.99, and asking prices are not completed-sale prices. Neither number is a valuation of any individual tooth, and this site does not appraise specimens.",
          "Comparing the two headline numbers is therefore misleading twice over: it compares a common small tooth with a trophy large one, and it compares a deep market with a thin one. Compare like with like — similar size, completeness and condition — and the gap narrows, though Tyrannosaurus still carries a scarcity and fame premium.",
        ],
      },
      {
        heading: "Size, completeness and locality move the price within a species",
        paragraphs: [],
        list: [
          "Size: tooth price rises steeply with crown length. A 1-inch Spinosaurus tooth and a 3-inch one are different products; the same is true, more dramatically, for T. rex.",
          "Completeness: an intact tip, full enamel, visible serrations and a preserved root all add value. Repaired breaks and rebuilt tips subtract it — if disclosed. Ask what has been restored before comparing prices.",
          "Locality and provenance: Kem Kem (Morocco) teeth are abundant and usually sold with formation-level locality only. Hell Creek material with documented locality is scarcer, and documented provenance supports higher prices. Export and collecting rules also differ by country and land status, which affects supply.",
          "Identification honesty: isolated theropod teeth are often sold under a genus name on the basis of shape and locality alone. A tooth labelled Spinosaurus from Kem Kem is a reasonable attribution; certainty about an isolated tooth is rarer than listings imply, and prices should reflect that.",
        ],
      },
      {
        heading: "How to use these numbers",
        paragraphs: [
          "Treat the typical figure as a median asking price from one dated snapshot, refreshed weekly on this site — a sense of the market's centre, not a promise of what any tooth will sell for. Before buying, compare several listings of similar size and condition, ask for back and matrix photos and a restoration disclosure, and remember that a price far below the typical band for the claimed size and species is a reason to ask more questions, not automatically a bargain.",
        ],
      },
    ],
    table: {
      caption:
        "Theropod tooth listings, eBay snapshot 2026-12-26 (exact-name queries; typical = median asking price)",
      headers: ["Tooth", "Listed", "Typical asking price"],
      rows: [
        ["Spinosaurus", "4,299", "~$71"],
        ["Carcharodontosaurus", "526", "~$220"],
        ["Tyrannosaurus", "257", "~$404 (highest asking in sample: $11,999.99)"],
        ["Suchomimus", "117", "~$90"],
        ["Majungasaurus", "110", "~$63"],
      ],
    },
    photos: [],
    faq: [
      {
        q: "Why is a Spinosaurus tooth so cheap if Spinosaurus is famous?",
        a: "Because fame does not create scarcity. Kem Kem deposits in Morocco yield Spinosaurus teeth in large numbers, the animal shed teeth throughout life, and thousands are listed at once — 4,299 in our 2026-12-26 snapshot. Abundant supply keeps the median asking price near $71, with small worn teeth commonly around $35.",
      },
      {
        q: "Is a $20,000 T. rex tooth really worth that?",
        a: "That figure is the asking-price order of magnitude for the largest, most complete Tyrannosaurus teeth, not a typical price: the median asking price in our snapshot was about $404 across 257 listings, and the highest asking price we sampled was $11,999.99. Asking prices are not sale prices, and no page can appraise an individual tooth from a description.",
      },
      {
        q: "What should I check before buying a dinosaur tooth?",
        a: "Size measured against a scale in the photo, completeness of tip and enamel, any repair or restoration, the stated locality and formation, and shipping and return terms. Compare several similar listings against the typical asking price for the species before deciding.",
      },
    ],
    related: [
      "dinosaur-tooth-price-guide",
      "what-to-ask-ebay-fossil-seller",
      "how-much-is-my-fossil-worth",
    ],
  },
  {
    slug: "dinosaur-tooth-price-guide",
    title: "Dinosaur Tooth Price Guide by Species",
    description:
      "Typical asking prices and listing counts for 16 sampled dinosaur and marine-reptile tooth groups, from Spinosaurus at about $71 to Tyrannosaurus at about $404, from this site's weekly eBay snapshot.",
    metaTitle: "Dinosaur Tooth Price Guide by Species: Typical Asking Prices",
    metaDescription:
      "Dinosaur tooth prices by species from a dated eBay snapshot (2026-12-26): listed counts and median asking prices for 16 groups, Spinosaurus ~$71, T. rex ~$404, Triceratops ~$37.",
    answer:
      "In our eBay snapshot of 2026-12-26 (exact-name queries; typical = median asking price, not completed sales), the most listed dinosaur tooth was Spinosaurus with 4,299 listings at a typical asking price of about $71, while Tyrannosaurus had only 257 listings at about $404. Common herbivore teeth such as Triceratops (273 listed, about $37) and hadrosaur (118 listed, about $35) sit at the affordable end. The full 16-group table is below; groups we do not sample are not in it, and the snapshot is refreshed weekly.",
    sections: [
      {
        heading: "How to read this table",
        paragraphs: [
          "Listed is the number of listings our exact-name query found on 2026-12-26; typical is the median asking price among them. A median mixes small fragments with large complete crowns, so it describes the centre of the market, not the price of a good specimen. A large, complete tooth of any species here will be listed well above its typical figure, and a worn fragment well below it.",
          "Two honesty notes. First, some rows overlap as search terms: 'mosasaur' (771 listed, typical about $16) and 'mosasaurus' (754 listed, about $35) largely find the same pool of marine-reptile teeth under different labels, so the rows must not be added together. Second, the Globidens typical of about $5 and Pliosaurus typical of about $10 are probably dragged down by mislabelled cheap teeth in those searches; treat those two medians as unreliable until sampling improves. Several rows — mosasaurs, Pliosaurus, Globidens, Prognathodon and the fish Enchodus — are marine reptiles or fish sold alongside dinosaur teeth, not dinosaurs themselves.",
        ],
      },
      {
        heading: "Why prices differ so much by species",
        paragraphs: [],
        list: [
          "Supply: commercially worked deposits (Kem Kem in Morocco for Spinosaurus and Carcharodontosaurus; phosphate deposits for mosasaur and Enchodus teeth) flood the market and hold medians down.",
          "Scarcity plus fame: Tyrannosaurus combines restricted North American supply with unmatched demand, giving it the highest typical price in the table despite a modest listing count.",
          "Tooth size and replacement: animals that shed many small teeth (hadrosaurs, Triceratops, sauropods) leave abundant small crowns; large theropod crowns are fewer and priced by size.",
          "Condition spread: within every row, completeness, enamel, serrations, root preservation and restoration move an individual tooth far from the median in either direction.",
        ],
      },
      {
        heading: "What is not in the table",
        paragraphs: [
          "Only the 16 groups we sample weekly appear here. Many dinosaur taxa sold as teeth — and most rare theropods — are not sampled, so absence from the table says nothing about their price. For an unsampled species, compare current listings of similar size and condition directly, and ask the seller for back photos, restoration disclosure and locality before treating any asking price as a market rate.",
        ],
      },
    ],
    table: {
      caption:
        "Dinosaur and marine-reptile tooth listings, eBay snapshot 2026-12-26 (exact-name queries; typical = median asking price; refreshed weekly)",
      headers: ["Group", "Listed", "Typical asking price"],
      rows: [
        ["Spinosaurus", "4,299", "~$71"],
        ["Mosasaur (search term)", "771", "~$16"],
        ["Mosasaurus (search term)", "754", "~$35"],
        ["Carcharodontosaurus", "526", "~$220"],
        ["Pliosaurus*", "421", "~$10"],
        ["Enchodus (fish)", "381", "~$12"],
        ["Triceratops", "273", "~$37"],
        ["Tyrannosaurus", "257", "~$404"],
        ["Globidens*", "231", "~$5"],
        ["Sauropod", "170", "~$90"],
        ["Prognathodon", "129", "~$59"],
        ["Hadrosaur", "118", "~$35"],
        ["Suchomimus", "117", "~$90"],
        ["Majungasaurus", "110", "~$63"],
        ["Edmontosaurus", "100", "~$40"],
        ["Afrovenator", "79", "~$130"],
      ],
    },
    photos: [],
    faq: [
      {
        q: "What is the cheapest dinosaur tooth to buy?",
        a: "Among sampled groups, small Spinosaurus, Triceratops and hadrosaur teeth have low typical asking prices (about $71, $37 and $35 medians in our 2026-12-26 snapshot), and small worn examples list below those medians. The very lowest medians in the table, Globidens and Pliosaurus, are probably distorted by mislabelled cheap teeth and should not be relied on.",
      },
      {
        q: "Are these prices what teeth actually sell for?",
        a: "No. Typical here is the median asking price in a dated listing snapshot, refreshed weekly. Completed-sale prices can be lower (or, for exceptional pieces, higher), and an individual tooth's size and condition move it far from the median.",
      },
      {
        q: "Why is my species not in the table?",
        a: "We sample 16 groups weekly; unsampled taxa are simply not measured yet. Their absence is not a price signal. Compare similar current listings directly and check size, completeness and restoration before judging an asking price.",
      },
    ],
    related: [
      "spinosaurus-tooth-price",
      "megalodon-tooth-worth-by-size",
      "what-to-ask-ebay-fossil-seller",
    ],
  },
  {
    slug: "megalodon-tooth-worth-by-size",
    title: "Megalodon Tooth Worth by Size: What Size Does to Price",
    description:
      "Megalodon tooth value climbs steeply with size and condition, but the median listing is a small tooth: 480 listed at a typical asking price of about $35 in our 2026-12-26 snapshot. How the size bands work, honestly labelled.",
    metaTitle: "Megalodon Tooth Worth by Size: Price Bands Explained",
    metaDescription:
      "How much is a megalodon tooth worth by size? Median asking price ~$35 across 480 listings (2026-12-26 snapshot), with price climbing steeply past 4 inches. Size-band logic, honestly labelled.",
    answer:
      "Most megalodon teeth listed for sale are small, and the market centre reflects that: in our eBay snapshot of 2026-12-26, 480 megalodon teeth were listed under the exact name Otodus megalodon with a typical (median) asking price of about $35 — a figure pulled down by large numbers of small teeth and fragments. Price then climbs steeply with size and completeness: teeth under 2 inches are the affordable entry point, 3–4 inch teeth are the collector mainstream, and complete teeth over 5 inches are trophy pieces listed at many times the median. The size bands below are market-observation tiers, not per-band medians measured by this site; our weekly sampling is still accumulating the data to publish measured bands.",
    sections: [
      {
        heading: "The anchor: a $35 median that is mostly small teeth",
        paragraphs: [
          "A median asking price of about $35 across 480 listings does not mean a good 4-inch megalodon tooth costs $35. It means half the listings found were small teeth, worn teeth, fragments or posterior teeth priced at or below that level. Megalodon shed teeth throughout a long life and its remains are widespread in Miocene and Pliocene marine deposits, so small teeth are genuinely abundant. Any honest size guide has to start from that anchor and then explain the climb, rather than quoting a single 'megalodon price'.",
        ],
      },
      {
        heading: "Size bands: how the tiers behave",
        paragraphs: [
          "The tiers in the table describe relative position, not measured medians. We deliberately do not publish precise per-band prices until our weekly snapshot has accumulated enough size-labelled listings to measure them; invented precision would mislead. What is consistent across the market is the shape of the curve: each additional inch, especially past 4 inches, costs disproportionately more, because large complete crowns are far rarer than small ones — most big teeth are chipped, worn or root-damaged.",
        ],
        list: [
          "Under 2 inches: the entry tier. Abundant, often worn or from the back of the jaw; this tier dominates listing counts and sets the low median.",
          "2–3 inches: the first step up. Recognisably 'a megalodon tooth' for display, still plentiful, priced by enamel and serration quality.",
          "3–4 inches: the collector mainstream. Complete crowns with sharp serrations and intact roots command clear premiums over the median.",
          "4–5 inches: scarce in good condition. Price becomes sensitive to small defects; locality and colour start to matter.",
          "Over 5 inches: trophy tier. Complete, undamaged examples are rare, thinly traded, and listed at many times the overall median; asking prices here are individual negotiations, not a going rate.",
        ],
      },
      {
        heading: "Condition can outweigh an inch of size",
        paragraphs: [],
        list: [
          "Serrations: crisp, complete serrations along both edges are a major value factor; feeding wear and chips reduce it.",
          "Enamel and tip: glossy intact enamel and an unbroken tip beat a larger tooth with peeling enamel.",
          "Root and bourlette: a complete root with the dark bourlette band intact is prized; repaired or rebuilt roots should be disclosed.",
          "Locality and colour: teeth from certain deposits carry distinctive colours that some collectors pay for; documented locality supports price.",
          "Restoration: filled chips and rebuilt tips are common in large teeth. Undisclosed restoration is the main buying risk at the top end — ask directly.",
        ],
      },
    ],
    table: {
      caption:
        "Megalodon tooth size tiers (market-observation tiers, not measured per-band medians; overall anchor: 480 listed, typical asking price ~$35, eBay snapshot 2026-12-26)",
      headers: ["Size (slant height)", "Market position", "What drives price in this tier"],
      rows: [
        ["Under 2 in", "Entry tier; dominates listings", "Abundance; wear and position in jaw"],
        ["2–3 in", "Step up from entry", "Enamel, serrations, completeness"],
        ["3–4 in", "Collector mainstream", "Complete crown, sharp serrations, intact root"],
        ["4–5 in", "Scarce in good condition", "Small defects, locality, colour"],
        ["Over 5 in", "Trophy tier; thinly traded", "Rarity of complete examples; individual negotiation"],
      ],
    },
    photos: [],
    faq: [
      {
        q: "How much is a 5-inch megalodon tooth worth?",
        a: "There is no measured going rate we can honestly quote: complete teeth over 5 inches are rare and thinly traded, and asking prices vary widely with condition. They list at many times the roughly $35 overall median asking price from our 2026-12-26 snapshot. Compare current listings of similar size and condition, and ask about restoration before judging any single price.",
      },
      {
        q: "Why do some megalodon teeth cost only a few dollars?",
        a: "Because small, worn and fragmentary megalodon teeth are abundant — the animal shed teeth throughout its life and its fossils are widespread. Those listings dominate counts and pull the median asking price down to about $35, well below the price of a large complete crown.",
      },
      {
        q: "How is megalodon tooth size measured?",
        a: "Usually as slant height: the longest diagonal from the tip to the far corner of the root. Slant height reads larger than vertical height, so check which measurement a listing uses before comparing sizes or prices.",
      },
    ],
    related: [
      "megalodon-vs-great-white-vs-angustidens",
      "dinosaur-tooth-price-guide",
      "what-to-ask-ebay-fossil-seller",
    ],
  },
  {
    slug: "megalodon-vs-great-white-vs-angustidens",
    title: "Megalodon vs Great White vs Angustidens Teeth",
    description:
      "Three big serrated shark teeth compared: extinct megalodon and angustidens, which are collectable fossils, and the living great white, whose teeth are trade-restricted. Age, size, serrations, root and typical asking price.",
    metaTitle: "Megalodon vs Great White vs Angustidens Tooth: Key Differences",
    metaDescription:
      "Megalodon, great white and angustidens teeth side by side: age, size, serrations, root shape and typical asking price — and why great white teeth are restricted.",
    answer:
      "Megalodon (Otodus megalodon, roughly 23–3.6 million years ago) and angustidens (Otodus angustidens, roughly 33–22 million years ago) are extinct sharks whose fossil teeth are widely collected: in our eBay snapshot of 2026-12-26, 480 megalodon teeth were listed at a typical asking price of about $35 and 80 angustidens teeth at about $45. The great white is a living species listed in CITES Appendix II, so international trade in its teeth is regulated and permit-controlled; this site does not recommend buying great white teeth. Visually, angustidens usually carries small side cusplets beside the main crown, megalodon does not, and great white teeth are smaller and thinner-rooted than either fossil.",
    sections: [
      {
        heading: "Telling the three teeth apart",
        paragraphs: [],
        list: [
          "Side cusplets: angustidens, the older relative, typically has a small cusplet on each side of the main crown — a leftover of its ancestry. Megalodon lost the cusplets; a big serrated tooth with clean shoulders is megalodon-shaped. Great white teeth also lack cusplets.",
          "Serrations: all three are serrated cutting teeth. Megalodon serrations are coarse and regular; angustidens serrations are similar but the crown is narrower; great white serrations are finer relative to a smaller crown.",
          "Root and bourlette: megalodon and angustidens have thick, heavy roots with a distinct dark band (bourlette) between root and enamel. Great white roots are flatter and thinner, without the same massive build.",
          "Size: megalodon crowns reach over 5 inches in slant height in exceptional cases; angustidens is smaller, commonly up to about 3 inches; great white teeth rarely exceed about 2.5 inches. A serrated tooth well over 3 inches is not a great white.",
        ],
      },
      {
        heading: "Prices, and the great white exception",
        paragraphs: [
          "Fossil teeth of both extinct species are legal, ordinary collectables in most markets, and their medians are close: about $35 typical asking price for megalodon (480 listed) and about $45 for angustidens (80 listed) in our 2026-12-26 snapshot, both medians dominated by small teeth. A related extinct mako, hastalis, sat nearby at 69 listed and about $48 typical — recognisable by its smooth, unserrated blade. As with all teeth here, large complete crowns list far above these medians.",
          "Great white teeth are different in kind, not just price. The species is alive, protected in many jurisdictions, and listed in CITES Appendix II, which regulates international commercial trade through permits. Rules vary by country and by whether a tooth is fossil or modern, and mislabelled teeth are common. Because of that legal complexity, this site does not recommend buying great white teeth and does not link to listings for them; the fossil alternatives above give collectors the same display appeal without the compliance risk.",
        ],
      },
    ],
    table: {
      caption:
        "Megalodon vs angustidens vs great white teeth (prices: eBay snapshot 2026-12-26, typical = median asking price)",
      headers: ["Feature", "Megalodon", "Angustidens", "Great white"],
      rows: [
        ["Age", "~23–3.6 million years ago (Miocene–Pliocene)", "~33–22 million years ago (Oligocene–early Miocene)", "Living species"],
        ["Typical crown size", "Commonly 2–4 in; exceptional teeth over 5 in", "Commonly 1.5–3 in", "Rarely over ~2.5 in"],
        ["Serrations", "Coarse, regular", "Coarse; narrower crown", "Finer, on a smaller crown"],
        ["Side cusplets", "Absent", "Usually present", "Absent"],
        ["Root", "Thick and heavy, with bourlette", "Thick, with bourlette", "Flatter and thinner"],
        ["Market", "480 listed, typical ~$35", "80 listed, typical ~$45", "CITES Appendix II; trade regulated — not recommended"],
      ],
    },
    photos: [],
    faq: [
      {
        q: "Is a megalodon tooth just a big great white tooth?",
        a: "No. Megalodon belongs to the extinct Otodus lineage, closer to mako sharks than to the great white, and its teeth are much larger with heavier roots and a bourlette band. The resemblance is convergent cutting-tooth design, not close kinship.",
      },
      {
        q: "How do I know if my tooth is angustidens or megalodon?",
        a: "Look for side cusplets: small points flanking the main crown indicate angustidens, while megalodon shoulders are clean. Angustidens is also older and generally smaller. Worn teeth can lose cusplets, so locality and age of the deposit help confirm.",
      },
      {
        q: "Can I legally buy a great white shark tooth?",
        a: "It depends on your country and the tooth's origin: the great white is CITES Appendix II, so international trade is permit-regulated, and many jurisdictions restrict domestic sale of parts from living protected sharks. Because rules vary and mislabelling is common, we do not recommend buying great white teeth; fossil megalodon and angustidens teeth are the uncomplicated alternative.",
      },
    ],
    related: [
      "megalodon-tooth-worth-by-size",
      "dinosaur-tooth-price-guide",
      "what-to-ask-ebay-fossil-seller",
    ],
  },
  {
    slug: "types-of-trilobites",
    title: "Types of Trilobites: 12 Orders and 1,169 Species",
    description:
      "The main types of trilobites by order — Asaphida, Phacopida, Redlichiida and nine more — with each order's hallmark features, representative genera, age range and how many of our archive's 1,169 species it holds.",
    metaTitle: "Types of Trilobites: 12 Orders, Features and Examples",
    metaDescription:
      "Types of trilobites explained by order: Asaphida (221 species in our archive), Corynexochida, Phacopida, Agnostida and more — hallmarks, representative genera and ages for all 1,169 archived species.",
    answer:
      "Trilobites are classified into orders, and our photo archive's 1,169 species span 12 named orders plus a residue of uncertain placement. The largest groups in the archive are Asaphida (221 species), Corynexochida (170), Phacopida (169), Agnostida (139), Ptychopariida (129) and Redlichiida (124); the smallest are Trinucleida (22) and Harpetida (4). The orders differ in eye type, body shape, spines and age, from the earliest Cambrian Redlichiida to the last Proetida, which survived until the end-Permian extinction about 252 million years ago.",
    sections: [
      {
        heading: "The big six orders in our archive",
        paragraphs: [],
        list: [
          "Asaphida (221 species): large, smooth, often flat trilobites with a big tail shield; includes Isotelus and Asaphus. Ordovician-centred, Cambrian to Silurian.",
          "Corynexochida (170 species): a varied Cambrian group with a distinctive forward-expanding glabella; includes Olenoides of the Burgess Shale. Cambrian to Devonian, mostly Cambrian.",
          "Phacopida (169 species): the classic collector trilobites with big compound eyes — Phacops with its lens-covered eyes, Calymene, and the spiny Moroccan Devonian forms. Ordovician to Devonian.",
          "Agnostida (139 species): tiny, blind, almost featureless trilobites with head and tail shields of equal size, such as Agnostus; possibly not true trilobites, but archived with them. Cambrian to Ordovician.",
          "Ptychopariida (129 species): the generalised Cambrian form — oval body, moderate eyes — including Elrathia kingii, the most familiar starter trilobite. Cambrian to Ordovician.",
          "Redlichiida (124 species): among the earliest trilobites, with a long head shield and crescent-shaped eyes, such as Redlichia; the signature trilobites of early Cambrian seas. Cambrian.",
        ],
      },
      {
        heading: "The smaller orders",
        paragraphs: [],
        list: [
          "Proetida (39 species): small, smooth, conservative trilobites such as Proetus — and the great survivors, the last trilobites alive in the Permian. Ordovician to Permian.",
          "Lichida (35 species): heavily ornamented, spiny trilobites such as Lichas, with a bulging, subdivided glabella. Ordovician to Devonian.",
          "Odontopleurida (28 species): the spiniest trilobites, fringed with long spines around the body margin, such as Kettneraspis. Ordovician to Devonian.",
          "Olenida (23 species): thin-shelled trilobites of low-oxygen sea floors, such as Olenus, often preserved flattened in dark shales. Cambrian to Ordovician.",
          "Trinucleida (22 species): blind trilobites with a wide, pitted fringe around the head shield, such as Cryptolithus. Ordovician to Silurian.",
          "Harpetida (4 species in our archive): a horseshoe-shaped pitted fringe around the head, as in Harpes; distinctive but poorly represented in our collection so far. Ordovician to Devonian.",
          "Order uncertain (66 species): archived species whose order-level placement is unresolved in our sources. They are counted honestly as uncertain rather than forced into an order, which is why 12 named orders plus this group make 13 rows in the table.",
        ],
      },
      {
        heading: "Using orders to identify a trilobite",
        paragraphs: [
          "Order-level features — eye size and type, fringe, spines, head-to-tail proportions — are visible even in fragments and narrow a find quickly. A tiny blind trilobite with equal head and tail points to Agnostida; a wide pitted fringe points to Trinucleida or Harpetida; big lens-covered eyes point to Phacopida. From there, our free identification guide and the 1,169 species pages, each with specimen photos and recorded age and distribution, take the comparison to genus and species level.",
        ],
      },
    ],
    table: {
      caption: "Trilobite orders in this archive (1,169 species total)",
      headers: ["Order", "Species in archive", "Hallmark", "Age range"],
      rows: [
        ["Asaphida", "221", "Large, smooth, big tail shield (Isotelus)", "Cambrian–Silurian"],
        ["Corynexochida", "170", "Forward-expanding glabella (Olenoides)", "Cambrian–Devonian"],
        ["Phacopida", "169", "Large compound eyes (Phacops, Calymene)", "Ordovician–Devonian"],
        ["Agnostida", "139", "Tiny, blind, equal head and tail (Agnostus)", "Cambrian–Ordovician"],
        ["Ptychopariida", "129", "Generalised oval form (Elrathia)", "Cambrian–Ordovician"],
        ["Redlichiida", "124", "Earliest trilobites, crescent eyes (Redlichia)", "Cambrian"],
        ["Order uncertain", "66", "Placement unresolved in our sources", "Various"],
        ["Proetida", "39", "Small, smooth; last survivors (Proetus)", "Ordovician–Permian"],
        ["Lichida", "35", "Ornamented and spiny (Lichas)", "Ordovician–Devonian"],
        ["Odontopleurida", "28", "Long marginal spines (Kettneraspis)", "Ordovician–Devonian"],
        ["Olenida", "23", "Thin-shelled, dark shales (Olenus)", "Cambrian–Ordovician"],
        ["Trinucleida", "22", "Blind, pitted head fringe (Cryptolithus)", "Ordovician–Silurian"],
        ["Harpetida", "4", "Horseshoe-shaped fringe (Harpes)", "Ordovician–Devonian"],
      ],
    },
    photos: [
      { group: "trilobite", slug: "elrathia-kingii", caption: "Elrathia kingii — Ptychopariida, the generalised Cambrian form." },
      { group: "trilobite", slug: "calymene-blumenbachii", caption: "Calymene blumenbachii — Phacopida, with large compound eyes." },
      { group: "trilobite", slug: "comura-bultyncki", caption: "Comura bultyncki — a spiny Devonian phacopid from Morocco." },
    ],
    faq: [
      {
        q: "How many types of trilobites are there?",
        a: "More than 20,000 species have been described, grouped into orders. Our photo archive covers 1,169 species across 12 named orders plus 66 species of uncertain placement, led by Asaphida with 221 species.",
      },
      {
        q: "Which trilobite order lived longest?",
        a: "Proetida. Proetids appeared in the Ordovician and were the only trilobites to survive into the Permian, lasting until the end-Permian extinction about 252 million years ago — long after the other orders had disappeared.",
      },
      {
        q: "Are agnostids really trilobites?",
        a: "It is debated. Agnostida are tiny, blind and highly simplified, and some researchers place them outside true trilobites. They are traditionally classified and collected with trilobites, and our archive keeps them there, labelled as their own order.",
      },
    ],
    related: ["are-trilobites-rare", "real-vs-fake-trilobite", "ammonite-trilobite-brachiopod"],
  },
  {
    slug: "what-to-ask-ebay-fossil-seller",
    title: "What to Ask an eBay Fossil Seller: 7 Photos and Questions",
    description:
      "Before buying a fossil on eBay, ask for back and matrix photos, a restoration disclosure, locality and formation, a scale reference, shipping and tax terms, and the return policy. The pre-buy checklist fossil buyers actually use.",
    metaTitle: "What to Ask an eBay Fossil Seller: 7 Pre-Buy Checks",
    metaDescription:
      "Buying a fossil on eBay? Ask for back/matrix photos, restoration disclosure, locality, scale, shipping and returns first. A 7-point pre-buy checklist from real buyer concerns.",
    answer:
      "Before bidding or buying, ask the seller for seven things: a photo of the back, a photo showing the matrix or base, a direct statement of any repair or restoration, the locality and geological formation, a size reference in the photo, the full shipping and import-tax cost to your country, and the return policy if the specimen differs from its description. These are the checks experienced fossil buyers raise again and again — they do not judge authenticity for you, but they surface the information a listing photo alone hides.",
    sections: [
      {
        heading: "The 7 photos and questions",
        paragraphs: [],
        list: [
          "1. Back photo: 'Can you add a photo of the back/underside?' Repairs, filler, glued joins and a rebuilt root or tip are far more visible from behind. A seller who will not show the back is telling you something.",
          "2. Matrix photo: 'Can I see the specimen in or on its matrix, from the side?' How a fossil sits in its rock shows preparation quality, whether parts are composited onto foreign matrix, and how much of the specimen is actually present.",
          "3. Restoration disclosure: 'What percentage is original fossil, and what has been repaired, filled or rebuilt?' Restoration is normal in fossil preparation; undisclosed restoration is the problem. Get the answer in writing in the message thread.",
          "4. Locality and formation: 'Where was it collected, and from which formation?' Locality supports the identification, the age, and the legality of sale and export. 'Morocco' or 'USA' alone is weak; a formation name is a good sign.",
          "5. Size reference: 'Can you photograph it next to a ruler or coin, and confirm the measurement method?' Teeth especially are measured differently (slant height vs vertical height). Confirm the number before comparing prices.",
          "6. Shipping and taxes: 'What is the total delivered cost to my country, including import tax?' International fossil purchases regularly surprise buyers with customs charges, and some material cannot legally be exported from its country of origin at all.",
          "7. Returns: 'If it arrives different from the description, can I return it, and who pays return shipping?' A clear return policy is the safety net for every other check on this list.",
        ],
      },
      {
        heading: "Why these checks work",
        paragraphs: [
          "None of these questions requires expertise to ask, and together they test the three things that determine whether a purchase goes well: what the specimen actually is (back, matrix, restoration, locality), what it actually costs (size for price comparison, delivered total), and what happens if it is not as described (returns). Buyers discussing fossil purchases return to the same frustrations — listings with a single glamour photo, no back view, no restoration statement, and prices that cannot be compared because size and condition are unclear. This checklist is built directly from those complaints.",
          "What this page deliberately does not do is judge whether a specific fossil is genuine. Authenticity cannot be settled from a checklist or a photo alone, and anyone who promises otherwise is overselling. What the checklist does is make the seller put the relevant facts on record before money changes hands, which is where buyers actually have leverage.",
        ],
      },
      {
        heading: "Comparing the price once you have answers",
        paragraphs: [
          "With size, condition and restoration known, compare the asking price against the market centre for that species: our weekly eBay snapshot publishes listing counts and typical (median) asking prices for sampled groups — for example Spinosaurus teeth at about $71 typical across 4,299 listings and megalodon teeth at about $35 across 480 (snapshot of 2026-12-26). A price far below typical for the claimed size and condition deserves more questions, not faster bidding.",
        ],
      },
    ],
    table: {
      caption: "Pre-buy checklist: 7 things to ask an eBay fossil seller",
      headers: ["Ask for", "What it reveals"],
      rows: [
        ["Back / underside photo", "Repairs, filler, glued joins, rebuilt parts"],
        ["Matrix / side photo", "Preparation quality, compositing, how much is present"],
        ["Restoration disclosure", "Percentage original vs repaired or rebuilt"],
        ["Locality and formation", "Identification support, age, export legality"],
        ["Scale photo + measurement method", "True size for honest price comparison"],
        ["Delivered cost incl. import tax", "The real total, and whether export is allowed"],
        ["Return policy", "Your recourse if it differs from the description"],
      ],
    },
    photos: [
      { group: "trilobite", slug: "comura-bultyncki", caption: "Comura bultyncki — for spiny trilobites, ask for back and matrix photos and a restoration statement." },
      { group: "ammonite", slug: "dactylioceras-commune", caption: "Dactylioceras commune — ask how the ammonite sits in its matrix and whether the shell is complete." },
    ],
    faq: [
      {
        q: "What if the seller refuses to add photos?",
        a: "Treat the refusal as information. Reputable fossil sellers expect back, matrix and scale photos and usually already provide them. If a seller will not show the back or state what is restored, buying a comparable specimen from a seller who will is usually the better decision.",
      },
      {
        q: "Is restored material a deal-breaker?",
        a: "Not necessarily — disclosed repair and preparation are normal, and many fine specimens have some. The deal-breaker is undisclosed restoration priced as untouched. That is why the disclosure question, answered in writing, matters more than the restoration itself.",
      },
      {
        q: "Can these questions guarantee a fossil is genuine?",
        a: "No, and no checklist can. These questions surface facts — condition, restoration, locality, size, total cost, returns — before you pay, and put the seller's answers on record. Judging authenticity of a specific specimen needs hands-on examination or expert review, which a listing cannot provide.",
      },
    ],
    related: [
      "spinosaurus-tooth-price",
      "dinosaur-tooth-price-guide",
      "real-vs-fake-trilobite",
    ],
  },
];
