/**
 * ArchiveBanner — homepage top banner (2026-12-08, visual refresh).
 * Replaces AmmoniteBanner (2026-11-28): the site is no longer ammonites-only.
 * The claim is the species count — it must always equal the live total across
 * the five groups (4,110 taxa now: 1,130 ammonites + 1,169 trilobites + 1,599
 * brachiopods + 80 shark tooth taxa + 132 dinosaurs & Mesozoic marine reptiles). Update the numbers here, in FossilIdHub and in page.tsx
 * metadata whenever a new volume lands (see docs/id-classification.md).
 *
 * Layout: eyebrow + headline, then three equal category boxes (one to four
 * representative photos each, no species-name captions), then a red
 * do-not-copy notice. The identification hub follows directly below.
 * Photos are real fossil specimens, no AIGC: Stephanoceras humphriesianum
 * (Jurassic ammonite, Wikimedia Commons open access); Palaeolenus douvillei,
 * Yunnanocephalus yunnanensis, Elrathia kingii and Olenellus thompsoni
 * (Cambrian trilobites, four specimens composed into a single image with
 * uniform heights, object-fit contain so every specimen stays complete and
 * uncropped);
 * Atrypa reticularis and Atrypa desquamata (brachiopods, shown side by side)
 * from the Deep Time Studio archive. Headline is an h2: the ID hub below
 * keeps the page's single h1. Style matches the dark-navy homepage look
 * (bg #0f172a, text #e2e8f0 / #94a3b8, teal #4ecdc4).
 */

type BannerImage = {
  src: string;
  alt: string;
  fit: "cover" | "contain";
};

type BannerBox = {
  href: string;
  images: BannerImage[];
  count: string;
  title: string;
  desc: string;
};

const BOXES: BannerBox[] = [
  {
    href: "/archive/ammonites",
    images: [
      {
        src: "https://upload.wikimedia.org/wikipedia/commons/0/05/S._humphriesianum_-_Clatcombe_Dorset.jpg",
        alt: "Stephanoceras humphriesianum, a Jurassic ammonite",
        fit: "cover",
      },
    ],
    count: "1,130 species",
    title: "Ammonites",
    desc: "Coiled and straight shells, Devonian to Cretaceous.",
  },
  {
    href: "/archive/trilobites",
    images: [
      {
        src: "/banners/trilobites-quad.webp",
        alt: "Four Cambrian trilobites: Palaeolenus douvillei, Yunnanocephalus yunnanensis, Elrathia kingii and Olenellus thompsoni",
        fit: "contain",
      },
    ],
    count: "1,169 species",
    title: "Trilobites",
    desc: "Segmented bodies, Cambrian to Permian.",
  },
  {
    href: "/archive/brachiopods",
    images: [
      {
        src: "/brachiopods/atrypa-reticularis/01.webp",
        alt: "Atrypa reticularis, a brachiopod",
        fit: "cover",
      },
      {
        src: "/brachiopods/atrypa-desquamata/01.webp",
        alt: "Atrypa desquamata, a brachiopod",
        fit: "cover",
      },
    ],
    count: "1,599 species",
    title: "Brachiopods",
    desc: "Two-valved fan-shaped shells.",
  },
  {
    href: "/archive/shark-teeth",
    images: [
      {
        src: "/images/shark-teeth/otodus-megalodon/01.webp",
        alt: "Otodus megalodon fossil shark tooth",
        fit: "cover",
      },
    ],
    count: "80 taxa · 332 photos",
    title: "Fossil Shark Teeth",
    desc: "Megalodon to mako, with specimen photos.",
  },
  {
    href: "/archive/dinosaurs",
    images: [
      {
        src: "/images/dinosaurs/spinosaurus/cover.webp",
        alt: "Spinosaurus restoration with fossil tooth",
        fit: "cover",
      },
    ],
    count: "132 taxa",
    title: "Dinosaurs",
    desc: "T. rex to mosasaurs, restorations and fossil teeth.",
  },
];

export default function ArchiveBanner() {
  return (
    <section
      className="archive-banner"
      aria-label="The largest visual fossil database on the web: 4,110 taxa"
      style={{
        background: "#0f172a",
        borderBottom: "1px solid rgba(148, 163, 184, 0.15)",
        padding: "28px 20px 24px",
      }}
    >
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <p
          style={{
            color: "#4ecdc4",
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            margin: "0 0 12px",
          }}
        >
          Deep Time Studio &middot; Visual Fossil Database
        </p>
        <h2
          style={{
            margin: "0 0 20px",
            fontSize: 28,
            lineHeight: 1.25,
            color: "#e2e8f0",
            letterSpacing: "-0.01em",
          }}
        >
          The largest visual fossil database on the web &mdash; 4,110 taxa
          with real specimen photos
        </h2>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          {BOXES.map((b) => (
            <a
              key={b.href}
              href={b.href}
              style={{
                flex: "1 1 240px",
                display: "block",
                textDecoration: "none",
                border: "1px solid rgba(148, 163, 184, 0.15)",
                borderRadius: 12,
                overflow: "hidden",
                background: "#1e293b",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.35)",
              }}
            >
              {b.images.length === 1 ? (
                /* eslint-disable-next-line @next/next/no-img-element */
                <img
                  src={b.images[0].src}
                  alt={b.images[0].alt}
                  loading="lazy"
                  decoding="async"
                  style={{
                    display: "block",
                    width: "100%",
                    height: 150,
                    objectFit: b.images[0].fit,
                  }}
                />
              ) : (
                <div
                  style={{
                    display: "flex",
                    gap: 2,
                    height: 150,
                    background: "#1e293b",
                  }}
                >
                  {b.images.map((im) => (
                    <span
                      key={im.src}
                      style={{
                        display: "block",
                        flex: "1 1 0",
                        minWidth: 0,
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={im.src}
                        alt={im.alt}
                        loading="lazy"
                        decoding="async"
                        style={{
                          display: "block",
                          width: "100%",
                          height: 150,
                          objectFit: im.fit,
                        }}
                      />
                    </span>
                  ))}
                </div>
              )}
              <span
                style={{
                  display: "block",
                  padding: "14px 16px 16px",
                }}
              >
                <span
                  style={{
                    display: "block",
                    fontSize: 20,
                    fontWeight: 700,
                    color: "#e2e8f0",
                    lineHeight: 1.2,
                  }}
                >
                  {b.count}
                </span>
                <span
                  style={{
                    display: "block",
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#e2e8f0",
                    marginTop: 2,
                  }}
                >
                  {b.title}
                </span>
                <span
                  style={{
                    display: "block",
                    fontSize: 13,
                    color: "#94a3b8",
                    marginTop: 4,
                    lineHeight: 1.45,
                  }}
                >
                  {b.desc}
                </span>
              </span>
            </a>
          ))}
        </div>

        <p
          style={{
            margin: "16px 0 0",
            fontSize: 13,
            fontWeight: 600,
            color: "#f87171",
          }}
        >
          Please do not copy or reuse the specimen photos on this site &mdash;
          all images are protected.
        </p>
      </div>
    </section>
  );
}
