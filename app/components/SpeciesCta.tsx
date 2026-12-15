import Link from "next/link";

type Group = "trilobite" | "ammonite" | "brachiopod";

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
  const parts: string[] = [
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

/** Next-step CTA at the end of every species page, linking to /identify. */
export function SpeciesNextStep({ group }: { group: Group }) {
  return (
    <section className="species-cta" aria-label="Identify your fossil">
      <h2 className="species-cta__title">Found a fossil like this one?</h2>
      <p className="species-cta__copy">
        Identify yours free — answer three quick questions and compare it with
        3,206 species with real specimen photos. No sign-up, no photo upload,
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
    </section>
  );
}
