import Link from "next/link";
import SiteShell from "../../components/SiteShell";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { GUIDES, getGuide, type GuidePhoto } from "../../../lib/guides";
import { SITE_URL, SITE_NAME } from "../../../lib/site";
import {
  getBySlug as getTrilobite,
  getCover as trilobiteCover,
  imgSrc as trilobiteImg,
  speciesImageAlt as trilobiteAlt,
} from "../../../lib/trilobites";
import {
  getBySlug as getAmmonite,
  getCover as ammoniteCover,
  imgSrc as ammoniteImg,
  speciesImageAlt as ammoniteAlt,
} from "../../../lib/ammonites";
import {
  getBySlug as getBrachiopod,
  getCover as brachiopodCover,
  imgSrc as brachiopodImg,
  speciesImageAlt as brachiopodAlt,
} from "../../../lib/brachiopods";

export const revalidate = false;

const GUIDE_LINKS: Record<string, { href: string; label: string }[]> = {
  "spinosaurus-tooth-price": [
    { href: "/dinosaurs/spinosaurus", label: "Spinosaurus — photos, price & teeth for sale" },
    { href: "/dinosaurs/tyrannosaurus", label: "Tyrannosaurus — photos, price & teeth for sale" },
    { href: "/tools/price-checker", label: "Fossil Price Checker" },
  ],
  "dinosaur-tooth-price-guide": [
    { href: "/archive/dinosaurs", label: "All 132 dinosaur & marine reptile taxa" },
    { href: "/tools/best-picker", label: "Best Picker — dinosaur teeth picks" },
    { href: "/tools/price-checker", label: "Fossil Price Checker" },
  ],
  "megalodon-tooth-worth-by-size": [
    { href: "/shark-teeth/otodus-megalodon", label: "Otodus megalodon — photos & teeth for sale" },
    { href: "/tools/price-checker", label: "Fossil Price Checker" },
  ],
  "megalodon-vs-great-white-vs-angustidens": [
    { href: "/shark-teeth/otodus-megalodon", label: "Otodus megalodon species page" },
    { href: "/shark-teeth/otodus-angustidens", label: "Otodus angustidens tooth — ID, photos & price" },
    { href: "/shark-teeth/otodus-chubutensis", label: "Carcharodon chubutensis tooth — photos & price" },
    { href: "/shark-teeth/cosmopolitodus-hastalis", label: "Extinct mako shark tooth (hastalis) — ID & price" },
    { href: "/tools/best-picker", label: "Best Picker — shark teeth picks" },
  ],
  "ammonite-vs-nautilus": [
    { href: "/archive/ammonites", label: "Ammonite archive — 1,130 species with photos" },
    { href: "/identify", label: "Identify your fossil free" },
    { href: "/ammonites/baculites-grandis", label: "Baculites grandis — the straight ammonite" },
    { href: "/tools/best-picker", label: "Best Picker — ammonite picks & prices" },
  ],
  "types-of-trilobites": [
    { href: "/archive/trilobites", label: "Trilobite archive — 1,169 species" },
    { href: "/tools/best-picker", label: "Best Picker — trilobite picks" },
  ],
  "shark-tooth-identification-chart": [
    { href: "/archive/shark-teeth", label: "Shark teeth archive — 80 taxa with photos" },
    { href: "/shark-teeth/otodus-megalodon", label: "Otodus megalodon — photos & teeth for sale" },
    { href: "/shark-teeth/otodus-angustidens", label: "Otodus angustidens tooth — ID, photos & price" },
    { href: "/shark-teeth/otodus-obliquus", label: "Otodus obliquus — photos & price" },
    { href: "/shark-teeth/cosmopolitodus-hastalis", label: "Extinct mako shark tooth (hastalis) — ID & price" },
  ],
  "types-of-ammonites": [
    { href: "/archive/ammonites", label: "Ammonite archive — 1,130 species with photos" },
    { href: "/ammonites/baculites-grandis", label: "Baculites grandis — the straight ammonite" },
    { href: "/tools/best-picker", label: "Best Picker — ammonite picks & prices" },
  ],
  "best-first-fossil-under-25-50-100": [
    { href: "/tools/best-picker", label: "Best Picker — fossil picks by budget" },
    { href: "/tools/price-checker", label: "Fossil Price Checker" },
  ],
  "what-to-ask-ebay-fossil-seller": [
    { href: "/tools/best-picker", label: "Best Picker — vetted fossil picks" },
    { href: "/tools/price-checker", label: "Fossil Price Checker" },
    { href: "/tools/rarity-radar", label: "Rarity Radar" },
  ],
};

