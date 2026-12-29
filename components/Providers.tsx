"use client";

import { Fragment, useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { MotionConfig } from "framer-motion";
import { loadLiveContent } from "@/lib/liveContent";

export function isAdminPath(pathname: string | null) {
  return Boolean(pathname?.startsWith("/admin") || pathname?.startsWith("/user"));
}

export function Providers({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const admin = isAdminPath(pathname);
  const [contentVersion, setContentVersion] = useState(0);

  useEffect(() => {
    if (admin) return;
    let active = true;
    loadLiveContent().then((changed) => {
      if (active && changed) setContentVersion(1);
    });
    return () => {
      active = false;
    };
  }, [admin]);

  return (
    <MotionConfig reducedMotion="user">
      <Fragment key={contentVersion}>{children}</Fragment>
    </MotionConfig>
  );
}

/** Hides the public header, footer and popups on the admin and contributor panels. */
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (isAdminPath(pathname)) return null;
  return <>{children}</>;
}
