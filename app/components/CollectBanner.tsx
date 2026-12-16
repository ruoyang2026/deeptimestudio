/**
 * CollectBanner — homepage Collector's Guide banner (2026-12-16, approved
 * plan: homepage-collect-banner-plan.md, A+C copy). Sits under the visual
 * database banner, above the identify section. H2 (the ID hub keeps the
 * page H1), server-rendered. Node photos/prices come from
 * lib/collectTrilobites so they cannot drift from the path pages; images
 * are the self-hosted archive covers, no AI specimens. The gold path line
 * means price/difficulty rising left to right — labelled as such.
 */
import Link from "next/link";
import { COLLECT_NODES } from "../../lib/collectTrilobites";

const PATH_SLUGS = [
  "elrathia-kingii",
  "gerastos-granulosus",
  "flexicalymene-retrorsa",
  "asaphus-expansus",
  "eldredgeops-rana",
  "dicranurus-monstrosus",
];

const PERIOD: Record<string, string> = {
  "elrathia-kingii": "Cambrian",
  "gerastos-granulosus": "Devonian",
  "flexicalymene-retrorsa": "Ordovician",
  "asaphus-expansus": "Ordovician",
  "eldredgeops-rana": "Devonian",
  "dicranurus-monstrosus": "Devonian",
};

export default function CollectBanner() {
  const nodes = PATH_SLUGS.map(
    (slug) => COLLECT_NODES.find((n) => n.slug === slug)!,
  );
  return (
    <section className="collect-banner" aria-label="Collector's Guide: what fossil should you buy first?">
      <div className="collect-banner__inner">
        <p className="collect-banner__eyebrow">
          Collector&apos;s Guide &middot; Free &middot; We don&apos;t sell fossils
        </p>
        <h2 className="collect-banner__title">
          What fossil should you buy first?
        </h2>
        <p className="collect-banner__sub">
          Don&apos;t buy a fake. Don&apos;t overpay. Start with{" "}
          <em>Elrathia kingii</em>, then follow the evolution tree — 20 ranked
          picks across trilobites &amp; ammonites, scored on
          representativeness, price, rarity and fake-risk, with honest
          asking-price bands and a fake-check for every pick. A collection
          path, not a shopping list: every pick sits on the evolution tree.
        </p>

        <figure
          className="collect-path"
          role="img"
          aria-label="Trilobite collection path for beginners: Elrathia kingii to Dicranurus monstrosus, ranked picks on the evolution tree with prices"
        >
          <div className="collect-path__track">
            <svg
              className="collect-path__line"
              viewBox="0 0 1000 150"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              {/* faint evolution-tree branches behind the path */}
              <path d="M60 128 C 300 60, 650 30, 945 14" className="collect-path__branch" />
              <path d="M60 128 C 320 110, 620 78, 945 52" className="collect-path__branch" />
              <path d="M60 128 C 340 132, 640 116, 945 96" className="collect-path__branch" />
              {/* gold collection path, rising = price & difficulty */}
              <path d="M60 124 C 260 118, 420 96, 580 74 S 850 34, 945 18" className="collect-path__gold" />
            </svg>
            <ol className="collect-path__nodes">
              {nodes.map((n, i) => (
                <li
                  key={n.slug}
                  className="collect-path__node"
                  style={{ transform: `translateY(${-i * 11}px)` }}
                >
                  <Link
                    href={`/collect/trilobites/${n.slug}`}
                    className="collect-path__circle"
                    aria-label={`${n.name} buying card, typical ${n.price.typical}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/${n.cover}`}
                      alt={`${n.name} trilobite fossil`}
                      loading="lazy"
                      decoding="async"
                      width={n.coverSize[0]}
                      height={n.coverSize[1]}
                    />
                  </Link>
                  <span className="collect-path__name">
                    <em>{n.name}</em>
                  </span>
                  <span className="collect-path__meta">
                    {PERIOD[n.slug]} &middot; typical {n.price.typical}
                  </span>
                </li>
              ))}
            </ol>
          </div>
          <figcaption className="collect-path__caption">
            Cambrian &rarr; Devonian branches &middot; price &amp; difficulty
            rise along the path &middot; typical asking prices, sampled
            2026-12
          </figcaption>
        </figure>

        <div className="collect-banner__ctas">
          <Link href="/collect" className="collect-banner__cta collect-banner__cta--primary">
            See the collection path &rarr;
          </Link>
          <Link href="/collect/trilobites" className="collect-banner__cta">
            Trilobite starter 3 &middot; typical ~$70
          </Link>
        </div>
        <p className="collect-banner__stats">
          983 trilobites &middot; 1,130 ammonites &middot; 80 shark teeth in
          the archive behind every pick. Explore the{" "}
          <Link href="/collect">fossil collector&apos;s guide</Link>, the{" "}
          <Link href="/collect/trilobites">best first trilobites to buy</Link>{" "}
          and the{" "}
          <Link href="/collect/ammonites">ammonite collection path</Link>.
        </p>
      </div>
    </section>
  );
}
