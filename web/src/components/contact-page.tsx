import { stagger } from "@/lib/reveal";
import { ContactMap, type ContactMapCopy } from "./contact-map";
import { PageEffects } from "./page-effects";
import "./hub-page.css";
import "./contact-page.css";

// The contact page layout (page type 7). Issue 87, copy from Web Pages / ATH_PageText_Contact_T107_v0_1.md.
// It is built from the hub page styles (hub-page.css), so the hero and bands match the other pages.
// The enquiry form (section 2 of the copy file) is not built yet. It belongs in a section between the
// hero and "What happens next", and the form component already exists in enquiry-form.tsx (issue 42).

export type ContactDetail = {
  label: string;
  text: string;
  // Set for the phone and email entries, so the value is a tap-to-call or tap-to-email link.
  href?: string;
};

export type ContactCopy = {
  pageName: string;
  headline: string;
  introduction: string;
  next: { heading: string; body: string };
  details: { heading: string; items: ContactDetail[] };
  map: ContactMapCopy;
};

export function ContactPage({ copy }: { copy: ContactCopy }) {
  return (
    <main id="main" className="hub-page cp-page">
      <section className="hub-dark hub-hero hub-hero--net">
        <canvas className="net" aria-hidden="true"></canvas>
        <div className="hub-wrap">
          <p className="hub-eyebrow hub-eyebrow--dark">{copy.pageName}</p>
          <h1>{copy.headline}</h1>
          <p className="hub-lede">{copy.introduction}</p>
        </div>
      </section>

      <section className="hub-band">
        <div className="hub-wrap cp-narrow">
          <div className="hub-group">
            <h2>{copy.next.heading}</h2>
            <p className="cp-body">{copy.next.body}</p>
          </div>
        </div>
      </section>

      <section className="hub-band hub-band--off">
        <div className="hub-wrap">
          <div className="hub-group">
            <h2>{copy.details.heading}</h2>
            <ul className="hub-grid cp-details">
              {copy.details.items.map((item, n) => (
                <li key={item.label} data-reveal style={stagger(n)}>
                  <div className="hub-card">
                    <h3>{item.label}</h3>
                    <p className="hub-desc">
                      {item.href ? (
                        <a className="cp-link" href={item.href}>
                          {item.text}
                        </a>
                      ) : (
                        item.text
                      )}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
            <ContactMap copy={copy.map} />
          </div>
        </div>
      </section>
      <PageEffects />
    </main>
  );
}
