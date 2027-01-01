// DEMO ONLY: Best Picker dimension drill-down — full ranked list.
import Link from "next/link";
import { notFound } from "next/navigation";
import { CATEGORIES } from "../../../../../lib/toolsDemo";
import PickCard from "../../../../components/PickCard";

export const revalidate = false;
export const dynamicParams = false;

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
      <section className="td-hero">
        <p className="td-hero__kicker">
          <Link href="/tools-demo/picker">← Best Picker</Link> · {category.label}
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
        Listing counts and price bands sampled from eBay on 2026-12-25
        (asking prices, USD).
      </p>
    </>
  );
}
