import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/SiteShell";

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
              shows its specimen photos with a caption. Where the photographer, licence and
              source are known, the caption states them in the form “Photo: &lt;creator&gt;
              via &lt;source&gt; (&lt;licence&gt;). Source: &lt;link&gt;”, and the same
              information is published in the page&apos;s structured data
              (<code>creator</code>, <code>copyrightNotice</code>, <code>license</code>,{" "}
              <code>acquireLicensePage</code>). The source link is the page where the
              original image and its licence terms can be obtained.
            </p>

            <h2>Creative Commons and public-domain images</h2>
            <p className="upd-entry__detail">
              Many archive photos are openly licensed (CC0, CC BY, CC BY-SA, public domain)
              via Wikimedia Commons, GBIF and museum open-data programmes. For those images
              you may reuse the photo under the terms of its licence — follow the source
              link in the caption and the licence deed (for example{" "}
              <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a> or{" "}
              <a href="https://creativecommons.org/publicdomain/zero/1.0/">CC0</a>) and keep
              the stated attribution. Deep Time Studio does not grant rights in third-party
              images beyond what their licences already allow.
            </p>

            <h2>Legacy archive images</h2>
            <p className="upd-entry__detail">
              Some older archive photos were compiled for fossil identification before
              per-image credit recording began, so their captions may not name a creator or
              licence. Rights in those images remain with their original holders; their
              presence here is not a licence to reuse them. If you are a rights holder, or
              you want to reuse such an image, contact us through the shop contact route on{" "}
              <Link href="/shop">our shop page</Link> with the taxon page URL and photo
              number, and we will help identify the source, arrange permission where we
              can, or remove the image on request.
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
