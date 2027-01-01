import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getDinoBySlug,
  getDinoPrevNext,
  dinoImageAlt,
  dinosaurs,
  SITE_URL,
  SITE_NAME,
  type DinoTaxon,
} from "../../../lib/dinosaurs";
import { SpeciesAnswer, SpeciesNextStep } from "../../components/SpeciesCta";
import DinoSections, { dinoFaq, DinoP2Header } from "../../components/DinoSections";
import { dinoEnrichment, formatRange } from "../../../lib/dinoFacts";
import { imageObject } from "../../../lib/imageSchema";
import { IMAGE_LICENSE, IMAGE_SOURCE } from "../../../lib/imageCredit";
import SpeciesEbayCta from "../../components/SpeciesEbayCta";
import { speciesDescription } from "../../../lib/speciesSeo";
import { sampledPrice } from "../../../lib/toolsDemo";

export const revalidate = false;

export const dynamicParams = false;

/** Listed count shown on this page: the API snapshot count when the taxon
 *  was sampled (same source SpeciesEbayCta uses), otherwise the category-
 *  filtered count from the source data. One number per page. */
function listedCount(t: DinoTaxon): number {
  return sampledPrice(t.slug, t.name)?.listed ?? t.listed;
}

function describe(t: DinoTaxon): string {
  const listed = listedCount(t);
  return speciesDescription({
    name: t.name,
    groupLabel: t.group.toLowerCase(),
    period: t.age.split("·")[0]?.trim(),
    distribution: t.distribution,
    extra: listed > 0 ? `${listed.toLocaleString()} teeth listed on eBay` : "",
    photoCount: t.images.filter((i) => i.kind !== "cover").length,
    tail: listed > 0 ? `See ${t.name} teeth for sale on eBay.` : "",
  });
}

