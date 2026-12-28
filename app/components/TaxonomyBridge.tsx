import Link from "next/link";
import type { TaxonomyEntry } from "../../lib/trilobiteBridge";
import { imgSrc } from "../../lib/trilobites";

const RANKS = [
  ["order", "Order"],
  ["suborder", "Suborder"],
  ["superfamily", "Superfamily"],
  ["family", "Family"],
  ["genus", "Genus"],
] as const;

/** Compact stepped taxonomy path shown directly under the species title. */
export function TaxonomyStaircase({
  entry,
  speciesName,
}: {
  entry: TaxonomyEntry;
  speciesName: string;
}) {
  const steps = RANKS.filter(([key]) => entry.path[key]);
  if (!steps.length) return null;
  return (
    <div className="tax-stair" aria-label="Taxonomic classification">
      {steps.map(([key, label], i) => (
        <div key={key} className={`tax-step tax-step--${i + 1}`}>
          <span className="tax-step__rank">{label}</span>
          <span className="tax-step__name">{entry.path[key]}</span>
        </div>
      ))}
      <div className={`tax-step tax-step--${steps.length + 1} tax-step--self`}>
        <span className="tax-step__rank">Species</span>
        <span className="tax-step__name">{speciesName}</span>
      </div>
    </div>
  );
}

/** Evolution bridge shown after the data fields, before Related species. */
export function EvolutionBridge({ entry }: { entry: TaxonomyEntry }) {
  const bridge = entry.bridge;
  if (!bridge) return null;
  return (
    <section className="evo-bridge" aria-label={`How ${bridge.group} evolve`}>
      <h2 className="evo-bridge__title">How {bridge.group} evolve</h2>
      <div className="evo-bridge__row">
        {bridge.cards.map((card, i) => (
          <div key={card.slug} className="evo-bridge__slot">
            {i > 0 ? <span className="evo-bridge__arrow" aria-hidden="true">→</span> : null}
            <div className="evo-bridge__when">{card.self ? "★ This species" : card.label}</div>
            <div className={`evo-card${card.self ? " evo-card--self" : ""}`}>
              {card.self ? (
                <>
                  {card.cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imgSrc(card.cover)} alt={`${card.name} trilobite fossil specimen`} loading="lazy" />
                  ) : null}
                  <div className="evo-card__name">{card.name}</div>
                  <div className="evo-card__epoch">{card.epoch}</div>
                </>
              ) : (
                <Link
                  href={`/species/${card.slug}`}
                  data-umami-event="bridge_click"
                  data-umami-event-target={card.slug}
                >
                  {card.cover ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={imgSrc(card.cover)} alt={`${card.name} trilobite fossil specimen`} loading="lazy" />
                  ) : null}
                  <div className="evo-card__name">{card.name}</div>
                  <div className="evo-card__epoch">{card.epoch}</div>
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
