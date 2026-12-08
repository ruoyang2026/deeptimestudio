/**
 * ArchiveBanner — homepage top banner (2026-12-08).
 * Replaces AmmoniteBanner (2026-11-28): the site is no longer ammonites-only.
 * The claim is the species count — it must always equal the live total across
 * the three groups (2,606 now: 1,094 ammonites + 913 trilobites + 599
 * brachiopods). Update the numbers here, in FossilIdHub and in page.tsx
 * metadata whenever a new volume lands (see docs/id-classification.md).
 *
 * Photos are the archive's own covers (local webp) plus Wikimedia Commons
 * URLs for ammonites — real fossil specimens, no AIGC. Left to right:
 * Stephanoceras humphriesianum (Jurassic ammonite), Elrathia kingii
 * (Cambrian trilobite), Ceratites nodosus (Triassic ammonite), Composita
 * globularis (Carboniferous brachiopod), Redlichia chinensis (Cambrian
 * trilobite). Photos: Wikimedia Commons (open access) & Deep Time Studio
 * archive. Headline is an h2: the ID hub below keeps the page's single h1.
 * Style matches the dark-navy homepage look (bg #0f172a, text #e2e8f0 /
 * #94a3b8, teal #4ecdc4, CTA coral #e85d75).
 */

const PHOTOS = [
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/0/05/S._humphriesianum_-_Clatcombe_Dorset.jpg",
    alt: "Stephanoceras humphriesianum, a Jurassic ammonite",
    name: "Stephanoceras humphriesianum",
  },
  {
    src: "/trilobites/elrathia-kingii/01.webp",
    alt: "Elrathia kingii, a Cambrian trilobite",
    name: "Elrathia kingii",
  },
  {
    src: "https://upload.wikimedia.org/wikipedia/commons/4/40/Ceratites_nodosus_MHNT.PAL.CEP.2001.105.jpg",
    alt: "Ceratites nodosus, a Triassic ammonite",
    name: "Ceratites nodosus",
  },
  {
    src: "/brachiopods/composita-globularis/01.webp",
    alt: "Composita globularis, a Carboniferous brachiopod",
    name: "Composita globularis",
  },
  {
    src: "/trilobites/redlichia-chinensis/01.webp",
    alt: "Redlichia chinensis, a Cambrian trilobite",
    name: "Redlichia chinensis",
  },
];

export default function ArchiveBanner() {
  return (
    <section
      className="archive-banner"
      aria-label="The largest visual fossil database on the web: 2,606 species"
      style={{
        background: "#0f172a",
        borderBottom: "1px solid rgba(148, 163, 184, 0.15)",
        padding: "28px 20px 32px",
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
            margin: "0 0 8px",
            fontSize: 28,
            lineHeight: 1.25,
            color: "#e2e8f0",
            letterSpacing: "-0.01em",
          }}
        >
          The largest visual fossil database on the web &mdash; 2,606 species
          with real specimen photos
        </h2>
        <p style={{ margin: "0 0 20px", fontSize: 16, color: "#94a3b8" }}>
          1,094 ammonites &middot; 913 trilobites &middot; 599 brachiopods.
          Every species documented with real fossil photos, geological age and
          where it has been found. Free to browse.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 10,
          }}
        >
          {PHOTOS.map((p) => (
            <div
              key={p.name}
              style={{
                flex: "1 1 180px",
                border: "1px solid rgba(148, 163, 184, 0.15)",
                borderRadius: 12,
                overflow: "hidden",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.35)",
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={p.src}
                alt={p.alt}
                loading="lazy"
                decoding="async"
                style={{
                  display: "block",
                  width: "100%",
                  height: 170,
                  objectFit: "cover",
                }}
              />
            </div>
          ))}
        </div>
        <p style={{ margin: "10px 0 0", fontSize: 12, color: "#64748b" }}>
          Left to right: <i>Stephanoceras humphriesianum</i> &middot;{" "}
          <i>Elrathia kingii</i> &middot; <i>Ceratites nodosus</i> &middot;{" "}
          <i>Composita globularis</i> &middot; <i>Redlichia chinensis</i>{" "}
          &mdash; real fossil specimens. Photos: Wikimedia Commons (open
          access) &amp; Deep Time Studio archive.
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            gap: 16,
            marginTop: 20,
          }}
        >
          <a
            href="/archive"
            style={{
              display: "inline-block",
              padding: "13px 24px",
              borderRadius: 999,
              fontSize: 15,
              fontWeight: 700,
              background: "#e85d75",
              color: "#fff",
            }}
          >
            Browse all 2,606 species
          </a>
          <a
            href="#fossil-id"
            style={{
              display: "inline-block",
              padding: "13px 24px",
              borderRadius: 999,
              fontSize: 15,
              fontWeight: 700,
              border: "1px solid rgba(78, 205, 196, 0.5)",
              color: "#4ecdc4",
            }}
          >
            Identify your fossil ↓
          </a>
          <p style={{ margin: 0, fontSize: 12, color: "#64748b" }}>
            Free to browse &middot; No sign-up &middot; Brachiopod archive
            growing to 799 species soon
          </p>
        </div>
      </div>
    </section>
  );
}
