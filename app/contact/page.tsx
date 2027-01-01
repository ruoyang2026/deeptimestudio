import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "../components/SiteShell";

export const revalidate = false;

export const metadata: Metadata = {
  title: "Contact Deep Time Studio",
  description:
    "Contact Deep Time Studio: questions about fossil identification, corrections, image credits, or partnership enquiries.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <SiteShell>
      <div className="updates-page">
        <header className="updates-page__head">
          <h1 className="updates-page__title">Contact</h1>
          <p className="updates-page__sub">We read every message and reply as time allows.</p>
        </header>

        <div className="upd-entry">
          <div className="upd-entry__body">
            <h2>Email</h2>
            <p className="upd-entry__detail">
              The best way to reach us is by email:{" "}
              <a href="mailto:yang1955xiaoming@gmail.com">yang1955xiaoming@gmail.com</a>
            </p>

            <h2>What to write about</h2>
            <ul className="upd-entry__list">
              <li>
                <strong>Identification help</strong> — if the{" "}
                <Link href="/identify">identification hub</Link> left you between two candidates,
                send clear photos (top, side, and underside, with a coin or ruler for scale) and
                where the fossil was found or bought.
              </li>
              <li>
                <strong>Corrections</strong> — a wrong age, locality, name, or image credit. Please
                include the page URL and, if possible, a source we can check.
              </li>
              <li>
                <strong>Image credits and licensing</strong> — questions about any photograph or
                restoration on the site; see also our{" "}
                <Link href="/image-licensing">image licensing page</Link>.
              </li>
              <li>
                <strong>Partnerships</strong> — fossil retailers, museums, and educators interested
                in working with the archive or the collector tools.
              </li>
            </ul>

            <h2>Please note</h2>
            <p className="upd-entry__detail">
              We do not buy or sell fossils, and we cannot authenticate or value a specific
              specimen from photos alone. Price figures on this site are typical marketplace
              levels for a species, not appraisals of individual pieces.
            </p>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
