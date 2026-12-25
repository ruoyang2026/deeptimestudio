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
import SpeciesEbayCta from "../../components/SpeciesEbayCta";
import { speciesDescription, shoppingTail } from "../../../lib/speciesSeo";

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
  const description = describe(t);
  const ogImage = { url: t.cover, alt: sharkImageAlt(t) };
  return {
    title: `${t.scientific_name}${t.common_name ? ` (${t.common_name})` : ""} — Photos, Price & Fossils for Sale | Deep Time Studio`,
    description,
    alternates: { canonical: `/shark-teeth/${t.slug}` },
    openGraph: {
      type: "article",
      title: `${t.scientific_name} Shark Tooth Fossil`,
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

  const related = [
    ...sharkTeeth.filter((s) => s.slug !== t.slug && s.genus === t.genus),
    ...sharkTeeth.filter((s) => s.slug !== t.slug && s.genus !== t.genus && s.tier === t.tier),
  ]
    .slice(0, 6)
    .map((s) => ({ slug: s.slug, name: s.scientific_name }));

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
        name: sharkImageAlt(t),
        caption: `Photo ${i + 1} · ${img.attribution} · ${img.license}`,
        credit: img.attribution,
        license: img.license,
        sourceUrl: img.page_url,
      })
    ),
    about: { "@type": "Taxon", name: t.scientific_name, parentTaxon: t.genus },
    temporalCoverage: t.age,
    isPartOf: { "@type": "WebSite", name: "Deep Time Studio", url: SITE_URL },
  };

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
                alt={sharkImageAlt(t)}
                loading={i === 0 ? "eager" : "lazy"}
                referrerPolicy="no-referrer"
              />
              <figcaption>
                Photo {i + 1} · {img.attribution} · {img.license} · {img.source}
                {img.note ? ` · ${img.note}` : ""} ·{" "}
                <a href={img.page_url} target="_blank" rel="noopener noreferrer">
                  Source
                </a>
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

        <p className="tri-footer">
          Age and occurrence data from the Paleobiology Database (CC BY 4.0).
          Photographs are license-clean (public domain, CC0, CC BY or CC
          BY-SA) and credited per image above; follow the source link for the
          full license text.
        </p>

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
