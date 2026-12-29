"use client";

import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { footer, nav, site, social } from "@/content/home";
import { newTabProps } from "@/lib/links";
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
  YouTubeIcon,
} from "@/components/SocialIcons";

const socialIcons = {
  Facebook: FacebookIcon,
  YouTube: YouTubeIcon,
  Instagram: InstagramIcon,
  LinkedIn: LinkedInIcon,
  WhatsApp: WhatsAppIcon,
} as const;

const poweredBy = "Asteya Services";

export function Footer() {
  const copyrightLead = site.copyright.replace(poweredBy, "").trimEnd();

  return (
    <footer className="border-t-4 border-logo-blue bg-deep pb-40 text-white lg:pb-0">
      <div className="mx-auto grid max-w-6xl items-start gap-x-10 gap-y-8 px-4 py-10 md:grid-cols-2 md:py-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)]">
        <div className="text-left">
          <div className="inline-block rounded-2xl bg-white p-3">
            <Image
              src={site.logo.src}
              alt={site.logo.alt}
              width={site.logo.width}
              height={site.logo.height}
              className="h-16 w-auto"
            />
          </div>
          <p className="mt-4 text-left text-base font-semibold leading-snug text-white">{site.tagline}</p>
        </div>

        <div>
          <h2 className="mb-3 font-heading text-lg font-bold text-white">{footer.contactTitle}</h2>
          <ul className="space-y-3">
            <li>
              <a
                href={site.mapsUrl}
                className="inline-flex items-start gap-2 text-base leading-snug text-white hover:text-sunshine"
              >
                <MapPin aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
                <span>{site.address}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex items-center gap-2 text-base leading-snug text-white hover:text-sunshine"
              >
                <Mail aria-hidden="true" className="h-5 w-5 shrink-0" />
                {site.email}
              </a>
            </li>
            <li>
              <a
                href={`tel:${site.phoneTel}`}
                className="inline-flex items-center gap-2 text-base leading-snug text-white hover:text-sunshine"
              >
                <Phone aria-hidden="true" className="h-5 w-5 shrink-0" />
                {site.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="mb-3 font-heading text-lg font-bold text-white">{footer.linksTitle}</h2>
          <ul className="space-y-2">
            {nav.map((item) => (
              <li key={item.label}>
                {item.href.startsWith("/") ? (
                  <Link
                    href={item.href}
                    className="inline-flex items-center text-base leading-snug text-white hover:text-sunshine"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    href={item.href}
                    {...newTabProps(Boolean(item.external))}
                    className="inline-flex items-center text-base leading-snug text-white hover:text-sunshine"
                  >
                    {item.label}
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="mb-3 font-heading text-lg font-bold text-white">{footer.followTitle}</h2>
          <ul className="space-y-2">
            {social.map((item) => {
              const Icon = socialIcons[item.label as keyof typeof socialIcons];
              return (
                <li key={item.label}>
                  <a
                    href={item.href}
                    className="inline-flex items-center gap-2 text-base leading-snug text-white hover:text-sunshine"
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/15 px-4 pt-5 pb-5 text-center text-sm leading-snug text-white/80">
        <p className="mb-2">
          <Link href="/user" className="hover:text-sunshine hover:underline">
            Contributor login
          </Link>
        </p>
        {copyrightLead}{" "}
        <a
          href={site.poweredByUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-sunshine hover:underline"
        >
          {poweredBy}
        </a>
      </div>
    </footer>
  );
}
