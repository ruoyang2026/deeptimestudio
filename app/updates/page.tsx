import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/SiteShell";
import { getUpdates, type UpdateEntry } from "../../lib/updates";
import { isDrillable } from "../../lib/trilobites";
import { getBySlug as getAmphibianBySlug } from "../../lib/amphibians";
import { getBySlug as getAmmoniteBySlug } from "../../lib/ammonites";
import { getBySlug as getBrachiopodBySlug } from "../../lib/brachiopods";
import { getBySlug as getTriassicMarineBySlug } from "../../lib/triassic-marine";

export const metadata: Metadata = {
  title:
    "What's New | Deep Time Studio — Ammonite, Brachiopod, Trilobite & Amphibian Database Updates",
  description:
    "New brachiopod species with fossil photographs, new ammonite species, new trilobite species, newly added fossil photographs, new amphibian species and Triassic marine reptiles from Deep Time Studio — the latest additions to the archive.",
  alternates: { canonical: "/updates" },
};

const KIND_LABEL: Record<UpdateEntry["kind"], string> = {
  species_added: "New species",
  images_added: "New photos",
  amphibians_added: "New amphibians",
  ammonites_added: "New ammonites",
  brachiopods_added: "New brachiopods",
  triassic_marine_added: "New Triassic marine reptiles",
};

function SpeciesList({ slugs }: { slugs: string[] }) {
  return (
    <ul className="upd-entry__list">
      {slugs.map((slug) =>
        isDrillable(slug) ? (
          <li key={slug}>
            <Link href={`/species/${slug}`}>{slug.replace(/-/g, " ")}</Link>
          </li>
        ) : (
          <li key={slug}>{slug.replace(/-/g, " ")}</li>
        )
      )}
    </ul>
  );
}

function AmphibianList({ slugs }: { slugs: string[] }) {
  return (
    <ul className="upd-entry__list">
      {slugs.map((slug) => {
        const p = getAmphibianBySlug(slug);
        const label = p ? p.scientific_name.split(" (")[0] : slug.replace(/-/g, " ");
        return (
          <li key={slug}>
            <Link href={`/amphibians/${slug}`}>{label}</Link>
          </li>
        );
      })}
    </ul>
  );
}

function AmmoniteList({ slugs }: { slugs: string[] }) {
  const shown = slugs.slice(0, 80);
  return (
    <ul className="upd-entry__list">
      {shown.map((slug) => {
        const p = getAmmoniteBySlug(slug);
        const label = p ? p.scientific_name.split(" (")[0] : slug.replace(/-/g, " ");
        return (
          <li key={slug}>
            <Link href={`/ammonites/${slug}`}>{label}</Link>
          </li>
        );
      })}
      {slugs.length > shown.length ? (
        <li>…and {slugs.length - shown.length} more</li>
      ) : null}
    </ul>
  );
}

function BrachiopodList({ slugs }: { slugs: string[] }) {
  const shown = slugs.slice(0, 80);
  return (
    <ul className="upd-entry__list">
      {shown.map((slug) => {
        const p = getBrachiopodBySlug(slug);
        const label = p ? p.scientific_name.split(" (")[0] : slug.replace(/-/g, " ");
        return (
          <li key={slug}>
            <Link href={`/brachiopods/${slug}`}>{label}</Link>
          </li>
        );
      })}
      {slugs.length > shown.length ? (
        <li>…and {slugs.length - shown.length} more</li>
      ) : null}
    </ul>
  );
}

function TriassicMarineList({ slugs }: { slugs: string[] }) {
  return (
    <ul className="upd-entry__list">
      {slugs.map((slug) => {
        const p = getTriassicMarineBySlug(slug);
        const label = p ? p.scientific_name.split(" (")[0] : slug.replace(/-/g, " ");
        return (
          <li key={slug}>
            <Link href={`/triassic-marine/${slug}`}>{label}</Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function UpdatesPage() {
  const entries = getUpdates();

  return (
    <SiteShell>
      <div className="updates-page">
        <header className="updates-page__head">
          <h1 className="updates-page__title">What&apos;s New</h1>
          <p className="updates-page__sub">
            Every content change — new species, new fossil photographs and newly
            unlocked pages — is recorded here automatically.
          </p>
        </header>

        {entries.length === 0 ? (
          <div className="tri-empty">
            <p>No updates recorded yet. New content will appear here after the next build.</p>
          </div>
        ) : (
          <ol className="upd-timeline">
            {entries.map((entry) => (
              <li key={entry.id} className="upd-entry">
                <div className="upd-entry__meta">
                  <span className="upd-entry__date">{entry.date}</span>
                  <span className={`upd-badge upd-badge--${entry.kind}`}>
                    {KIND_LABEL[entry.kind]}
                  </span>
                </div>
                <div className="upd-entry__body">
                  <p className="upd-entry__detail">
                    {entry.detail || `${entry.count} item${entry.count === 1 ? "" : "s"} updated`}
                  </p>
                  {entry.slugs && entry.slugs.length ? (
                    entry.kind === "amphibians_added" ? (
                      <AmphibianList slugs={entry.slugs} />
                    ) : entry.kind === "ammonites_added" ? (
                      <AmmoniteList slugs={entry.slugs} />
                    ) : entry.kind === "brachiopods_added" ? (
                      <BrachiopodList slugs={entry.slugs} />
                    ) : entry.kind === "triassic_marine_added" ? (
                      <TriassicMarineList slugs={entry.slugs} />
                    ) : (
                      <SpeciesList slugs={entry.slugs} />
                    )
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </SiteShell>
  );
}
