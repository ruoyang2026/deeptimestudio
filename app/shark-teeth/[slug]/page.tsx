import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getSharkBySlug,
  getSharkPrevNext,
  sharkImageAlt,
  sharkTeeth,
  SITE_URL,
  SITE_NAME,
  type SharkTaxon,
} from "../../../lib/sharkTeeth";
import { SpeciesAnswer, SpeciesNextStep, RelatedSpecies } from "../../components/SpeciesCta";
import { imageObject } from "../../../lib/imageSchema";
import { IMAGE_LICENSE, IMAGE_SOURCE } from "../../../lib/imageCredit";
import SpeciesEbayCta from "../../components/SpeciesEbayCta";
import {
  speciesDescription,
  shoppingTail,
  SPECIES_SEO_OVERRIDES,
} from "../../../lib/speciesSeo";
import { sampledPrice, SNAPSHOT_DATE } from "../../../lib/toolsDemo";
import SpeciesFaq from "../../components/SpeciesFaq";
import { speciesFaq } from "../../../lib/speciesFaq";
import { pickRelated } from "../../../lib/relatedSpecies";

export const revalidate = false;

/**
 * Shark-tooth query-cluster pages (GSC 2026-12-28): the three taxa
 * already earning impressions for "extinct mako shark" / "hastalis",
 * "otodus angustidens" / "angustiden shark" and
 * "carcharodon chubutensis". Each gets an ID + price section built
 * only from its own record and the weekly eBay snapshot, plus FAQ
 * schema. Identification notes describe the taxon, never judge a
 * specific listing's authenticity.
 */
const CLUSTER: Record<
  string,
  {
    heading: string;
    idNotes: string[];
    faq: { q: string; a: string }[];
    compare: { href: string; label: string }[];
  }
