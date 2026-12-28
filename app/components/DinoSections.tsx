// Dinosaur detail-page SEO sections (P0+P1, 2026-12-28):
// question-style FAQ (+schema via dinoFaq), size comparison bar,
// geologic timeline, classification ladder + named-by, formations,
// PBDB occurrence map, tooth price by size band.
// Every number comes from site data / PBDB / Wikidata / eBay snapshot;
// absent data renders nothing instead of an estimate.
import Link from "next/link";
import type { DinoTaxon } from "../../lib/dinosaurs";
import {
  ageRangeMa,
  contemporaries,
  dinoEnrichment,
  formatRange,
  lengthRangeM,
  mToFt,
} from "../../lib/dinoFacts";
import { sampledPrice } from "../../lib/toolsDemo";
import { sizeBands, SNAPSHOT_DATE } from "../../lib/ebaySnapshot";
import p2Db from "../../data/dinosaurs/p2.json";

// P2 detail (2026-12-28) for the 30 most-listed taxa: pronunciation +
// name meaning near the title, tooth-identification card, discovery
// history. Taxa without a p2.json entry render none of it.
export type DinoP2 = {
  pronunciation: string;
  meaning: string;
  toothId: string;
  discovery: string;
};

const p2Taxa = (p2Db as unknown as { taxa: Record<string, DinoP2> }).taxa;

export function dinoP2(slug: string): DinoP2 | null {
  return p2Taxa[slug] ?? null;
}

/** Pronunciation + name meaning, rendered under the page title. */
export function DinoP2Header({ t }: { t: DinoTaxon }) {
  const p2 = dinoP2(t.slug);
  if (!p2) return null;
  return (
    <p className="tri-detail__taxonomy">
      Pronounced {p2.pronunciation} · {p2.meaning}
    </p>
  );
}

function ToothIdCard({ t }: { t: DinoTaxon }) {
  const p2 = dinoP2(t.slug);
  if (!p2) return null;
  return (
    <section className="dino-facts" aria-label="Tooth identification">
      <h2>How to recognize a {t.name} tooth</h2>
      <section className="tri-fields">
        <div className="tri-field tri-field--full">
          <div className="tri-field__label">Tooth identification</div>
          <div className="tri-field__value">{p2.toothId}</div>
        </div>
      </section>
    </section>
  );
}

function DiscoveryHistory({ t }: { t: DinoTaxon }) {
  const p2 = dinoP2(t.slug);
  if (!p2) return null;
  return (
    <section className="dino-facts" aria-label="Discovery history">
      <h2>{t.name} discovery history</h2>
      <p>{p2.discovery}</p>
    </section>
  );
}

const TREX_RANGE: [number, number] = [68, 66];

function dietSentence(t: DinoTaxon): string {
  switch (t.diet) {
    case "Carnivore":
      return `${t.name} was a carnivore — a meat-eater. ${t.intro}`;
    case "Herbivore":
      return `${t.name} was a herbivore — a plant-eater. ${t.intro}`;
    case "Piscivore":
      return `${t.name} was a piscivore, feeding mainly on fish and other aquatic prey. ${t.intro}`;
    case "Omnivore":
      return `${t.name} was an omnivore, eating both plants and small animals. ${t.intro}`;
    default:
      return t.intro;
  }
}

export function dinoFaq(t: DinoTaxon, listed: number): { q: string; a: string }[] {
  const len = lengthRangeM(t);
  const enr = dinoEnrichment(t.slug);
  const mass = formatRange(enr?.wikidata?.massKg, "kg");
  const height = formatRange(enr?.wikidata?.heightM, "m", 1);
  const sample = sampledPrice(t.slug, t.name);
  const range = ageRangeMa(t);

  const big = [
    len
      ? `${t.name} reached about ${formatRange(len, "m", 1)} long (${formatRange(
          [mToFt(len[0]), mToFt(len[1])],
          "ft",
        )}).`
      : null,
    height ? `Published height estimates are around ${height}.` : null,
    mass ? `Mass estimates run ${mass}; estimates vary by study.` : null,
  ]
    .filter(Boolean)
    .join(" ");

  const when = range
    ? `${t.name} lived in the ${t.age.split("·")[0]?.trim()} (${formatRange(
        [range[1], range[0]],
        "million years ago",
      )}), in what is now ${t.distribution}.`
    : `${t.name} lived in the ${t.age}, in what is now ${t.distribution}.`;

  const worth = sample
    ? `In our ${SNAPSHOT_DATE} eBay sample, ${sample.listed.toLocaleString()} ${t.name} tooth listings were live with a typical (median) asking price of about $${sample.typical.toLocaleString()}. Size, completeness and restoration move individual teeth well above or below that figure.`
    : listed > 0
      ? `${listed.toLocaleString()} ${t.name} tooth listings were found on eBay in our 2026-12-26 check. Prices vary with tooth size, completeness and restoration — compare live listings before buying.`
      : `No ${t.name} tooth listings were found on eBay in our 2026-12-26 check, so there is no reliable market price to quote. Teeth from this taxon are not part of the regular fossil trade.`;

  return [
    { q: `How big was ${t.name}?`, a: big || `${t.name} size: ${t.length}.` },
    { q: `When did ${t.name} live?`, a: when },
    { q: `What did ${t.name} eat?`, a: dietSentence(t) },
    { q: `How much is a ${t.name} tooth worth?`, a: worth },
  ];
}

