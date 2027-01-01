import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getBySlug,
  getPrevNext,
  getCover,
  isDrillable,
  topPeriod,
  speciesImageAlt,
  imgSrc,
  absImg,
  SITE_URL,
  SITE_NAME,
  ammonites,
  type Ammonite,
} from "../../../lib/ammonites";
import { SpeciesAnswer, SpeciesNextStep, RelatedSpecies } from "../../components/SpeciesCta";
import { imageObject } from "../../../lib/imageSchema";
import { scrubCaption } from "../../../lib/imageCredit";
import SpeciesEbayCta from "../../components/SpeciesEbayCta";
import { speciesDescription, shoppingTail, SPECIES_SEO_OVERRIDES } from "../../../lib/speciesSeo";
import SpeciesFaq from "../../components/SpeciesFaq";
import { speciesFaq } from "../../../lib/speciesFaq";
import { pickRelated } from "../../../lib/relatedSpecies";

export const revalidate = false;


export const dynamicParams = false;

function describeAmmonite(t: Ammonite): string {
  return speciesDescription({
    name: t.scientific_name,
    groupLabel: "ammonite",
    period: topPeriod(t.age),
    distribution: t.distribution,
    classification: t.classification,
    photoCount: t.images.length,
    tail: shoppingTail(t.slug, t.scientific_name),
  });
}

export function generateStaticParams() {
  return ammonites.filter((t) => isDrillable(t.slug)).map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const t = getBySlug(params.slug);
  if (!t) return {};
  const override = SPECIES_SEO_OVERRIDES[t.slug];
  const description = override?.description ?? describeAmmonite(t);
  const cover = getCover(t);
  const ogImage = cover
    ? { url: absImg(cover), alt: speciesImageAlt(t.scientific_name, t.age, t.distribution) }
    : { url: `${SITE_URL}/trilobite-shop-cover.webp`, alt: "Deep Time Studio — trilobite fossil photography" };
  return {
    title: override?.title ?? `${t.scientific_name} — Photos, Price & Fossils for Sale | Deep Time Studio`,
    description,
    alternates: { canonical: `/ammonites/${t.slug}` },
    openGraph: {
      type: "article",
      title: override?.title ?? `${t.scientific_name} — Photos, Price & Fossils for Sale | Deep Time Studio`,
      description,
      url: `${SITE_URL}/ammonites/${t.slug}`,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${t.scientific_name} — Ammonite Fossil`,
      description,
      images: [ogImage.url],
    },
  };
}

export default function AmmonitePage({ params }: { params: { slug: string } }) {
  const t = getBySlug(params.slug);
  if (!t || !isDrillable(t.slug)) notFound();
  const { prev, next } = getPrevNext(t.slug);
  const period = topPeriod(t.age);
  const ageText = t.age && !/^not verified$/i.test(t.age.trim()) ? t.age : "";
  const description = describeAmmonite(t);

  const relatedAll = ammonites
    .filter((s) => isDrillable(s.slug))
    .map((s) => ({ ...s, period: topPeriod(s.age) }));
  const related = pickRelated(
    relatedAll.find((s) => s.slug === t.slug)!,
    relatedAll,
  ).map((s) => ({ slug: s.slug, name: s.scientific_name }));

  const faq = speciesFaq({
    slug: t.slug,
    name: t.scientific_name,
    groupLabel: "ammonite",
    itemNoun: "fossil",
    age: ageText,
    distribution: t.distribution,
    classification: t.classification,
    diagnosis: t.diagnosis,
    photoCount: t.images.length,
  });

  const pageUrl = `${SITE_URL}/ammonites/${t.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    "@id": pageUrl,
    url: pageUrl,
    name: `${t.scientific_name} — Ammonite Fossil`,
    description,
    image: t.images.map((img, i) =>
      imageObject({
        contentUrl: absImg(img.file),
        name: speciesImageAlt(t.scientific_name, t.age, t.distribution, { index: i, total: t.images.length }),
        caption: `Photo ${i + 1} · ${scrubCaption(img.caption)}`,
      })
    ),
    about: {
      "@type": "Taxon",
      name: t.scientific_name,
      parentTaxon: t.order,
    },
    temporalCoverage: ageText || period,
    isPartOf: {
      "@type": "WebSite",
      name: "Deep Time Studio",
      url: SITE_URL,
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Ammonites",
        item: `${SITE_URL}/archive/ammonites`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: t.scientific_name,
        item: pageUrl,
      },
    ],
  };

  const rows: { label: string; value: string; full?: boolean }[] = [];
  if (t.classification) rows.push({ label: "Classification", value: t.classification, full: true });
  if (t.genus) rows.push({ label: "Genus", value: t.genus });
  if (t.genus_author) rows.push({ label: "Genus author", value: t.genus_author });
  if (t.genus_etymology) rows.push({ label: "Genus etymology", value: t.genus_etymology, full: true });
  if (t.species) rows.push({ label: "Species", value: t.species });
  if (t.species_author) rows.push({ label: "Species author", value: t.species_author });
  if (t.species_etymology) rows.push({ label: "Species etymology", value: t.species_etymology, full: true });
  if (ageText) rows.push({ label: "Age", value: ageText });
  if (t.distribution) rows.push({ label: "Distribution", value: t.distribution });
  if (t.synonyms) rows.push({ label: "Synonyms", value: t.synonyms, full: true });
  if (t.diagnosis) rows.push({ label: "Diagnosis", value: t.diagnosis, full: true });
  if (t.remarks) rows.push({ label: "Remarks", value: t.remarks, full: true });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <main className="page-shell tri-detail">
      <nav className="tri-breadcrumb">
        <Link href="/archive/ammonites">All ammonites</Link>
        <span className="tri-breadcrumb__sep">/</span>
        <span>{t.order}</span>
        <span className="tri-breadcrumb__sep">/</span>
        <span>{t.scientific_name}</span>
      </nav>

      <header className="tri-detail__hero">
        <div className="tri-detail__head">
          <div>
            <div className="tri-detail__order">{t.order}</div>
            <h1 className="tri-detail__title">{t.scientific_name}</h1>
            {t.classification ? (
              <p className="tri-detail__taxonomy">{t.classification}</p>
            ) : null}
          </div>
          <div className="tri-detail__chips">
            {ageText ? <span className="tri-chip">{ageText}</span> : null}
            {t.distribution ? <span className="tri-chip">{t.distribution}</span> : null}
          </div>
        </div>
      </header>

      <SpeciesAnswer
        name={t.scientific_name}
        group="ammonite"
        age={t.age}
        distribution={t.distribution}
        photoCount={t.images.length}
      />

      <SpeciesEbayCta slug={t.slug} name={t.scientific_name} group="ammonite" />

      <section className="tri-gallery">
        {t.images.map((img, i) => (
          <figure key={img.file} className="tri-gallery__item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imgSrc(img.file)}
              alt={speciesImageAlt(t.scientific_name, t.age, t.distribution, { index: i, total: t.images.length })}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "low"}
              decoding="async"
              width={img.width || undefined}
              height={img.height || undefined}
            />
            <figcaption>
              Photo {i + 1}
              {` · ${scrubCaption(img.caption)}`}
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

      <SpeciesFaq name={t.scientific_name} faq={faq} />

      <RelatedSpecies items={related} basePath="/ammonites" heading="Related ammonite species" />

      <SpeciesNextStep group="ammonite" />

      <nav className="tri-pager">
        {prev ? (
          <Link href={`/ammonites/${prev.slug}`} className="tri-pager__btn">
            ← {prev.scientific_name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/ammonites/${next.slug}`} className="tri-pager__btn">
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
