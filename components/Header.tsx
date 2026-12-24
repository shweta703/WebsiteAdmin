"use client";

import { forwardRef, useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import { useCalmMotion } from "@/lib/useCalmMotion";
import { nav, site, type NavChild, type NavItem } from "@/content/home";
import { newTabProps } from "@/lib/links";

function isCurrent(href: string, pathname: string) {
  if (!href.startsWith("/")) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

const linkClass =
  "relative inline-flex items-center py-1 text-sm font-medium text-deep after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-teal after:transition-transform after:duration-300 hover:after:scale-x-100";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuId = useId();
  const reduce = useCalmMotion();
  const pathname = usePathname();

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-deep/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 lg:h-20 lg:gap-4">
        <Link href="/" aria-label="Maithree home" className="inline-flex shrink-0">
          <Image
            src={site.logo.src}
            alt=""
            width={site.logo.width}
            height={site.logo.height}
            quality={90}
            priority
            sizes="(max-width: 1023px) 66px, 83px"
            className="h-[52px] w-auto object-contain lg:h-[68px]"
          />
        </Link>

        <div className="hidden items-center gap-6 lg:flex">
          <nav className="flex items-center gap-6" aria-label="Main">
            {nav.map((item) => (
              <DesktopItem key={item.label} item={item} pathname={pathname} />
            ))}
          </nav>
          <DonateLink reduce={Boolean(reduce)} />
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-11 items-center justify-center lg:hidden"
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
          <span aria-hidden="true" className="flex w-6 flex-col gap-1.5">
            <span
              className={`block h-px w-full bg-deep transition-transform duration-200 ${
                menuOpen ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`block h-px w-full bg-deep transition-transform duration-200 ${
                menuOpen ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      {menuOpen ? (
        <nav id={menuId} className="border-t border-deep/10 bg-white px-4 lg:hidden" aria-label="Mobile">
          <ul>
            {nav.map((item) => (
              <MobileItem
                key={item.label}
                item={item}
                pathname={pathname}
                onNavigate={() => setMenuOpen(false)}
              />
            ))}
          </ul>
          <div className="py-4">
            <DonateLink reduce={Boolean(reduce)} onClick={() => setMenuOpen(false)} />
          </div>
        </nav>
      ) : null}
    </header>
  );
}

function DonateLink({ reduce, onClick }: { reduce: boolean; onClick?: () => void }) {
  const className =
    "inline-flex items-center justify-center rounded-full bg-sunshine px-5 py-2 text-sm font-medium text-deep";
  const motionProps = {
    whileHover: reduce ? undefined : { scale: 1.03 },
    whileTap: reduce ? undefined : { scale: 0.97 },
    transition: { duration: 0.2, ease: "easeOut" as const } };

  if (!site.donationExternal && site.donationUrl.startsWith("/")) {
    return (
      <motion.div className="inline-flex" {...motionProps}>
        <Link href={site.donationUrl} onClick={onClick} className={className}>
          Donate Now
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.a
      href={site.donationUrl}
      {...newTabProps(site.donationExternal)}
      onClick={onClick}
      className={className}
      {...motionProps}
    >
      Donate Now
    </motion.a>
  );
}

const NavLink = forwardRef<HTMLAnchorElement, React.ComponentProps<typeof Link>>(function NavLink(
  { href, className, children, ...props },
  ref,
) {
  if (href.toString().startsWith("/")) {
    return (
      <Link ref={ref} href={href} className={className} {...props}>
        {children}
      </Link>
    );
  }
  return (
    <a ref={ref} href={href.toString()} className={className} {...props}>
      {children}
    </a>
  );
});

const closeDelay = 180;

function canHover() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

function MenuChevron({ open, reduce }: { open: boolean; reduce: boolean }) {
  return (
    <ChevronDown
      aria-hidden="true"
      className={`h-4 w-4 ${reduce ? "" : "transition-transform duration-200"} ${open ? "rotate-180" : ""}`}
    />
  );
}

function MobileItem({
  item,
  pathname,
  onNavigate }: {
  item: NavItem;
  pathname: string;
  onNavigate: () => void;
}) {
  const [open, setOpen] = useState(false);
  const reduce = useCalmMotion();
  const panelId = useId();
  const current = isCurrent(item.href, pathname);
  const hasChildren = Boolean(item.children?.length);

  return (
    <li className="border-b border-deep/10">
      <div className="flex items-center">
        <NavLink
          href={item.href}
          {...newTabProps(Boolean(item.external))}
          aria-current={current ? "page" : undefined}
          className={`block flex-1 py-3 text-lg ${current ? "text-teal" : "text-deep"}`}
          onClick={onNavigate}
        >
          {item.label}
        </NavLink>
        {hasChildren ? (
          <button
            type="button"
            className={`inline-flex h-11 w-11 items-center justify-center ${current || open ? "text-teal" : "text-deep"}`}
            aria-haspopup="menu"
            aria-expanded={open}
            aria-controls={panelId}
            aria-label={`${item.label} menu`}
            onClick={() => setOpen((value) => !value)}
          >
            <MenuChevron open={open} reduce={Boolean(reduce)} />
          </button>
        ) : null}
      </div>
      {hasChildren && open ? (
        <ul id={panelId} role="menu" className="pb-2">
          {item.children?.map((child) => (
            <li key={child.href} role="none">
              <NavLink
                href={child.href}
                {...newTabProps(Boolean(child.external))}
                role="menuitem"
                aria-current={isCurrent(child.href, pathname) ? "page" : undefined}
                className="block py-3 pl-6 text-lg text-deep"
                onClick={onNavigate}
              >
                {child.label}
              </NavLink>
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function DesktopItem({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = useState(false);
  const reduce = useCalmMotion();
  const panelId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const linkRef = useRef<HTMLAnchorElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const closeTimer = useRef<number | null>(null);
  const focusFirst = useRef(false);
  const current =
    isCurrent(item.href, pathname) || item.children?.some((child) => isCurrent(child.href, pathname))
      ? "page"
      : undefined;
  const hasChildren = Boolean(item.children?.length);

  const clearClose = () => {
    if (closeTimer.current !== null) window.clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };

  const show = () => {
    clearClose();
    setOpen(true);
  };

  const scheduleClose = () => {
    clearClose();
    closeTimer.current = window.setTimeout(() => setOpen(false), closeDelay);
  };

  useEffect(() => () => clearClose(), []);

  useEffect(() => {
    if (!open || !focusFirst.current) return;
    itemRefs.current[0]?.focus();
    focusFirst.current = false;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      linkRef.current?.focus();
    };
    const onPointer = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open]);

  const onTriggerKey = (event: React.KeyboardEvent<HTMLElement>) => {
    if (!hasChildren) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusFirst.current = true;
      show();
      if (open) itemRefs.current[0]?.focus();
    }
    if (event.key === "Escape") {
      setOpen(false);
    }
  };

  const onItemKey = (event: React.KeyboardEvent<HTMLAnchorElement>, index: number, count: number) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      itemRefs.current[(index + 1) % count]?.focus();
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (index === 0) linkRef.current?.focus();
      else itemRefs.current[index - 1]?.focus();
    }
    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      linkRef.current?.focus();
    }
  };

  if (!hasChildren) {
    return (
      <NavLink
        href={item.href}
        {...newTabProps(Boolean(item.external))}
        aria-current={current}
        className={`${linkClass} aria-current:after:scale-x-100`}
      >
        {item.label}
      </NavLink>
    );
  }

  return (
    <div
      ref={wrapperRef}
      className="group relative"
      onMouseEnter={() => {
        if (canHover()) show();
      }}
      onMouseLeave={() => {
        if (canHover()) scheduleClose();
      }}
    >
      <span className="inline-flex items-center">
        <NavLink
          ref={linkRef}
          href={item.href}
          {...newTabProps(Boolean(item.external))}
          aria-current={current}
          className={`${linkClass} group-hover:text-teal group-hover:after:scale-x-100 aria-current:text-teal aria-current:after:scale-x-100`}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) show();
          }}
          onBlur={(event) => {
            if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) scheduleClose();
          }}
          onKeyDown={onTriggerKey}
        >
          {item.label}
        </NavLink>
        <button
          type="button"
          className={`inline-flex h-8 w-8 items-center justify-center rounded-full group-hover:text-teal ${
            current || open ? "text-teal" : "text-deep"
          }`}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={`${item.label} menu`}
          onClick={() => {
            clearClose();
            setOpen((value) => !value);
          }}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) show();
          }}
          onBlur={(event) => {
            if (!wrapperRef.current?.contains(event.relatedTarget as Node | null)) scheduleClose();
          }}
          onKeyDown={onTriggerKey}
        >
          <MenuChevron open={open} reduce={Boolean(reduce)} />
        </button>
      </span>
      {open ? (
        <div className="absolute left-0 top-full z-50 pt-2">
          <motion.ul
            id={panelId}
            role="menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="min-w-[200px] rounded-xl bg-white p-2 shadow-soft"
          >
            {item.children?.map((child, index) => (
              <MenuItem
                key={child.href}
                child={child}
                pathname={pathname}
                index={index}
                count={item.children?.length ?? 0}
                itemRef={(node) => {
                  itemRefs.current[index] = node;
                }}
                onKeyDown={onItemKey}
                onChoose={() => setOpen(false)}
              />
            ))}
          </motion.ul>
        </div>
      ) : null}
    </div>
  );
}

function MenuItem({
  child,
  pathname,
  index,
  count,
  itemRef,
  onKeyDown,
  onChoose }: {
  child: NavChild;
  pathname: string;
  index: number;
  count: number;
  itemRef: (node: HTMLAnchorElement | null) => void;
  onKeyDown: (event: React.KeyboardEvent<HTMLAnchorElement>, index: number, count: number) => void;
  onChoose: () => void;
}) {
  const current = isCurrent(child.href, pathname);
  return (
    <li role="none">
      <NavLink
        ref={itemRef}
        href={child.href}
        {...newTabProps(Boolean(child.external))}
        role="menuitem"
        aria-current={current ? "page" : undefined}
        className={`block rounded-lg px-4 py-3 text-sm font-medium hover:bg-mint hover:text-teal ${
          current ? "bg-mint text-teal" : "text-deep"
        }`}
        onClick={onChoose}
        onKeyDown={(event) => onKeyDown(event, index, count)}
      >
        {child.label}
      </NavLink>
    </li>
  );
}