function SizeBar({ t }: { t: DinoTaxon }) {
  const len = lengthRangeM(t);
  if (!len) return null;
  const mid = (len[0] + len[1]) / 2;
  const rows = [
    { label: t.name, m: mid, self: true },
    { label: "Human", m: 1.7, self: false },
    { label: "School bus", m: 12, self: false },
    ...(t.slug === "tyrannosaurus"
      ? []
      : [{ label: "T. rex", m: 12, self: false }]),
  ].sort((a, b) => b.m - a.m);
  const max = Math.max(...rows.map((r) => r.m));
  return (
    <section className="dino-facts" aria-label="Size comparison">
      <h2>How big was {t.name}?</h2>
      <div className="dino-sizebar">
        {rows.map((r) => (
          <div key={r.label} className="dino-sizebar__row">
            <span className="dino-sizebar__label">{r.label}</span>
            <span
              className={`dino-sizebar__bar${r.self ? " dino-sizebar__bar--self" : ""}`}
              style={{ width: `${Math.max(3, Math.sqrt(r.m / max) * 100)}%` }}
            />
            <span className="dino-sizebar__value">
              {r.m.toLocaleString("en-US", { maximumFractionDigits: 1 })} m (
              {Math.round(mToFt(r.m))} ft)
            </span>
          </div>
        ))}
      </div>
      <p className="dino-facts__note">
        Length {formatRange(len, "m", 1)} ({formatRange([mToFt(len[0]), mToFt(len[1])], "ft")}).
        Bars use a square-root scale so small taxa stay visible.
      </p>
    </section>
  );
}

function Timeline({ t }: { t: DinoTaxon }) {
  const range = ageRangeMa(t);
  if (!range) return null;
  const SCALE_MAX = 260; // Ma, covers Triassic taxa in the archive
  const pct = (ma: number) => ((SCALE_MAX - ma) / SCALE_MAX) * 100;
  const mid = (range[0] + range[1]) / 2;
  const overlapsTrex = range[1] <= TREX_RANGE[0] && range[0] >= TREX_RANGE[1];
  const note =
    t.slug === "tyrannosaurus"
      ? "T. rex lived right at the end of the dinosaur era, about 66 million years ago."
      : overlapsTrex
        ? `${t.name} lived at the same time as T. rex, in the last millions of years before the end-Cretaceous extinction.`
        : mid > 68
          ? `${t.name} lived about ${Math.round(mid - 67)} million years before T. rex.`
          : `${t.name} survived past the end-Cretaceous extinction that ended T. rex.`;
  return (
    <section className="dino-facts" aria-label="Geologic timeline">
      <h2>When did {t.name} live?</h2>
      <div className="dino-timeline" role="img" aria-label={`${t.name}: ${t.age}`}>
        <span
          className="dino-timeline__range"
          style={{ left: `${pct(range[0])}%`, width: `${Math.max(1, pct(range[1]) - pct(range[0]))}%` }}
        />
        <span className="dino-timeline__trex" style={{ left: `${pct(67)}%` }} title="T. rex ~68–66 Ma" />
        {[250, 200, 150, 100, 50].map((ma) => (
          <span key={ma} className="dino-timeline__tick" style={{ left: `${pct(ma)}%` }}>
            {ma}
          </span>
        ))}
      </div>
      <p className="dino-facts__note">
        {t.age}. {note} Timeline in millions of years ago (Ma); marker shows T. rex.
      </p>
    </section>
  );
}

function Classification({ t }: { t: DinoTaxon }) {
  const enr = dinoEnrichment(t.slug);
  const ladder = enr?.pbdb?.classification ?? [];
  if (!ladder.length && !enr?.pbdb?.attribution) return null;
  return (
    <section className="dino-facts" aria-label="Classification">
      <h2>{t.name} classification</h2>
      {ladder.length ? (
        <ol className="dino-ladder">
          {ladder.map((step, i) => (
            <li key={`${step}-${i}`} style={{ marginLeft: `${i * 18}px` }}>
              {step}
            </li>
          ))}
        </ol>
      ) : null}
      {enr?.pbdb?.attribution ? (
        <p className="dino-facts__note">
          Named by {enr.pbdb.attribution}
          {enr.taxonName !== t.name ? ` (as ${enr.taxonName})` : ""}. Classification
          and attribution: Paleobiology Database (PBDB), CC BY 4.0.
        </p>
      ) : null}
    </section>
  );
}