> = {
  "cosmopolitodus-hastalis": {
    heading: "Extinct mako shark tooth: hastalis identification and price",
    idNotes: [
      "Cosmopolitodus hastalis is the extinct broad-tooth mako, still sold under its older names Isurus hastalis and Carcharodon hastalis — all three labels in a listing mean this species.",
      "The quick test against a great white tooth is the edge: hastalis has a smooth, unserrated cutting blade, while great white (and megalodon) teeth are serrated. Against the living shortfin mako, hastalis crowns are broader and flatter.",
      "Our archive records it from the Thanetian to the Chibanian, with 244 PBDB occurrence records — one of the most widely recorded fossil shark teeth, which is why complete crowns stay collectable but affordable.",
    ],
    faq: [
      {
        q: "What is an extinct mako shark tooth?",
        a: "Usually Cosmopolitodus hastalis, the extinct broad-tooth mako, also labelled Isurus hastalis. Its fossil teeth have a broad, smooth-edged blade with no serrations, unlike great white or megalodon teeth.",
      },
      {
        q: "How much is a hastalis tooth worth?",
        a: "In our eBay snapshot of 2026-12-26, 69 hastalis teeth were listed at a typical (median) asking price of about $48. Large, complete crowns list well above that median; small or worn teeth below it. Asking prices are not sold prices.",
      },
      {
        q: "Hastalis vs great white tooth — how do I tell?",
        a: "Check the cutting edge: hastalis is smooth, great white is serrated. Hastalis is also an extinct species, so its fossil teeth carry none of the CITES trade restrictions that apply to great white teeth.",
      },
    ],
    compare: [
      { href: "/shark-teeth/otodus-angustidens", label: "Otodus angustidens — the serrated Oligocene giant" },
      { href: "/shark-teeth/otodus-chubutensis", label: "Otodus chubutensis (Carcharodon chubutensis)" },
      { href: "/guides/megalodon-vs-great-white-vs-angustidens", label: "Megalodon vs great white vs angustidens teeth" },
    ],
  },
  "otodus-angustidens": {
    heading: "Otodus angustidens tooth: identification and price",
    idNotes: [
      "Otodus angustidens (older label Carcharocles angustidens; often searched with the spelling \"angustiden\") is the serrated Otodus that precedes megalodon in the same lineage.",
      "The diagnostic feature is the pair of small side cusplets flanking the main crown — megalodon lost them, so a big serrated tooth with clean shoulders is megalodon-shaped, while cusplets point to angustidens. Worn teeth can lose cusplets, so check both shoulders and the root.",
      "Our archive records it from the Ypresian to the Messinian, with 45 PBDB occurrence records. It is far less commonly listed than megalodon, which keeps typical prices close despite the smaller crown.",
    ],
    faq: [
      {
        q: "How do I identify an Otodus angustidens tooth?",
        a: "Look for small side cusplets beside the main serrated crown, a thick root and a dark bourlette band between root and enamel. Megalodon teeth lack the cusplets; great white teeth are smaller with flatter, thinner roots.",
      },
      {
        q: "How much is an angustidens tooth worth?",
        a: "In our eBay snapshot of 2026-12-26, 80 angustidens teeth were listed at a typical (median) asking price of about $45 — close to megalodon's ~$35 median across 480 listings, because angustidens is scarcer. Large complete crowns list far above the median.",
      },
      {
        q: "Is angustidens older than megalodon?",
        a: "Yes. Angustidens sits earlier in the Otodus lineage; our archive records it from the Ypresian to the Messinian, before megalodon's Danian–Chibanian range in the same database. The side cusplets are the visible leftover of that ancestry.",
      },
    ],
    compare: [
      { href: "/shark-teeth/otodus-chubutensis", label: "Otodus chubutensis — the next step toward megalodon" },
      { href: "/shark-teeth/cosmopolitodus-hastalis", label: "Extinct mako (hastalis) — smooth-bladed alternative" },
      { href: "/guides/megalodon-vs-great-white-vs-angustidens", label: "Megalodon vs great white vs angustidens teeth" },
    ],
  },
  "otodus-chubutensis": {
    heading: "Carcharodon chubutensis tooth: identification and price",
    idNotes: [
      "Otodus chubutensis is still widely sold under its older name Carcharodon chubutensis (also Carcharocles chubutensis) — the same species under three labels, so search all of them before comparing prices.",
      "It sits between angustidens and megalodon in the Otodus lineage: serrated, thick-rooted teeth in which the side cusplets of angustidens shrink to small shoulders or disappear. That in-between morphology is exactly why worn specimens get mislabelled as either neighbour.",
      "Our archive records it from the Chattian to the Serravallian, with 26 PBDB occurrence records — the scarcest of the three cluster taxa here, and the least listed on eBay.",
    ],
    faq: [
      {
        q: "Is Carcharodon chubutensis the same as Otodus chubutensis?",
        a: "Yes. Carcharodon chubutensis and Carcharocles chubutensis are older names for the species now placed in Otodus as Otodus chubutensis. Listings use all three labels for the same fossil tooth.",
      },
      {
        q: "How much is a chubutensis tooth worth?",
        a: "In our eBay snapshot of 2026-12-26, 64 chubutensis teeth were listed at a typical (median) asking price of about $50. It is scarcer than megalodon (480 listed, ~$35 typical), so near-giant crowns hold their price; check size and completeness before comparing listings.",
      },
      {
        q: "Chubutensis vs megalodon — how do I tell?",
        a: "Chubutensis is the earlier, generally smaller form and may keep small shoulder cusplets inherited from angustidens; megalodon shoulders are clean and crowns reach larger sizes. On worn teeth the distinction blurs, so locality and deposit age matter.",
      },
    ],
    compare: [
      { href: "/shark-teeth/otodus-angustidens", label: "Otodus angustidens — cusplets still present" },
      { href: "/shark-teeth/cosmopolitodus-hastalis", label: "Extinct mako (hastalis) — smooth-bladed alternative" },
      { href: "/guides/megalodon-tooth-worth-by-size", label: "Megalodon tooth worth by size" },
    ],
  },
};

export const dynamicParams = false;

function describe(t: SharkTaxon): string {
  return speciesDescription({
    name: t.common_name ? `${t.scientific_name} (${t.common_name})` : t.scientific_name,
    groupLabel: "fossil shark tooth",
    distribution: t.distribution,
    extra: [
      t.age ? `Recorded ${t.age}` : "",
      t.synonyms.length ? `also sold as ${t.synonyms.join(", ")}` : "",
    ]
      .filter(Boolean)
      .join(", "),
    photoCount: t.images.length,
    tail: shoppingTail(t.slug, t.scientific_name, true),
  });
}

