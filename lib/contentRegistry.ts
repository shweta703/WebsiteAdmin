/**
 * Every section the admin panel can edit, grouped by page.
 *
 * Each `value` is the live object exported from `content/*`. Saved edits are
 * written into these objects in place (see `applyContent`), so components keep
 * importing content exactly as before.
 *
 * Only objects and arrays can be listed here. A plain string or number export
 * cannot be changed in place.
 */
import * as home from "@/content/home";
import * as about from "@/content/about";
import * as program from "@/content/program";
import * as gallery from "@/content/gallery";
import * as team from "@/content/team";
import * as aakruti from "@/content/aakruti";
import * as donors from "@/content/donors";
import * as donation from "@/content/donation";
import * as contact from "@/content/contact";
import * as impactReport from "@/content/impactReport";
import * as liveImpact from "@/content/liveImpact";

export type ContentSection = {
  key: string;
  label: string;
  value: object;
};

export type ContentPage = {
  id: string;
  label: string;
  path: string;
  sections: ContentSection[];
};

export type ContentSnapshot = Record<string, Record<string, unknown>>;

function section(key: string, label: string, value: object): ContentSection {
  return { key, label, value };
}

export const contentPages: ContentPage[] = [
  {
    id: "home",
    label: "Home page & whole site",
    path: "/",
    sections: [
      section("site", "Site details: contact, address, logo, copyright", home.site),
      section("nav", "Main menu", home.nav),
      section("social", "Social media links", home.social),
      section("marquee", "Scrolling top bar", home.marquee),
      section("hero", "Hero (top of home page)", home.hero),
      section("whoWeAre", "Who We Are", home.whoWeAre),
      section("services", "Our Services", home.services),
      section("impact", "Impact in Numbers", home.impact),
      section("quote", "Quote banner", home.quote),
      section("whyChoose", "Why Choose Maithree", home.whyChoose),
      section("cta", "Be Part of the Change (bottom of every page)", home.cta),
      section("footer", "Footer headings", home.footer),
    ],
  },
  {
    id: "about",
    label: "About page",
    path: "/about/",
    sections: [
      section("aboutHeader", "Page header", about.aboutHeader),
      section("whoWeAre", "Who We Are", about.whoWeAre),
      section("vision", "Our Vision", about.vision),
      section("mission", "Our Mission", about.mission),
      section("journey", "Our Journey", about.journey),
      section("objectives", "Objectives at Work", about.objectives),
      section("howWeDo", "How We Do", about.howWeDo),
      section("gallery", "Gallery link", about.gallery),
      section("partnersSection", "Well-Wishers & Partners text", about.partnersSection),
      section("partners", "Partner logos (scrolling strip)", about.partners),
      section("aboutImages", "Page photos", about.aboutImages),
    ],
  },
  {
    id: "program",
    label: "Program page",
    path: "/program/",
    sections: [
      section("programHeader", "Page header", program.programHeader),
      section("programOverview", "Programs overview cards", program.programOverview),
      section("specialEducation", "Special Education", program.specialEducation),
      section("vocationalTraining", "Vocational Training", program.vocationalTraining),
      section("assistedEmployment", "Vocation & Assisted Employment", program.assistedEmployment),
      section("residentialCare", "Residential Care", program.residentialCare),
      section("whyPrograms", "Why Our Programs Matter", program.whyPrograms),
      section("supportLine", "Donate button label", program.supportLine),
    ],
  },
  {
    id: "gallery",
    label: "Gallery page",
    path: "/gallery/",
    sections: [
      section("galleryIntro", "Page header & story", gallery.galleryIntro),
      section("galleryAlbums", "Albums", gallery.galleryAlbums),
      section("galleryImages", "Photos", gallery.galleryImages),
    ],
  },
  {
    id: "team",
    label: "Our Team page",
    path: "/our-team/",
    sections: [
      section("teamHeader", "Page header", team.teamHeader),
      section("teamAnchors", "Section shortcut buttons", team.teamAnchors),
      section("executiveLeadership", "Executive team (three rows)", team.executiveLeadership),
      section("teamSections", "Other team sections", team.teamSections),
    ],
  },
  {
    id: "aakruti",
    label: "Aakruti page",
    path: "/aakruti/",
    sections: [
      section("aakrutiHeader", "Page header", aakruti.aakrutiHeader),
      section("brandStory", "The Brand Story", aakruti.brandStory),
      section("philosophy", "Our Philosophy", aakruti.philosophy),
      section("process", "Our Process", aakruti.process),
      section("creations", "Our Creations (products)", aakruti.creations),
      section("whyAakruti", "Why Choose Aakruti", aakruti.whyAakruti),
      section("aakrutiClose", "Closing section", aakruti.aakrutiClose),
    ],
  },
  {
    id: "donors",
    label: "Our Supporters page",
    path: "/our-donor/",
    sections: [
      section("donorsHeader", "Page header", donors.donorsHeader),
      section("partnersInImpact", "Partners in Impact", donors.partnersInImpact),
      section("wellWishers", "Well-Wishers & Partners text", donors.wellWishers),
      section("wallPartners", "Partner logo wall", donors.wallPartners),
    ],
  },
  {
    id: "donation",
    label: "Donation page",
    path: "/donation/",
    sections: [
      section("donationHeader", "Page header", donation.donationHeader),
      section("donationIntro", "Introduction", donation.donationIntro),
      section("donationImpact", "Impact in Numbers heading", donation.donationImpact),
      section("waysToGive", "Ways to Give", donation.waysToGive),
      section("donationPayment", "Online payment link", donation.donationPayment),
    ],
  },
  {
    id: "contact",
    label: "Contact page",
    path: "/contact/",
    sections: [
      section("contactHeader", "Page header", contact.contactHeader),
      section("reachOut", "Reach Out to Us", contact.reachOut),
      section("headOffice", "Head office", contact.headOffice),
      section("whyContact", "Why contact us", contact.whyContact),
      section("centresSection", "Centres heading", contact.centresSection),
      section("centreGroups", "Centres (schools, vocation centres, homes)", contact.centreGroups),
      section("followUs", "Follow Our Journey", contact.followUs),
    ],
  },
  {
    id: "liveImpact",
    label: "Live Impact page",
    path: "/live-impact/",
    sections: [section("liveImpactIntro", "Page header and empty message", liveImpact.liveImpactIntro)],
  },
  {
    id: "impactReport",
    label: "Impact Report popup",
    path: "/",
    sections: [section("impactReport", "Impact Report popup", impactReport.impactReport)],
  },
];

