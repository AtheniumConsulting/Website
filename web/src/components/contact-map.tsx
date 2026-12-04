// A Google Maps embed under the office details. It shows as soon as the page loads, as the owner asked on 4 December 2026.
// That means Google receives the visitor's request and may set cookies when the Contact page opens. The cookie banner and
// privacy notice do not exist yet (issues 43 and 88), and Johan van Zyl owns what they say about it.
// The embed finds the place from the address text, so no coordinates are stored here. The link beside it opens the same place in Google Maps.

export type ContactMapCopy = {
  // The address text sent to Google Maps.
  query: string;
  // The accessible name of the map frame.
  title: string;
  linkLabel: string;
};

export function ContactMap({ copy }: { copy: ContactMapCopy }) {
  const q = encodeURIComponent(copy.query);

  return (
    <div className="cp-map">
      <iframe
        className="cp-map-frame"
        title={copy.title}
        src={`https://www.google.com/maps?q=${q}&output=embed`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        allowFullScreen
      ></iframe>
      <p className="cp-map-link">
        <a
          className="cp-link hub-link"
          href={`https://www.google.com/maps/search/?api=1&query=${q}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {copy.linkLabel} <span aria-hidden="true">&rarr;</span>
        </a>
      </p>
    </div>
  );
}
