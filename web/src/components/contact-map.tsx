"use client";

import { useState } from "react";

// A Google Maps embed that loads only when the visitor asks for it, so nothing is sent to Google, and no
// Google cookie is set, until they press the button. The cookie banner and privacy notice do not exist yet
// (issues 43 and 88), and Johan van Zyl owns what they say. The link beside it opens the same place in Google Maps.
// The embed finds the place from the address text, so no coordinates are stored here.

export type ContactMapCopy = {
  // The address text sent to Google Maps.
  query: string;
  // The accessible name of the map frame.
  title: string;
  showLabel: string;
  linkLabel: string;
};

export function ContactMap({ copy }: { copy: ContactMapCopy }) {
  const [shown, setShown] = useState(false);
  const q = encodeURIComponent(copy.query);

  return (
    <div className="cp-map">
      {shown ? (
        <iframe
          className="cp-map-frame"
          title={copy.title}
          src={`https://www.google.com/maps?q=${q}&output=embed`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        ></iframe>
      ) : (
        <div className="cp-map-idle">
          <button type="button" className="hub-btn cp-map-btn" onClick={() => setShown(true)}>
            {copy.showLabel}
          </button>
        </div>
      )}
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
