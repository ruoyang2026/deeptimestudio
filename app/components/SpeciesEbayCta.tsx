// eBay purchase entry on every species page (2026-12-26): shortest path
// from archive traffic to a live listing. Link goes through the shared
// ePN builder (campid in lib/affiliate.ts). Species in the sampled
// recommendation pool also show Typical ~$X · from $Y (2026-12-25 sample,
// lib/toolsDemo.ts) — no price ranges. Known zero-listing genera
// (Kootenia / Helicoprion / Terataspis, sampled 2026-12-25) get no button:
// sending buyers to an empty search burns trust.
import { ebaySearchUrl } from "../../lib/affiliate";
import { sampledPrice } from "../../lib/toolsDemo";

const ZERO_LISTED_GENERA = ["kootenia", "helicoprion", "terataspis"];

export default function SpeciesEbayCta({
  slug,
  name,
  group,
  listed,
}: {
  slug: string;
  name: string;
  group: "trilobite" | "ammonite" | "brachiopod" | "shark" | "dinosaur";
  listed?: number; // dinosaur tooth listings sampled 2026-12-26; 0 = no button
}) {
  const genus = slug.split("-")[0]?.toLowerCase() || "";
  if (ZERO_LISTED_GENERA.includes(genus)) return null;
  if (listed !== undefined && listed <= 0) return null;

  const query =
    group === "shark" || group === "dinosaur" ? `${name} tooth fossil` : `${name.replace(/ sp\.$/, "")} fossil`;
  const sampled = sampledPrice(slug, name);

  return (
    <section className="species-ebay" aria-label={`${name} fossils for sale`}>
      <div className="species-ebay__text">
        <p className="species-ebay__title">
          {group === "shark" || group === "dinosaur" ? `${name} teeth for sale` : `${name} fossils for sale`}
        </p>
        {sampled ? (
          <p className="species-ebay__price">
            Typical ~${sampled.typical.toLocaleString()}
            {sampled.low !== null ? ` · from $${sampled.low.toLocaleString()}` : ""}
            {sampled.listed > 0
              ? ` · ${sampled.listedLabel ?? sampled.listed.toLocaleString()} listed on eBay`
              : ""}
          </p>
        ) : (
          <p className="species-ebay__price">{listed ? `${listed.toLocaleString()} tooth listings on eBay · checked 2026-12-26` : "Check live listings and current prices on eBay."}</p>
        )}
      </div>
      <a
        className="td-ebay-btn species-ebay__btn"
        href={ebaySearchUrl(query)}
        target="_blank"
        rel="sponsored nofollow noopener"
        data-umami-event="species_to_ebay"
        data-umami-event-group={group}
        data-umami-event-species={slug}
      >
        See {name} fossils for sale on eBay →
      </a>
      <div className="species-ebay__checklist">
        <p className="species-ebay__checklist-title">Before you buy, check the listing for:</p>
        <ul>
          <li>Photos of the back and matrix side, not just the display face</li>
          <li>Restoration disclosed — filled cracks, rebuilt spines or teeth, paint</li>
          <li>Locality and formation named, so the piece can be cross-checked</li>
          <li>Size with a scale in frame, and shipping cost to your country</li>
        </ul>
        <p className="species-ebay__checklist-note">A seller who cannot provide these is a reason to wait for the next listing.</p>
      </div>
    </section>
  );
}
