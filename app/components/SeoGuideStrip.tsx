import Link from "next/link";

/**
 * Internal-link strip for pages already earning search impressions
 * (SEO攻坚 2026-12-28, GSC 28-day data). Anchor text = the query each
 * page ranks for. Placed below the homepage shelf / Best Picker so the
 * shopping structure stays untouched.
 */
const LINKS = [
  {
    href: "/guides/ammonite-vs-nautilus",
    label: "Ammonite vs nautilus: 5 differences to tell them apart",
  },
  {
    href: "/guides/brachiopod-vs-clam",
    label: "Brachiopod vs clam: the 90° symmetry test",
  },
  {
    href: "/guides/ammonite-trilobite-brachiopod",
    label: "Ammonite vs trilobite vs brachiopod: ID by shape",
  },
  {
    href: "/guides/are-trilobites-rare",
    label: "Are trilobites rare? Cheap species vs museum pieces",
  },
  {
    href: "/archive/brachiopods",
    label: "Brachiopod fossils: 1,399 species with photos",
  },
  {
    href: "/ammonites/baculites-grandis",
    label: "Baculites grandis: the straight ammonite fossil",
  },
  // Shark-tooth query cluster (GSC 2026-12-28): extinct mako / hastalis,
  // angustidens and chubutensis already earn impressions; anchor text
  // matches those queries so homepage + Best Picker weight flows there.
  {
    href: "/shark-teeth/cosmopolitodus-hastalis",
    label: "Extinct mako shark tooth (hastalis): ID, photos & price",
  },
  {
    href: "/shark-teeth/otodus-angustidens",
    label: "Otodus angustidens tooth: side-cusplet ID & price",
  },
  {
    href: "/shark-teeth/otodus-chubutensis",
    label: "Carcharodon chubutensis tooth: photos & price",
  },
];

export default function SeoGuideStrip() {
  return (
    <section className="archive-guides" aria-label="Fossil identification guides">
      <h2 className="archive-guides__title">Before you buy: know what you&apos;re looking at</h2>
      <p className="archive-guides__copy">
        Most mislabelled listings are honest confusion between look-alike
        groups. These short guides separate them with specimen photos:
      </p>
      <nav className="related-links" aria-label="Popular fossil guides">
        <ul className="related-links__list">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href}>{l.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