export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const g = getGuide(params.slug);
  if (!g) return {};
  return {
    title: `${g.metaTitle ?? g.title} | ${SITE_NAME}`,
    description: g.metaDescription ?? g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    openGraph: {
      type: "article",
      title: g.metaTitle ?? g.title,
      description: g.metaDescription ?? g.description,
      url: `${SITE_URL}/guides/${g.slug}`,
      siteName: SITE_NAME,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: g.metaTitle ?? g.title,
      description: g.metaDescription ?? g.description,
    },
  };
}

function resolvePhoto(p: GuidePhoto): { src: string; href: string; name: string; alt: string } | null {
  if (p.group === "trilobite") {
    const t = getTrilobite(p.slug);
    if (!t) return null;
    const cover = trilobiteCover(t) || t.images[0]?.file;
    return cover
      ? { src: trilobiteImg(cover), href: `/species/${t.slug}`, name: t.scientific_name, alt: trilobiteAlt(t.scientific_name, t.age, t.distribution) }
      : null;
  }
  if (p.group === "ammonite") {
    const t = getAmmonite(p.slug);
    if (!t) return null;
    const cover = ammoniteCover(t) || t.images[0]?.file;
    return cover
      ? { src: ammoniteImg(cover), href: `/ammonites/${t.slug}`, name: t.scientific_name, alt: ammoniteAlt(t.scientific_name, t.age, t.distribution) }
      : null;
  }
  const t = getBrachiopod(p.slug);
  if (!t) return null;
  const cover = brachiopodCover(t) || t.images[0]?.file;
  return cover
    ? { src: brachiopodImg(cover), href: `/brachiopods/${t.slug}`, name: t.scientific_name, alt: brachiopodAlt(t.scientific_name, t.age, t.distribution) }
    : null;
}

/**
 * Original schematic for the ammonite-vs-nautilus guide (308 GSC
 * impressions, 1 click — the page needs a visual answer above the
 * table). Drawn, not photographed: the archive holds no nautilus
 * specimen, so a labelled diagram is the honest comparison.
 */
function AmmoniteNautilusDiagram() {
  const panels = [
    {
      title: "Ammonite",
      note: "Frilly, fern-like suture lines; flat coil, ribs common; extinct ~66 Ma",
      art: (
        <>
          <circle cx="70" cy="70" r="52" fill="none" strokeWidth="3" />
          <circle cx="70" cy="70" r="34" fill="none" strokeWidth="2" />
          <circle cx="70" cy="70" r="17" fill="none" strokeWidth="2" />
          <path d="M70 18 l6 10 l-9 4 l10 6 l-8 7 l9 5" fill="none" strokeWidth="2.5" />
          <path d="M118 52 l-12 3 l6 8 l-12 2 l7 8" fill="none" strokeWidth="2.5" />
          <path d="M104 108 l-10-7 l-3 10 l-9-6" fill="none" strokeWidth="2.5" />
        </>
      ),
    },
    {
      title: "Nautilus",
      note: "Simple, smoothly curved chamber walls; rounder inflated shell; alive today",
      art: (
        <>
          <circle cx="70" cy="70" r="52" fill="none" strokeWidth="3" />
          <circle cx="70" cy="70" r="34" fill="none" strokeWidth="2" />
          <circle cx="70" cy="70" r="17" fill="none" strokeWidth="2" />
          <path d="M70 18 Q84 36 70 53" fill="none" strokeWidth="2.5" />
          <path d="M122 70 Q104 84 87 70" fill="none" strokeWidth="2.5" />
          <path d="M70 122 Q56 104 70 87" fill="none" strokeWidth="2.5" />
        </>
      ),
    },
    {
      title: "Snail",
      note: "No chambers at all; single tube coiling into a raised, asymmetric spire",
      art: (
        <>
          <ellipse cx="70" cy="98" rx="46" ry="30" fill="none" strokeWidth="3" />
          <ellipse cx="76" cy="68" rx="34" ry="22" fill="none" strokeWidth="2.5" />
          <ellipse cx="82" cy="46" rx="23" ry="15" fill="none" strokeWidth="2" />
          <ellipse cx="87" cy="31" rx="13" ry="9" fill="none" strokeWidth="2" />
        </>
      ),
    },
  ];
  return (
    <section aria-label="Ammonite vs nautilus vs snail diagram">
      <h2>Ammonite vs nautilus vs snail, side by side</h2>
      <div className="guide__photos">
        {panels.map((p) => (
          <figure key={p.title} className="guide__photo">
            <svg
              viewBox="0 0 140 140"
              role="img"
              aria-label={`${p.title} shell diagram: ${p.note}`}
              style={{ width: "100%", height: "auto", stroke: "var(--accent-secondary)" }}
            >
              {p.art}
            </svg>
            <figcaption>
              <strong>{p.title}.</strong> {p.note}.
            </figcaption>
          </figure>
        ))}
      </div>
      <p>
        Schematic, not to scale. The decisive check is the suture line where
        a chamber wall meets the outer shell: frilly and fern-like means
        ammonite, a simple smooth curve means nautilus, and no chambers at
        all means snail. Compare your specimen with the{" "}
        <Link href="/archive/ammonites">1,130 ammonite species</Link> in the
        archive, or run it through the{" "}
        <Link href="/identify">free identification guide</Link>.
      </p>
    </section>
  );
}

