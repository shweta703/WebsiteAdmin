"use client";

import { useEffect, useLayoutEffect, useState } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Device reduced-motion preference, safe for server rendering.
 * The server and the first client render both return false so the HTML matches.
 * The real setting is applied before the browser paints.
 */
export function useCalmMotion() {
  const [calm, setCalm] = useState(false);

  useIsoLayoutEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setCalm(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return calm;
}
