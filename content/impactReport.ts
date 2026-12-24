/**
 * Impact Report popup copy and asset paths (site-wide).
 * British English. Keep facts tied to the published PDF only.
 */

export const impactReport = {
  /** Public path to the PDF in /public/documents. */
  pdfPath: "/documents/impact-report.pdf",
  /**
   * Optimised Maithree logo for the popup (from /public/images/logo.png).
   * Source file was not edited; this is a separate WebP copy.
   */
  logoSrc: "/images/logo-popup.webp",
  logoAlt: "Maithree logo",
  logoWidth: 240,
  logoHeight: 198,
  /**
   * sessionStorage key used only after the visitor closes the popup,
   * so a soft navigation back to Home in the same session does not
   * force it open again. A new tab or browser session shows it on load
   * when the first route is "/".
   */
  storageKey: "maithree-impact-report-seen-v2",
  /** Short delay after mount so the hero can paint first (avoids layout jank). */
  openDelayMs: 1500,
  label: "IMPACT REPORT",
  heading: "Read our Impact Report",
  headingId: "impact-report-heading",
  body: "See how Maithree is creating opportunities, dignity and independence for individuals with intellectual and developmental disabilities.",
  viewLabel: "View Impact Report",
  viewAriaLabel: "View the impact report (opens in a new tab)",
  laterLabel: "Maybe later",
  closeLabel: "Close",
  reopenLabel: "Open the impact report",
  reopenHoverLabel: "Impact Report",
} as const;
