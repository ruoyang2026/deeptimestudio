// Visible FAQ block + FAQPage JSON-LD for species pages (2026-12-28).
// Schema is generated from the exact items rendered below, so the two
// can never drift. Items come from lib/speciesFaq.ts (or hand-written
// cluster FAQs merged in by the page).
import { faqPageSchema, type FaqItem } from "../../lib/speciesFaq";

export default function SpeciesFaq({
  name,
  faq,
}: {
  name: string;
  faq: FaqItem[];
}) {
  if (!faq.length) return null;
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageSchema(faq)) }}
      />
      <section className="dino-facts" aria-label="Frequently asked questions">
        <h2>{name} questions, answered</h2>
        <dl className="guide__faq">
          {faq.map((f) => (
            <div key={f.q}>
              <dt>{f.q}</dt>
              <dd>{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
