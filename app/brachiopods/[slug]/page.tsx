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
  brachiopods,
  type Brachiopod,
} from "../../../lib/brachiopods";
import { SpeciesAnswer, SpeciesNextStep, RelatedSpecies } from "../../components/SpeciesCta";

export const dynamicParams = false;

function truncate(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const space = cut.lastIndexOf(" ");
  return `${cut.slice(0, space > 0 ? space : max).trimEnd()}…`;
}

function describeBrachiopod(t: Brachiopod): string {
  const period = topPeriod(t.age);
  const parts = [
    period
      ? `A ${period} brachiopod, ${t.scientific_name}`
      : `${t.scientific_name}, a brachiopod fossil`,
  ];
  if (t.genus) parts.push(`genus ${t.genus}`);
  if (t.distribution) parts.push(`from ${t.distribution}`);
  let text = `${parts.join(" ")}.`;
  if (t.diagnosis) text += ` ${t.diagnosis}`;
  return truncate(text, 200);
}

export function generateStaticParams() {
  return brachiopods.filter((t) => isDrillable(t.slug)).map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const t = getBySlug(params.slug);
  if (!t) return {};
  const description = describeBrachiopod(t);
  const cover = getCover(t);
  const ogImage = cover
    ? { url: absImg(cover), alt: t.scientific_name }
    : { url: `${SITE_URL}/trilobite-shop-cover.webp`, alt: SITE_NAME };
  return {
    title: `${t.scientific_name} | Brachiopods of the World`,
    description,
    alternates: { canonical: `/brachiopods/${t.slug}` },
    openGraph: {
      type: "article",
      title: `${t.scientific_name} | Brachiopods of the World`,
      description,
      url: `${SITE_URL}/brachiopods/${t.slug}`,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${t.scientific_name} — Brachiopod Fossil`,
      description,
      images: [ogImage.url],
    },
  };
}

export default function BrachiopodPage({ params }: { params: { slug: string } }) {
  const t = getBySlug(params.slug);
  if (!t || !isDrillable(t.slug)) notFound();
  const { prev, next } = getPrevNext(t.slug);
  const period = topPeriod(t.age);
  const ageText = t.age && !/^not verified$/i.test(t.age.trim()) ? t.age : "";
  const description = describeBrachiopod(t);

  const relatedPool = brachiopods.filter(
    (s) => s.slug !== t.slug && isDrillable(s.slug)
  );
  const related = [
    ...relatedPool.filter((s) => t.genus && s.genus === t.genus),
    ...relatedPool.filter((s) => !(t.genus && s.genus === t.genus) && s.order === t.order),
  ]
    .slice(0, 6)
    .map((s) => ({ slug: s.slug, name: s.scientific_name }));

  const pageUrl = `${SITE_URL}/brachiopods/${t.slug}`;
  const cover = getCover(t);
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    "@id": pageUrl,
    url: pageUrl,
    name: `${t.scientific_name} — Brachiopod Fossil`,
    description,
    image: [
      ...(cover
        ? [{ "@type": "ImageObject", contentUrl: absImg(cover), name: t.scientific_name }]
        : []),
      ...t.images.map((img, i) => ({
        "@type": "ImageObject",
        contentUrl: absImg(img.file),
        name: speciesImageAlt(t.scientific_name, t.age, t.distribution),
        caption: `Photo ${i + 1}`,
      })),
    ],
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
        name: "Brachiopods",
        item: `${SITE_URL}/archive/brachiopods`,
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
        <Link href="/archive/brachiopods">All brachiopods</Link>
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
        group="brachiopod"
        age={t.age}
        distribution={t.distribution}
        photoCount={t.images.length}
      />

      <section className="tri-gallery">
        {t.images.map((img, i) => (
          <figure key={img.file} className="tri-gallery__item">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imgSrc(img.file)}
              alt={speciesImageAlt(t.scientific_name, t.age, t.distribution)}
              loading={i === 0 ? "eager" : "lazy"}
              width={img.width || undefined}
              height={img.height || undefined}
            />
            <figcaption>
              Photo {i + 1}
              {img.caption ? ` · ${img.caption}` : ""}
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

      <RelatedSpecies items={related} basePath="/brachiopods" heading="Related brachiopod species" />

      <SpeciesNextStep group="brachiopod" />

      <nav className="tri-pager">
        {prev ? (
          <Link href={`/brachiopods/${prev.slug}`} className="tri-pager__btn">
            ← {prev.scientific_name}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/brachiopods/${next.slug}`} className="tri-pager__btn">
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