export default function GuidePage({ params }: { params: { slug: string } }) {
  const g = getGuide(params.slug);
  if (!g) notFound();
  const pageUrl = `${SITE_URL}/guides/${g.slug}`;
  const photos = g.photos
    .map((p) => ({ ...p, resolved: resolvePhoto(p) }))
    .filter((p) => p.resolved !== null);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": pageUrl,
    url: pageUrl,
    headline: g.title,
    description: g.description,
    isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: g.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE_URL}/guides` },
      { "@type": "ListItem", position: 3, name: g.title, item: pageUrl },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <SiteShell>
      <main className="page-shell guide">
        <nav className="tri-breadcrumb">
          <Link href="/">Home</Link>
          <span className="tri-breadcrumb__sep">/</span>
          <Link href="/guides">Guides</Link>
          <span className="tri-breadcrumb__sep">/</span>
          <span>{g.title}</span>
        </nav>

        <p className="guide__kicker">Fossil identification guide</p>
        <h1 className="guide__title">{g.title}</h1>
        <p className="guide__answer">{g.answer}</p>

        {photos.length > 0 ? (
          <section className="guide__photos" aria-label="Specimen photos">
            {photos.map((p) => (
              <figure key={`${p.group}-${p.slug}`} className="guide__photo">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.resolved!.src} alt={p.resolved!.alt} loading="lazy" />
                <figcaption>
                  {p.caption}{" "}
                  <Link href={p.resolved!.href}>View species →</Link>
                </figcaption>
              </figure>
            ))}
          </section>
        ) : null}

        {g.slug === "ammonite-vs-nautilus" ? <AmmoniteNautilusDiagram /> : null}

        {g.table ? (
          <>
            <h2>{g.table.caption}</h2>
            <div className="guide__table-wrap">
              <table className="guide__table">
                <thead>
                  <tr>
                    {g.table.headers.map((h) => (
                      <th key={h}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {g.table.rows.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) => (
                        <td key={j}>{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : null}

        {g.sections.map((s) => (
          <section key={s.heading}>
            <h2>{s.heading}</h2>
            {s.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            {s.list ? (
              <ul>
                {s.list.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}

        <section className="species-cta" aria-label="Identify your fossil">
          <h2 className="species-cta__title">Identify your fossil free</h2>
          <p className="species-cta__copy">
            Answer three quick questions and compare your find with 3,898
            species with real specimen photos — ammonites, trilobites and
            brachiopods. No sign-up, no photo upload, no limit.
          </p>
          <Link
            href="/identify"
            className="species-cta__btn"
            data-umami-event="guide_to_identify"
            data-umami-event-guide={g.slug}
          >
            Identify your fossil →
          </Link>
        </section>

        <h2>Frequently asked questions</h2>
        <dl className="guide__faq">
          {g.faq.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>

                {GUIDE_LINKS[g.slug] ? (
          <nav className="guide__related" aria-label="Species and tools">
            <h2>Species pages &amp; shopping tools</h2>
            <ul>
              {GUIDE_LINKS[g.slug].map((l) => (
                <li key={l.href}>
                  <Link href={l.href}>{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}

        <nav className="guide__related" aria-label="Related guides">
          <h2>Related guides</h2>
          <ul>
            {g.related.map((slug) => {
              const r = getGuide(slug);
              return r ? (
                <li key={slug}>
                  <Link href={`/guides/${r.slug}`}>{r.title}</Link>
                </li>
              ) : null;
            })}
          </ul>
        </nav>

        <p className="guide__source">
          Species counts and specimen photos: Deep Time Studio visual fossil
          database (4,110 taxa). Occurrence and age data in the
          identification guide draw on the Paleobiology Database (PBDB),
          CC BY 4.0.
        </p>
      </main>
      </SiteShell>
    </>
  );
}