function FormationsAndMap({ t }: { t: DinoTaxon }) {
  const enr = dinoEnrichment(t.slug);
  const occ = enr?.occurrences;
  if (!occ) return null;
  const total = enr?.pbdb?.occurrences ?? occ.sampled;
  const coords = occ.coords;
  const showMap = coords.length >= 5;
  return (
    <section className="dino-facts" aria-label="Fossil record and distribution">
      <h2>Where are {t.name} fossils found?</h2>
      <p>
        The Paleobiology Database records {total.toLocaleString()} fossil
        occurrences of {enr?.taxonName ?? t.name}
        {occ.formations.length
          ? `, most often from the ${occ.formations
              .map((f) => `${f.formation} Formation (${f.count})`)
              .join(", ")}`
          : ""}
        {occ.sampled < total ? " (formation counts from sampled records)" : ""}.
        Main distribution: {t.distribution}.
      </p>
      {showMap ? (
        <figure className="dino-map">
          <svg viewBox="0 0 720 360" role="img" aria-label={`Map of ${t.name} fossil occurrences`}>
            <rect x="0" y="0" width="720" height="360" className="dino-map__bg" />
            {[-120, -60, 0, 60, 120].map((lng) => (
              <line key={lng} x1={((lng + 180) / 360) * 720} y1="0" x2={((lng + 180) / 360) * 720} y2="360" className="dino-map__grid" />
            ))}
            {[-60, -30, 0, 30, 60].map((lat) => (
              <line key={lat} x1="0" y1={((90 - lat) / 180) * 360} x2="720" y2={((90 - lat) / 180) * 360} className="dino-map__grid" />
            ))}
            {coords.map(([lng, lat], i) => (
              <circle
                key={i}
                cx={((lng + 180) / 360) * 720}
                cy={((90 - lat) / 180) * 360}
                r="3"
                className="dino-map__dot"
              />
            ))}
          </svg>
          <figcaption>
            {coords.length.toLocaleString()} PBDB occurrence localities (modern
            coordinates). Source: Paleobiology Database, CC BY 4.0.
          </figcaption>
        </figure>
      ) : null}
    </section>
  );
}

function PriceBands({ t }: { t: DinoTaxon }) {
  const bands = sizeBands(t.slug);
  const sample = sampledPrice(t.slug, t.name);
  if (!bands && !sample) return null;
  return (
    <section className="dino-facts" aria-label="Tooth price by size">
      <h2>{t.name} tooth price by size</h2>
      {bands ? (
        <>
          <div className="guide__table-wrap">
            <table className="guide__table">
              <thead>
                <tr>
                  <th>Tooth size</th>
                  <th>Listings sampled</th>
                  <th>Typical asking price</th>
                  <th>Lowest fixed price</th>
                </tr>
              </thead>
              <tbody>
                {bands.bands.map((b) => (
                  <tr key={b.label}>
                    <td>{b.label}</td>
                    <td>{b.count}</td>
                    <td>~${Math.round(b.median ?? 0).toLocaleString()}</td>
                    <td>{b.lowFixed !== null ? `$${Math.ceil(b.lowFixed).toLocaleString()}` : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="dino-facts__note">
            From {bands.sized} eBay listings stating a tooth size in our{" "}
            {SNAPSHOT_DATE} sample (asking prices, median per band). Size is
            seller-stated; completeness and restoration also move prices.
          </p>
        </>
      ) : (
        <p className="dino-facts__note">
          Typical asking price across all sizes: ~$
          {sample!.typical.toLocaleString()} ({sample!.listed.toLocaleString()}{" "}
          listed, {SNAPSHOT_DATE} sample). Size-band breakdowns start with the
          next weekly sample — we publish band prices only from listings that
          state a size.
        </p>
      )}
    </section>
  );
}

export default function DinoSections({ t, listed }: { t: DinoTaxon; listed: number }) {
  const faq = dinoFaq(t, listed);
  const peers = contemporaries(t);
  return (
    <>
      <SizeBar t={t} />
      <Timeline t={t} />
      <section className="dino-facts" aria-label="Diet">
        <h2>What did {t.name} eat?</h2>
        <p>{dietSentence(t)}</p>
      </section>
      <Classification t={t} />
      <FormationsAndMap t={t} />
      <PriceBands t={t} />
      <ToothIdCard t={t} />
      <DiscoveryHistory t={t} />
      <section className="dino-facts" aria-label="Frequently asked questions">
        <h2>{t.name} questions, answered</h2>
        <dl className="guide__faq">
          {faq.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
      {peers.length ? (
        <section className="dino-facts" aria-label="Contemporaries">
          <h2>Lived alongside {t.name}</h2>
          <ul className="dino-peers">
            {peers.map((s) => (
              <li key={s.slug}>
                <Link href={`/dinosaurs/${s.slug}`}>{s.name}</Link>{" "}
                <span>
                  {s.group} · {s.age}
                </span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </>
  );
}
