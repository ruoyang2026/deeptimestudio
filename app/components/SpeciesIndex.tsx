import Link from "next/link";

// Server-rendered full species index for archive pages (2026-12-25 SEO fix).
// Archive grids paginate 48/page via ?page=, so deep species were only
// reachable through the sitemap — weak internal linking is a likely driver
// of discovered-not-indexed. This index puts every species one hop from the
// archive hub in plain HTML links.
export default function SpeciesIndex({
  title,
  basePath,
  items,
}: {
  title: string;
  basePath: string;
  items: { slug: string; name: string }[];
}) {
  const sorted = [...items].sort((a, b) => a.name.localeCompare(b.name));
  return (
    <details style={{ margin: "2rem 0" }}>
      <summary style={{ cursor: "pointer", fontWeight: 600 }}>
        {title} — all {sorted.length} species A–Z
      </summary>
      <nav aria-label={title} style={{ columns: "3 220px", marginTop: "1rem", fontSize: "0.9rem", lineHeight: 1.9 }}>
        {sorted.map((s) => (
          <div key={s.slug} style={{ breakInside: "avoid" }}>
            <Link href={`${basePath}/${s.slug}`}>{s.name}</Link>
          </div>
        ))}
      </nav>
    </details>
  );
}