export function generateStaticParams() {
  return sharkTeeth.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const t = getSharkBySlug(params.slug);
  if (!t) return {};
  const override = SPECIES_SEO_OVERRIDES[t.slug];
  const description = override?.description ?? describe(t);
  const ogImage = { url: t.cover, alt: sharkImageAlt(t) };
  return {
    title:
      override?.title ??
      `${t.scientific_name}${t.common_name ? ` (${t.common_name})` : ""} — Photos, Price & Fossils for Sale | Deep Time Studio`,
    description,
    alternates: { canonical: `/shark-teeth/${t.slug}` },
    openGraph: {
      type: "article",
      title: override?.title ?? `${t.scientific_name} Shark Tooth Fossil`,
      description,
      url: `${SITE_URL}/shark-teeth/${t.slug}`,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${t.scientific_name} — Fossil Shark Tooth`,
      description,
      images: [ogImage.url],
    },
  };
}

export default function SharkToothPage({ params }: { params: { slug: string } }) {
  const t = getSharkBySlug(params.slug);
  if (!t) notFound();
  const { prev, next } = getSharkPrevNext(t.slug);
  const description = describe(t);
  const pageUrl = `${SITE_URL}/shark-teeth/${t.slug}`;

  const related = pickRelated(t, sharkTeeth).map((s) => ({
    slug: s.slug,
    name: s.scientific_name,
  }));

  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    "@id": pageUrl,
    url: pageUrl,
    name: `${t.scientific_name} — Fossil Shark Tooth`,
    description,
    image: t.images.map((img, i) =>
      imageObject({
        contentUrl: img.src.startsWith("http") ? img.src : `${SITE_URL}${img.src}`,
        name: sharkImageAlt(t, { index: i, total: t.images.length }),
        caption: `Photo ${i + 1} · ${img.attribution} — Source: ${IMAGE_SOURCE}. Licence: ${IMAGE_LICENSE}.`,
        credit: img.attribution,
        license: img.license,
        sourceUrl: img.page_url,
      })
    ),
    about: { "@type": "Taxon", name: t.scientific_name, parentTaxon: t.genus },
    temporalCoverage: t.age,
    isPartOf: { "@type": "WebSite", name: "Deep Time Studio", url: SITE_URL },
  };

  const cluster = CLUSTER[t.slug];
  const sampled = sampledPrice(t.slug, t.scientific_name);
  const faq = [
    ...(cluster?.faq ?? []),
    ...speciesFaq(
      {
        slug: t.slug,
        name: t.scientific_name,
        groupLabel: "fossil shark tooth",
        itemNoun: "tooth",
        age: t.age,
        ageMa: t.age_ma,
        distribution: t.distribution,
        diagnosis: t.diagnosis,
        photoCount: t.images.length,
        commonName: t.common_name,
        synonyms: t.synonyms,
        extant: t.extant,
        pbdbOccurrences: t.pbdb_occurrences,
      },
      cluster ? { omit: ["look", "worth"] } : undefined,
    ),
  ];

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Fossil Shark Teeth", item: `${SITE_URL}/archive/shark-teeth` },
      { "@type": "ListItem", position: 3, name: t.scientific_name, item: pageUrl },
    ],
  };

  const maText =
    t.age_ma[0] != null && t.age_ma[1] != null
      ? `${t.age_ma[0]} – ${t.age_ma[1]} Ma (PBDB first–last appearance)`
      : "";
  const rows: { label: string; value: string; full?: boolean }[] = [];
  if (t.common_name) rows.push({ label: "Common / dealer name", value: t.common_name });
  rows.push({ label: "Genus", value: t.genus });
  if (t.author) rows.push({ label: "Authority", value: t.author });
  rows.push({ label: "Status", value: t.extant ? "Extant species (fossil teeth recorded)" : "Extinct" });
  if (t.age) rows.push({ label: "Age (PBDB)", value: t.age });
  if (maText) rows.push({ label: "Age range", value: maText });
  if (t.pbdb_occurrences != null)
    rows.push({ label: "PBDB occurrence records", value: String(t.pbdb_occurrences) });
  rows.push({
    label: "Collecting tier",
    value:
      t.tier === 1
        ? "Tier 1 — core collecting taxon"
        : t.tier === 2
          ? "Tier 2 — collector layer"
          : "Tier 3 — specialist / look-alike layer",
  });
  if (t.synonyms.length)
    rows.push({ label: "Synonyms / dealer labels", value: t.synonyms.join(", "), full: true });
  rows.push({ label: "Diagnosis", value: t.diagnosis, full: true });
  rows.push({ label: "Main distribution", value: t.distribution, full: true });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <main className="page-shell tri-detail">
        <nav className="tri-breadcrumb">
          <Link href="/archive/shark-teeth">All shark teeth</Link>
          <span className="tri-breadcrumb__sep">/</span>
          <span>{t.genus}</span>
          <span className="tri-breadcrumb__sep">/</span>
          <span>{t.scientific_name}</span>
        </nav>

        <header className="tri-detail__hero">
          <div className="tri-detail__head">
            <div>
              <div className="tri-detail__order">{t.common_name || "Fossil shark tooth"}</div>
              <h1 className="tri-detail__title">{t.scientific_name}</h1>
              <p className="tri-detail__taxonomy">
                {t.author ? `${t.scientific_name} ${t.author} · ` : ""}
                {t.extant ? "Extant species, fossil teeth recorded" : "Extinct shark"}
                {t.age ? ` · ${t.age}` : ""}
              </p>
            </div>
            <div className="tri-detail__chips">
              {t.age ? <span className="tri-chip">{t.age}</span> : null}
              <span className="tri-chip">{t.images.length} specimen photos</span>
            </div>
          </div>
        </header>

        <SpeciesAnswer
          name={t.scientific_name}
          group="shark"
          age={t.age}
          photoCount={t.images.length}
        />

        <SpeciesEbayCta slug={t.slug} name={t.scientific_name} group="shark" />

        <section className="tri-gallery">
          {t.images.map((img, i) => (
            <figure key={`photo-${i}`} className="tri-gallery__item">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={img.src}
                alt={sharkImageAlt(t, { index: i, total: t.images.length })}
                loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"}
              decoding="async"
                referrerPolicy="no-referrer"
              />
              <figcaption>
                Photo {i + 1} · {img.attribution} · Licence: {IMAGE_LICENSE} · Source: {IMAGE_SOURCE}
                {img.note ? ` · ${img.note}` : ""} ·{" "}
                <Link href="/image-licensing">Source</Link>
              </figcaption>
            </figure>
          ))}
        </section>

        <section className="tri-fields">
          {rows.map((row) => (
            <div key={row.label} className={`tri-field${row.full ? " tri-field--full" : ""}`}>
              <div className="tri-field__label">{row.label}</div>
              <div className="tri-field__value">{row.value}</div>
            </div>
          ))}
        </section>

        {cluster ? (
          <section className="guide" aria-label={`${t.scientific_name} identification and price`}>
            <h2>{cluster.heading}</h2>
            {cluster.idNotes.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
            {sampled ? (
              <p>
                Price check: {sampled.listed.toLocaleString()} {t.scientific_name}{" "}
                teeth were listed on eBay in our {SNAPSHOT_DATE ?? "latest"} snapshot
                at a typical (median) asking price of about $
                {sampled.typical.toLocaleString()}
                {sampled.low !== null
                  ? `, with verified fixed-price listings from $${sampled.low.toLocaleString()}`
                  : ""}
                . Medians are dominated by small teeth — compare size,
                completeness and restoration before treating any asking price
                as the market rate, and see the{" "}
                <Link href="/tools/price-checker">Fossil Price Checker</Link> for
                the weekly series.
              </p>
            ) : null}
            <nav className="related-links" aria-label="Compare related shark teeth">
              <h3 className="related-links__title">Compare the look-alikes</h3>
              <ul className="related-links__list">
                {cluster.compare.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          </section>
        ) : null}

        <p className="tri-footer">
          Age and occurrence data from the Paleobiology Database (CC BY 4.0).
          Photographs are license-clean (public domain, CC0, CC BY or CC
          BY-SA) and credited per image above; follow the source link for the
          full license text.
        </p>

        <SpeciesFaq name={t.scientific_name} faq={faq} />

        <RelatedSpecies items={related} basePath="/shark-teeth" heading="Related shark tooth taxa" />

        <SpeciesNextStep group="shark" />

        <nav className="tri-pager">
          {prev ? (
            <Link href={`/shark-teeth/${prev.slug}`} className="tri-pager__btn">
              ← {prev.scientific_name}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/shark-teeth/${next.slug}`} className="tri-pager__btn">
              {next.scientific_name} →
            </Link>
          ) : (
            <span />
          )}
        </nav>
      </main>
    </>
  );
}