export function ensureLiveImpactNav() {
  const exists = home.nav.some((item) => item.href === "/live-impact" || item.label === "Live Impact");
  if (exists) return;
  const contactIndex = home.nav.findIndex((item) => item.label === "Contact");
  const item = { label: "Live Impact", href: "/live-impact" };
  if (contactIndex >= 0) home.nav.splice(contactIndex, 0, item);
  else home.nav.push(item);
}

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

let defaults: ContentSnapshot | null = null;

/** The content built into the site, captured before any saved edits are applied. */
export function getDefaultContent(): ContentSnapshot {
  if (!defaults) {
    defaults = {};
    for (const page of contentPages) {
      defaults[page.id] = {};
      for (const item of page.sections) {
        defaults[page.id][item.key] = clone(item.value);
      }
    }
  }
  return clone(defaults);
}

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Saved edits are typed by an admin, so block script links before they reach an href. */
function stripScriptUrls(value: unknown): unknown {
  if (typeof value === "string") {
    return /^\s*(javascript|vbscript|data:text\/html)/i.test(value) ? "#" : value;
  }
  if (Array.isArray(value)) return value.map(stripScriptUrls);
  if (isPlainObject(value)) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, stripScriptUrls(v)]));
  }
  return value;
}

function replaceInPlace(target: object, source: unknown) {
  if (Array.isArray(target)) {
    if (!Array.isArray(source)) return false;
    target.length = 0;
    target.push(...source);
    return true;
  }
  if (!isPlainObject(source)) return false;
  const record = target as Record<string, unknown>;
  for (const key of Object.keys(record)) {
    if (!(key in source)) delete record[key];
  }
  Object.assign(record, source);
  return true;
}

/** Overlay saved content on top of the built-in defaults, section by section. */
export function mergeWithDefaults(saved: unknown): ContentSnapshot {
  const merged = getDefaultContent();
  if (!isPlainObject(saved)) return merged;
  for (const page of contentPages) {
    const savedPage = saved[page.id];
    if (!isPlainObject(savedPage)) continue;
    for (const item of page.sections) {
      const value = savedPage[item.key];
      if (value === undefined) continue;
      if (Array.isArray(value) !== Array.isArray(merged[page.id][item.key])) continue;
      merged[page.id][item.key] = value;
    }
  }
  return merged;
}

/** Write saved content into the exported content objects. Returns true when anything changed. */
export function applyContent(saved: unknown): boolean {
  const before = JSON.stringify(getDefaultContent());
  const merged = mergeWithDefaults(saved);
  if (JSON.stringify(merged) === before) return false;

  for (const page of contentPages) {
    for (const item of page.sections) {
      replaceInPlace(item.value, stripScriptUrls(clone(merged[page.id][item.key])));
    }
  }
  ensureLiveImpactNav();
  return true;
}
