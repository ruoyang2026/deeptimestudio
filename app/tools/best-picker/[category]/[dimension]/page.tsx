// Best Picker dimension drill-down — full ranked list.
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES } from "../../../../../lib/toolsDemo";
import PickCard from "../../../../components/PickCard";
import type { Metadata } from "next";
import { SITE_NAME } from "../../../../../lib/site";
import JsonLd from "../../../../components/JsonLd";
import { breadcrumbSchema, itemListSchema } from "../../../../../lib/schema";
import { pickDetailHref } from "../../../../../lib/toolsDemo";

export const revalidate = false;
export const dynamicParams = false;

export function generateMetadata({ params }: { params: { category: string; dimension: string } }): Metadata {
  const category = CATEGORIES.find((c) => c.id === params.category);
  const dimension = category?.dimensions.find((x) => x.id === params.dimension);
  if (!category || !dimension) return {};
  return {
    title: `${dimension.label} ${category.label} to Buy — Best Picker | ${SITE_NAME}`,
    description: `${dimension.blurb} Ranked ${category.label.toLowerCase()} picks with sampled typical prices and live eBay listings.`,
    alternates: { canonical: `/tools/best-picker/${category.id}/${dimension.id}` },
  };
}

export function generateStaticParams() {
  return CATEGORIES.flatMap((c) =>
    c.dimensions.map((d) => ({ category: c.id, dimension: d.id })),
  );
}

export default function DimensionPage({
  params,
}: {
  params: { category: string; dimension: string };
}) {
  const category = CATEGORIES.find((c) => c.id === params.category);
  const dimension = category?.dimensions.find((d) => d.id === params.dimension);
  if (!category || !dimension) notFound();

  return (
    <>
      <JsonLd data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Shopping tools", path: "/tools" }, { name: "Best Picker", path: "/tools/best-picker" }, { name: `${dimension.label} ${category.label}`, path: `/tools/best-picker/${category.id}/${dimension.id}` }])} />
      <JsonLd data={itemListSchema(`${dimension.label} ${category.label} to buy`, `/tools/best-picker/${category.id}/${dimension.id}`, dimension.picks.map((p) => ({ name: p.name, path: pickDetailHref(p.slug) ?? undefined })))} />
      <section className="td-hero">
        <p className="td-hero__kicker">
          <Link href="/tools/best-picker">← Best Picker</Link> · {category.label}
        </p>
        <h1>
          {dimension.id === "popular"
            ? "🔥 "
            : dimension.id === "hottest"
              ? "⚡ "
              : ""}
          {dimension.label}
          {dimension.window ? ` — ${dimension.window}` : ""}
        </h1>
        <p className="td-hero__sub">{dimension.blurb}</p>
      </section>
      <section
        className="td-grid"
        aria-label={`${category.label} ${dimension.label} full ranked list`}
      >
        {dimension.picks.map((pick, i) => (
          <PickCard key={pick.slug} pick={pick} rank={i + 1} />
        ))}
      </section>
      <p className="td-footer">
        Listing counts and typical prices sampled from eBay on 2026-12-25
        (asking prices, USD).
      </p>
    </>
  );
}
