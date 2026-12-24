"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ExternalLink, FileText, X } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { impactReport } from "@/content/impactReport";
import { easeOutSoft, scaleIn, still } from "@/lib/motion";

type Phase = "boot" | "waiting" | "auto" | "closed" | "open";

function readDismissed(): boolean {
  try {
    return sessionStorage.getItem(impactReport.storageKey) === "1";
  } catch {
    return false;
  }
}

function writeDismissed() {
  try {
    sessionStorage.setItem(impactReport.storageKey, "1");
  } catch {
    /* storage may be blocked; popup still works for this page load */
  }
}

export function ImpactReportPopup() {
  const reduce = useCalmMotion();
  const pathname = usePathname();
  const initialPathRef = useRef(pathname);
  const [phase, setPhase] = useState<Phase>("boot");
  const [mounted, setMounted] = useState(false);
  const [otherModalOpen, setOtherModalOpen] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLAnchorElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const reopenRef = useRef<HTMLButtonElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const headingDomId = impactReport.headingId || titleId;

  const isOpen = phase === "auto" || phase === "open";
  const showIcon = phase === "closed" && !isOpen && !otherModalOpen;

  useEffect(() => {
    setMounted(true);
    // Decide once on first client mount: never re-auto-open on route changes.
    if (readDismissed()) {
      setPhase("closed");
      return;
    }
    if (initialPathRef.current === "/") {
      setPhase("waiting");
      const timer = window.setTimeout(() => {
        setPhase("auto");
      }, impactReport.openDelayMs);
      return () => window.clearTimeout(timer);
    }
    // Other routes: icon from the start; do not mark the session dismissed.
    setPhase("closed");
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const checkOtherModal = () => {
      const dialogs = document.querySelectorAll<HTMLElement>('[role="dialog"][aria-modal="true"]');
      let other = false;
      dialogs.forEach((node) => {
        if (node !== dialogRef.current) other = true;
      });
      setOtherModalOpen(other);
    };
    checkOtherModal();
    const observer = new MutationObserver(checkOtherModal);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });
    return () => observer.disconnect();
  }, [mounted, isOpen]);

  const close = useCallback(() => {
    writeDismissed();
    setPhase("closed");
  }, []);

  const open = useCallback(() => {
    setPhase("open");
  }, []);

  const onViewClick = useCallback(() => {
    // Do not preventDefault — the link opens the PDF in a new tab for viewing.
    close();
  }, [close]);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      previouslyFocused.current = document.activeElement as HTMLElement | null;
      const focusTimer = window.setTimeout(() => {
        (primaryRef.current ?? closeRef.current)?.focus();
      }, 30);
      return () => window.clearTimeout(focusTimer);
    }
    if (phase === "closed") {
      const target = reopenRef.current ?? previouslyFocused.current;
      window.setTimeout(() => target?.focus(), 30);
    }
  }, [isOpen, phase]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, close]);

  const trapFocus = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "Tab" || !dialogRef.current) return;
    const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    );
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  if (!mounted) return null;

  const cardVariants = reduce ? still : scaleIn;
  const fadeVariants = reduce
    ? still
    : {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { duration: 0.45, ease: easeOutSoft } } };
  const iconVariants = reduce
    ? still
    : {
        hidden: { opacity: 0, scale: 0.85 },
        show: {
          opacity: 1,
          scale: 1,
          transition: { duration: 0.45, ease: easeOutSoft } } };

  return (
    <>
      <AnimatePresence>
        {isOpen ? (
          <motion.div
            key="impact-report-overlay"
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            initial="hidden"
            animate="show"
            exit="hidden"
            variants={fadeVariants}
          >
            <button
              type="button"
              tabIndex={-1}
              aria-label={impactReport.closeLabel}
              className="absolute inset-0 bg-black/40"
              onClick={close}
            />
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-labelledby={headingDomId}
              variants={cardVariants}
              initial="hidden"
              animate="show"
              exit="hidden"
              onKeyDown={trapFocus}
              className="relative z-[61] flex w-[min(92vw,360px)] max-h-[calc(100dvh-32px)] flex-col overflow-hidden rounded-3xl bg-white px-5 py-5 shadow-soft sm:px-6 sm:py-6 [@media(max-height:640px)]:gap-0 [@media(max-height:640px)]:px-4 [@media(max-height:640px)]:py-4"
            >
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label={impactReport.closeLabel}
                className="absolute right-1.5 top-1.5 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full text-deep hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-blue-light"
              >
                <X aria-hidden="true" className="h-5 w-5" />
              </button>

              <div className="mx-auto flex h-16 w-full items-center justify-center sm:h-[4.5rem] [@media(max-height:640px)]:h-14">
                <Image
                  src={impactReport.logoSrc}
                  alt={impactReport.logoAlt}
                  width={impactReport.logoWidth}
                  height={impactReport.logoHeight}
                  quality={90}
                  sizes="(max-width: 390px) 64px, 88px"
                  className="h-16 w-auto max-w-[11rem] object-contain sm:h-[4.5rem] [@media(max-height:640px)]:h-14"
                />
              </div>

              <p className="mt-3 text-center text-[13px] font-semibold uppercase tracking-wide text-teal [@media(max-height:640px)]:mt-2">
                {impactReport.label}
              </p>
              <h2
                id={headingDomId}
                className="mt-1.5 text-center font-heading text-[22px] font-bold leading-snug text-deep sm:text-2xl [@media(max-height:640px)]:mt-1"
              >
                {impactReport.heading}
                <span
                  aria-hidden="true"
                  className="mx-auto mt-2 block h-0.5 w-12 rounded-full bg-logo-blue [@media(max-height:640px)]:hidden"
                />
              </h2>
              <p className="mt-2.5 text-center text-base leading-[1.5] text-deep [@media(max-height:640px)]:mt-2">
                {impactReport.body}
              </p>

              <a
                ref={primaryRef}
                href={impactReport.pdfPath}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={impactReport.viewAriaLabel}
                onClick={onViewClick}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-teal px-4 py-3 text-center font-heading text-base font-bold text-white shadow-soft no-underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-blue-light min-[320px]:text-base max-[319px]:text-sm [@media(max-height:640px)]:mt-3"
              >
                <ExternalLink aria-hidden="true" className="h-4 w-4 shrink-0" />
                {impactReport.viewLabel}
              </a>

              <button
                type="button"
                onClick={close}
                className="mt-2 min-h-9 w-full text-center text-sm font-semibold text-teal underline decoration-teal/40 underline-offset-4 [@media(max-height:640px)]:mt-1.5"
              >
                {impactReport.laterLabel}
              </button>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {showIcon ? (
          <motion.div
            key="impact-report-reopen"
            className="fixed bottom-[calc(1.25rem+env(safe-area-inset-bottom,0px))] left-5 z-50"
            variants={iconVariants}
            initial="hidden"
            animate="show"
            exit="hidden"
          >
            <motion.button
              ref={reopenRef}
              type="button"
              onClick={open}
              aria-label={impactReport.reopenLabel}
              className="group relative inline-flex h-[52px] w-[52px] items-center justify-center rounded-full bg-teal text-white shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-blue-light"
              whileHover={reduce ? undefined : { scale: 1.03 }}
              whileTap={reduce ? undefined : { scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
            >
              <FileText aria-hidden="true" className="h-6 w-6" />
              <span className="pointer-events-none absolute left-[calc(100%+0.5rem)] top-1/2 hidden -translate-y-1/2 whitespace-nowrap rounded-full bg-deep px-3 py-1.5 font-heading text-sm font-bold text-white opacity-0 shadow-soft transition duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 md:inline-block">
                {impactReport.reopenHoverLabel}
              </span>
            </motion.button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
