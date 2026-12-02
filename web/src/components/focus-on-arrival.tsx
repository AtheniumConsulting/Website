"use client";

import { useEffect } from "react";

// Moves focus to a heading when the page opens, so a screen reader announces it after a redirect, such as the one from the enquiry form.
export function FocusOnArrival({ targetId }: { targetId: string }) {
  useEffect(() => {
    document.getElementById(targetId)?.focus({ preventScroll: true });
  }, [targetId]);

  return null;
}