export function generateStaticParams() {
  return dinosaurs.map((t) => ({ slug: t.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const t = getDinoBySlug(params.slug);
  if (!t) return {};
  const description = describe(t);
  const ogImage = { url: t.cover, alt: dinoImageAlt(t) };
  return {
    title: `${t.name} — Photos, Price & Fossils for Sale | Deep Time Studio`,
    description,
    alternates: { canonical: `/dinosaurs/${t.slug}` },
    openGraph: {
      type: "article",
      title: `${t.name} — ${t.group}`,
      description,
      url: `${SITE_URL}/dinosaurs/${t.slug}`,
      siteName: SITE_NAME,
      locale: "en_US",
      images: [ogImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${t.name} — Fossil Teeth`,
      description,
      images: [ogImage.url],
    },
  };
}

export default function DinosaurPage({ params }: { params: { slug: string } }) {
  const t = getDinoBySlug(params.slug);
  if (!t) notFound();
  const { prev, next } = getDinoPrevNext(t.slug);
  const description = describe(t);
  const listed = listedCount(t);
  const pageUrl = `${SITE_URL}/dinosaurs/${t.slug}`;


  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemPage",
    "@id": pageUrl,
    url: pageUrl,
    name: `${t.name} — ${t.group}`,
    description,
    image: t.images.filter((i) => i.kind !== "cover").map((img, i) =>
      imageObject({
        contentUrl: img.src.startsWith("http") ? img.src : `${SITE_URL}${img.src}`,
        name: dinoImageAlt(t),
        caption: `Photo ${i + 1} · ${img.attribution} — Source: ${IMAGE_SOURCE}. Licence: ${IMAGE_LICENSE}.`,
        credit: img.attribution,
        license: img.license,
        sourceUrl: img.page_url,
      })
    ),
    about: { "@type": "Taxon", name: t.name, parentTaxon: t.group },
    temporalCoverage: t.age,
    isPartOf: { "@type": "WebSite", name: "Deep Time Studio", url: SITE_URL },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      { "@type": "ListItem", position: 2, name: "Dinosaurs", item: `${SITE_URL}/archive/dinosaurs` },
      { "@type": "ListItem", position: 3, name: t.name, item: pageUrl },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: dinoFaq(t, listed).map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const enr = dinoEnrichment(t.slug);
  const mass = formatRange(enr?.wikidata?.massKg, "kg");
  const height = formatRange(enr?.wikidata?.heightM, "m", 1);
  const rows: { label: string; value: string; full?: boolean }[] = [
    { label: "Group", value: t.group },
    { label: "Age", value: t.age },
    { label: "Diet", value: t.diet },
    { label: "Length", value: t.length },
    { label: "Main distribution", value: t.distribution, full: true },
    {
      label: "Teeth on eBay",
      value: listed > 0 ? `${listed.toLocaleString()} tooth listings (checked 2026-12-26)` : "No tooth listings found (checked 2026-12-26)",
      full: true,
    },
    ...(height ? [{ label: "Height (est.)", value: height }] : []),
    ...(mass ? [{ label: "Mass (est.)", value: `${mass} — estimates vary` }] : []),
    ...(enr?.pbdb?.attribution
      ? [{ label: "Named by", value: enr.pbdb.attribution }]
      : []),
    { label: "About", value: t.intro, full: true },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <main className="page-shell tri-detail">
        <nav className="tri-breadcrumb">
          <Link href="/archive/dinosaurs">All dinosaurs</Link>
          <span className="tri-breadcrumb__sep">/</span>
          <span>{t.group}</span>
          <span className="tri-breadcrumb__sep">/</span>
          <span>{t.name}</span>
        </nav>

        <header className="tri-detail__hero">
          <div className="tri-detail__head">
            <div>
              <div className="tri-detail__order">{t.group}</div>
              <h1 className="tri-detail__title">{t.name}</h1>
              <p className="tri-detail__taxonomy">
                {t.age} · {t.diet}
                {t.length && t.length !== "Not verified" ? ` · ${t.length}` : ""}
              </p>
              <DinoP2Header t={t} />
            </div>
            <div className="tri-detail__chips">
              <span className="tri-chip">{t.age}</span>
              {listed > 0 ? <span className="tri-chip">{listed.toLocaleString()} teeth on eBay</span> : null}
            </div>
          </div>
        </header>

        <SpeciesAnswer name={t.name} group="dinosaur" age={t.age} distribution={t.distribution} photoCount={t.images.filter((i) => i.kind !== "cover").length} />

        <SpeciesEbayCta slug={t.slug} name={t.name} group="dinosaur" listed={listed} />

        {(() => {
          const restoration = t.images.find((i) => i.kind === "restoration");
          const teeth = t.images.filter((i) => i.kind === "tooth");
          const caption = (img: (typeof t.images)[number], label: string) => (
            <figcaption>
              {label} · {img.attribution} · Licence: {IMAGE_LICENSE} · Source: {IMAGE_SOURCE}
              {img.note ? ` · ${img.note}` : ""} ·{" "}
              <Link href="/image-licensing">Source</Link>
            </figcaption>
          );
          return (
            <>
              {restoration ? (
                <figure className="dino-hero">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={restoration.src} alt={dinoImageAlt(t)} loading="eager" fetchPriority="high" decoding="async" referrerPolicy="no-referrer" />
                  {caption(restoration, "Restoration")}
                </figure>
              ) : null}
              {teeth.length > 0 ? (
                <section className="tri-gallery dino-teeth">
                  {teeth.map((img, i) => (
                    <figure key={`tooth-${i}`} className="tri-gallery__item">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={img.src} alt={`${t.name} fossil tooth`} loading="lazy" referrerPolicy="no-referrer" />
                      {caption(img, "Fossil tooth")}
                    </figure>
                  ))}
                </section>
              ) : null}
            </>
          );
        })()}

        <section className="tri-fields">
          {rows.map((row) => (
            <div key={row.label} className={`tri-field${row.full ? " tri-field--full" : ""}`}>
              <div className="tri-field__label">{row.label}</div>
              <div className="tri-field__value">{row.value}</div>
            </div>
          ))}
        </section>

        <p className="tri-footer">
          Restorations and photographs are license-clean (public domain, CC0,
          CC BY or CC BY-SA) from Wikimedia Commons and credited per image
          above; follow the source link for the full license text. eBay tooth
          listing counts sampled 2026-12-26.
        </p>

        <DinoSections t={t} listed={listed} />

        <SpeciesNextStep group="dinosaur" />

        <nav className="tri-pager">
          {prev ? <Link href={`/dinosaurs/${prev.slug}`} className="tri-pager__btn">← {prev.name}</Link> : <span />}
          {next ? <Link href={`/dinosaurs/${next.slug}`} className="tri-pager__btn">{next.name} →</Link> : <span />}
        </nav>
      </main>
    </>
  );
}
