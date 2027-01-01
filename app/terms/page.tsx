import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/SiteShell";

export const revalidate = false;

export const metadata: Metadata = {
  title: "Terms of Use & Affiliate Disclosure | Deep Time Studio",
  description:
    "Terms of use for Deep Time Studio, including our eBay Partner Network affiliate disclosure and content licensing notes.",
  alternates: { canonical: "/terms" },
};

const UPDATED = "December 27, 2026";

export default function TermsPage() {
  return (
    <SiteShell>
      <div className="updates-page">
        <header className="updates-page__head">
          <h1 className="updates-page__title">Terms of Use</h1>
          <p className="updates-page__sub">Last updated: {UPDATED}</p>
        </header>

        <div className="upd-entry">
          <div className="upd-entry__body">
            <h2>1. About these terms</h2>
            <p className="upd-entry__detail">
              By using deep-time-studio.com you agree to these terms. Deep Time Studio is a free
              educational fossil archive with identification and collector tools. If you do not
              agree with any part of these terms, please do not use the site.
            </p>

            <h2>2. Educational content, not professional advice</h2>
            <p className="upd-entry__detail">
              Species information, identification results, and price figures are provided for
              general educational purposes. Identification tools narrow down likely candidates;
              they do not guarantee a correct species determination. Prices shown are typical
              marketplace levels sampled from live listings and change over time — they are not
              appraisals, offers, or guarantees of value. We never judge whether a specific
              specimen for sale is authentic, restored, or legally exported; buyers should verify
              provenance, restoration, and export legality with the seller before purchasing.
            </p>

            <h2>3. Affiliate disclosure</h2>
            <p className="upd-entry__detail">
              Deep Time Studio is a participant in the{" "}
              <strong>eBay Partner Network</strong>. When you click a link to eBay on this site
              and make a qualifying purchase, we may earn a commission at no extra cost to you.
              Prices and availability shown here are sampled from eBay listings and may differ
              from the live listing at the moment you click. We do not sell fossils ourselves and
              are not a party to any transaction between you and a marketplace seller. Advertising
              on this site is served by Google AdSense; see our{" "}
              <Link href="/privacy">Privacy Policy</Link> for how advertising cookies work.
            </p>

            <h2>4. Content and licensing</h2>
            <p className="upd-entry__detail">
              Original text and tools on this site belong to Deep Time Studio. Taxonomic and
              distribution data come from the Paleobiology Database under CC BY 4.0. Photographs
              and restorations are used under their individual open licences (public domain, CC0,
              CC BY, CC BY-SA) with author and source credited on each page; a small number of
              dinosaur cover images are AI-generated transcriptions of openly licensed references
              and are labelled as such. See our{" "}
              <Link href="/image-licensing">image licensing page</Link> for details. If you
              believe any content infringes your rights, contact us and we will review and remove
              it promptly where appropriate.
            </p>

            <h2>5. Acceptable use</h2>
            <ul className="upd-entry__list">
              <li>Do not scrape the site in a way that degrades service for other visitors.</li>
              <li>Do not misrepresent identification results or prices from this site as certified appraisals.</li>
              <li>Do not use the site for any unlawful purpose, including trade in illegally exported fossils.</li>
            </ul>

            <h2>6. External links</h2>
            <p className="upd-entry__detail">
              This site links to external websites, including eBay and our store on Gumroad. We
              are not responsible for the content, prices, or practices of external sites; their
              own terms and privacy policies apply once you leave this site.
            </p>

            <h2>7. Limitation of liability</h2>
            <p className="upd-entry__detail">
              The site is provided &quot;as is&quot; without warranties of any kind. To the extent
              permitted by law, Deep Time Studio is not liable for losses arising from reliance on
              identification results, price figures, or third-party listings linked from this site.
            </p>

            <h2>8. Changes and contact</h2>
            <p className="upd-entry__detail">
              We may update these terms as the site evolves; the date above reflects the most
              recent revision. Questions about these terms can be sent via our{" "}
              <Link href="/contact">contact page</Link>.
            </p>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
