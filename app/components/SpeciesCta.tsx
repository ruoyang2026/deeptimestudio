import Link from "next/link";

type Group = "trilobite" | "ammonite" | "brachiopod" | "shark" | "dinosaur";

function clean(value: string | undefined): string {
  const v = (value || "").trim();
  if (!v) return "";
  if (/^not verified$/i.test(v)) return "";
  if (/^locality not recorded$/i.test(v)) return "";
  return v;
}

/**
 * Answer-first summary line for species pages (GEO structure).
 * Built only from fields already on the page; absent/unverified fields
 * are omitted, never guessed.
 */
export function SpeciesAnswer({
  name,
  group,
  age,
  distribution,
  photoCount,
}: {
  name: string;
  group: Group;
  age?: string;
  distribution?: string;
  photoCount: number;
}) {
  const ageText = clean(age);
  const distText = clean(distribution);
  const article = group === "ammonite" ? "an" : "a";
  const parts: string[] =
    group === "shark"
      ? [
          ageText
            ? `${name} is a shark tooth taxon recorded from the ${ageText}`
            : `${name} is a fossil shark tooth taxon`,
        ]
      : group === "dinosaur"
        ? [
            ageText
              ? `${name} is a Mesozoic reptile from the ${ageText}`
              : `${name} is a Mesozoic reptile`,
          ]
        : [
            ageText
              ? `${name} is ${article} ${group} from the ${ageText}`
              : `${name} is ${article} ${group} fossil`,
          ];
  if (distText && distText.length <= 90) parts.push(`recorded from ${distText}`);
  const lead = `${parts.join(", ")}.`;
  const photos =
    photoCount > 0
      ? ` This page documents it with ${photoCount} specimen photo${photoCount === 1 ? "" : "s"}, its classification, age and distribution.`
      : "";
  return (
    <p className="species-answer">
      {lead}
      {photos}
    </p>
  );
}

const GROUP_GUIDES: Record<Group, { href: string; label: string }[]> = {
  trilobite: [
    { href: "/guides/real-vs-fake-trilobite", label: "Real vs fake trilobite: spotting casts and restorations" },
    { href: "/guides/are-trilobites-rare", label: "Are trilobites rare? Cheap species vs museum pieces" },
    { href: "/guides/ammonite-trilobite-brachiopod", label: "Ammonite vs trilobite vs brachiopod: ID by shape" },
  ],
  ammonite: [
    { href: "/guides/ammonite-vs-nautilus", label: "Ammonite vs nautilus: 5 differences to tell them apart" },
    { href: "/guides/ammonite-trilobite-brachiopod", label: "Ammonite vs trilobite vs brachiopod: ID by shape" },
    { href: "/guides/how-much-is-my-fossil-worth", label: "How much is my fossil worth?" },
  ],
  shark: [
    { href: "/guides/megalodon-vs-great-white-vs-angustidens", label: "Megalodon vs great white vs angustidens teeth" },
    { href: "/guides/megalodon-tooth-worth-by-size", label: "Megalodon tooth worth by size" },
    { href: "/guides/how-much-is-my-fossil-worth", label: "How much is my fossil worth?" },
    { href: "/guides/how-old-is-my-fossil", label: "How old is my fossil?" },
  ],
  dinosaur: [
    { href: "/guides/how-much-is-my-fossil-worth", label: "How much is my fossil worth?" },
    { href: "/guides/how-old-is-my-fossil", label: "How old is my fossil?" },
    { href: "/guides/real-vs-fake-trilobite", label: "Real vs fake fossils: how to spot a forgery" },
  ],
  brachiopod: [
    { href: "/guides/brachiopod-vs-clam", label: "Brachiopod vs clam: the 90° symmetry test" },
    { href: "/guides/ammonite-trilobite-brachiopod", label: "Ammonite vs trilobite vs brachiopod: ID by shape" },
    { href: "/guides/how-old-is-my-fossil", label: "How old is my fossil?" },
  ],
};

const COMMON_GUIDES = [
  { href: "/guides/is-this-a-fossil-or-a-rock", label: "Is this a fossil or a rock? How to tell" },
  { href: "/guides/how-old-is-my-fossil", label: "How old is my fossil? Dating a fossil find" },
];

/** Related guide links, shown inside the species next-step block. */
export function RelatedGuides({ group }: { group: Group }) {
  const seen = new Set<string>();
  const guides = [...GROUP_GUIDES[group], ...COMMON_GUIDES].filter((g) => {
    if (seen.has(g.href)) return false;
    seen.add(g.href);
    return true;
  });
  return (
    <nav className="related-links" aria-label="Related fossil guides">
      <h3 className="related-links__title">Related guides</h3>
      <ul className="related-links__list">
        {guides.map((g) => (
          <li key={g.href}>
            <Link href={g.href}>{g.label}</Link>
          </li>
        ))}
        <li>
          <Link href="/guides">All fossil identification guides</Link>
        </li>
      </ul>
    </nav>
  );
}

/** Related species links (same genus first, then same order). */
export function RelatedSpecies({
  items,
  basePath,
  heading,
}: {
  items: { slug: string; name: string }[];
  basePath: string;
  heading: string;
}) {
  if (!items.length) return null;
  return (
    <nav className="related-links" aria-label={heading}>
      <h3 className="related-links__title">{heading}</h3>
      <ul className="related-links__list related-links__list--species">
        {items.map((s) => (
          <li key={s.slug}>
            <Link href={`${basePath}/${s.slug}`}>{s.name}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}

/** Guide + identify links for archive pages. */
export function ArchiveGuideLinks({ group }: { group: Group }) {
  return (
    <section className="archive-guides" aria-label="Fossil identification guides">
      <h2 className="archive-guides__title">Not sure what you found?</h2>
      <p className="archive-guides__copy">
        <Link href="/identify">Identify your fossil free</Link> — answer three
        quick questions and compare it with 3,512 species with real specimen
        photos. Or start with a guide:
      </p>
      <RelatedGuides group={group} />
    </section>
  );
}

/** Next-step CTA at the end of every species page, linking to /identify. */
export function SpeciesNextStep({ group }: { group: Group }) {
  return (
    <section className="species-cta" aria-label="Identify your fossil">
      <h2 className="species-cta__title">Found a fossil like this one?</h2>
      <p className="species-cta__copy">
        Identify yours free — answer three quick questions and compare it with
        3,512 species with real specimen photos. No sign-up, no photo upload,
        no limit. It narrows your find to a few likely matches.
      </p>
      <Link
        href="/identify"
        className="species-cta__btn"
        data-umami-event="species_to_identify"
        data-umami-event-group={group}
      >
        Identify your fossil →
      </Link>
      <RelatedGuides group={group} />
    </section>
  );
}
