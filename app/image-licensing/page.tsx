import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/SiteShell";

export const revalidate = false;

export const metadata: Metadata = {
  title: "Image Licensing & Credits | Deep Time Studio",
  description:
    "How specimen photo credits and licences work on Deep Time Studio: per-image attribution, Creative Commons and public-domain terms, and how to request a licence or removal.",
  alternates: { canonical: "/image-licensing" },
};

export default function ImageLicensingPage() {
  return (
    <SiteShell>
      <div className="updates-page">
        <header className="updates-page__head">
          <h1 className="updates-page__title">Image Licensing &amp; Credits</h1>
          <p className="updates-page__sub">
            How to check the rights status of a specimen photo on this site, and how to
            acquire a licence for reuse.
          </p>
        </header>

        <div className="upd-entry">
          <div className="upd-entry__body">
            <h2>Per-image credits</h2>
            <p className="upd-entry__detail">
              Every taxon page in the <Link href="/archive/trilobites">visual archive</Link>{" "}
              shows its specimen photos with a caption. Image captions are labelled{" "}
              <strong>Source: deep-time-studio.com</strong> and{" "}
              <strong>Licence: deep-time-studio.com</strong>, and the same information is
              published in the page&apos;s structured data (<code>creator</code>,{" "}
              <code>copyrightNotice</code>, <code>license</code>,{" "}
              <code>acquireLicensePage</code>).
            </p>

            <h2>Image use</h2>
            <p className="upd-entry__detail">
              Images on Deep Time Studio are presented for educational and reference
              purposes and are credited to the deep-time-studio.com source label. If you
              want to reuse a photo, or you are a rights holder and want it reviewed or
              removed, contact us through the shop contact route on{" "}
              <Link href="/shop">our shop page</Link> with the taxon page URL and photo
              number.
            </p>

            <h2>Our own material</h2>
            <p className="upd-entry__detail">
              Text, rankings, collection-path guides and page design on Deep Time Studio are
              © Deep Time Studio. Short quotations with a link back are welcome; wholesale
              copying of the archive or guides is not.
            </p>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
