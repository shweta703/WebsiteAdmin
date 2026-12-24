/**
 * Contact page copy and centre data, taken from the original maithree.org/contact/ page.
 * Keep each centre group in its own array so entries can be reordered or removed in one place.
 */

export type TextPart = {
  text: string;
  strong?: boolean;
};

export type Centre = {
  name: string;
  code: string;
  contact: string;
  /** Digits only after +91, e.g. "9840839246" */
  phone: string;
  email: string;
  mapUrl?: string;
};

/**
 * Map URLs taken from https://maithree.org/contact/ (Google Map button href when
 * set; otherwise the card's embedded Google Map query, which is what the live
 * page shows for centres whose button href is empty or clearly copy-pasted wrong).
 */
export const centreMaps = {
  peramburSpecial:
    "https://www.google.com/maps?q=Maithree+Special+School,+Old+No.+28,+New+No.+98,++Krishna+Doss+Road,++Mangalapuram,+Chennai-+600012",
  madhavaramSpecial:
    "https://www.google.com/maps?q=Maithree+Special+School,+No.+3,+2nd+Main+Road,+Near+N.M.+Fertility+Hospital,+Opp.+R.C.+Queen+Apartment,+K.K.R.+Nagar,+Madhavaram,+Chennai-+600060",
  nesapakkamSpecial:
    "https://www.google.com/maps?q=Maithree+Special+School,+No.+5,+Pallavan+Salai,+Nesapakkam,++Chennai-+600078",
  ullagaramSpecial:
    "https://www.google.com/maps/place/Maithree+Special+School(ullagaram)/@12.9750323,80.1949262,17z/data=!3m1!4b1!4m6!3m5!1s0x3a525d1ffdeb5223:0xf2dd8388a0582a05!8m2!3d12.9750323!4d80.1975011!16s%2Fg%2F11fmrq1dcw",
  tambaramEastSpecial:
    "https://www.google.com/maps?q=Maithree+Special+School,+No.+10,+Tan+Avenue,+Prashanti+Colony,+Near+Guruvayoorappan+Temple,+Rajakeelpakkam,+Chennai-+600073",
  tambaramWestSpecial:
    "https://www.google.com/maps?q=Maithree+Special+School,+No.+10,+Sharmila+Street,+Kamakshi+Colony,+Chitalapakkam,+Chennai-+600047",
  csiSpecial:
    "https://www.google.com/maps?q=CSI+School+for+IDD+Supported+by+Maithree,+CSI+School+for+the+Deaf+Campus,+Santhome+High+Road,++Mylapore,++Chennai-++600024",
  chengalpattuSpecial:
    "https://www.google.com/maps?q=Maithree+Special+School,+No.+5/32,+Ground+Floor,+Devadoss+Street,+Vedhachalam+Nagar,+Chengalpattu-+603001",
  sevasadanVocation:
    "https://www.google.com/maps?q=Maithree+Vocation+Centre,+Lady+Andal+School+Campus,+No.+7,+Harrington+Road,+Chetpet,+Chennai-++600031",
  tambaramWestVocation:
    "https://www.google.com/maps?q=Maithree+Vocation+Centre,+No.+2A,+Yadhaval+Street,+Kadaperi,+Chennai-+600045",
  vembakkamHome:
    "https://www.google.com/maps?q=No.+70,+Vengalathur+Road,+Vembakkam,+Thiruvannamalai+District,+604410",
  residentialPerambur:
    "https://www.google.com/maps?q=No.+11B,+Lakshmi+Vilas,+Jamaliya+Nagar,+Jamaliya,+Perambur,+Chennai-+600012",
  residentialPallikaranai:
    "https://www.google.com/maps?q=NO.2,RAJESH+NAGAR,+4th+MAIN+ROAD,+NARAYANAPURAM,PALLIKARANAI,CHENNAI-600100",
} as const;

export function formatPhoneDisplay(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const local = digits.startsWith("91") && digits.length === 12 ? digits.slice(2) : digits;
  if (local.length === 10) {
    return `+91 ${local.slice(0, 5)} ${local.slice(5)}`;
  }
  return `+91 ${local}`;
}

export function formatPhoneTel(phone: string) {
  const digits = phone.replace(/\D/g, "");
  const local = digits.startsWith("91") && digits.length === 12 ? digits.slice(2) : digits;
  return `+91${local}`;
}

/** Prefer a known map pin; otherwise open a Google Maps search for the centre. */
export function centreMapUrl(centre: Centre) {
  if (centre.mapUrl) return centre.mapUrl;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${centre.name} Maithree Chennai`)}`;
}

export const contactHeader = {
  title: "Contact Us",
  subtitle: "Get in Touch with Maithree",
  body: {
    parts: [
      { text: "We would love to hear from you! Whether you want to " },
      { text: "know more about our programmes", strong: true },
      { text: ", " },
      { text: "support our initiatives", strong: true },
      { text: ", or " },
      { text: "partner with us", strong: true },
      {
        text: " to create an inclusive society, the Maithree team is here to help.",
      },
    ] satisfies TextPart[],
  },
};

export const reachOut = {
  title: "Reach Out to Us",
  body: {
    parts: [
      { text: "For inquiries about our " },
      { text: "special education programmes", strong: true },
      { text: ", " },
      { text: "vocational training for differently-abled individuals", strong: true },
      { text: ", " },
      { text: "residential care services", strong: true },
      { text: ", or " },
      { text: "Aakruti social enterprise", strong: true },
      { text: ", please contact us using the details below." },
    ] satisfies TextPart[],
  },
  cards: [
    {
      title: "Donate - Empower Dreams, Transform Lives",
      tone: "coral" as const,
      icon: "heart" as const,
      parts: [
        { text: "Your contribution helps provide " },
        { text: "education, care, therapy, and skill training", strong: true },
        {
          text: " for individuals with intellectual and developmental disabilities, creating a future filled with dignity and opportunity.",
        },
      ] satisfies TextPart[],
    },
    {
      title: "Volunteer - Be the Change They Need",
      tone: "teal" as const,
      icon: "hands" as const,
      parts: [
        { text: "Offer your " },
        { text: "time, skills, or mentorship", strong: true },
        {
          text: " to empower children and adults with disabilities. Your involvement directly helps them learn, grow, and become more independent.",
        },
      ] satisfies TextPart[],
    },
    {
      title: "Partner - Drive Inclusion Through Collaboration",
      tone: "gold" as const,
      icon: "badge" as const,
      parts: [
        { text: "Join hands with Maithree through " },
        { text: "CSR initiatives, awareness programmes, and employment opportunities", strong: true },
        {
          text: ", building a more inclusive and compassionate society together.",
        },
      ] satisfies TextPart[],
    },
  ],
  timings: {
    lead: "We are available to assist you:",
    hours: "Monday to Saturday: 9:30 AM - 5:30 PM",
    closed: "Closed on Sundays and public holidays",
  },
};

export const headOffice = {
  title: "Get in Touch",
  subtitle: "Maithree Head Office",
  address: "No.4, Second Cross Street, Ganga Nagar, Kodambakkam, Chennai - 600 024",
  email: "hon.secretary@maithree.org",
  /** Landline numbers for the Head Office Phone card (display + tel href). */
  phones: [
    { display: "+91 44 4217 4825", tel: "+914442174825" },
    { display: "+91 44 2483 4825", tel: "+914424834825" },
  ],
  directionsUrl:
    "https://www.google.com/maps/search/?api=1&query=No.+4+Second+Cross+Street+Ganga+Nagar+Kodambakkam+Chennai+600024",
  directionsLabel: "Get Directions",
};

export const whyContact = {
  title: "Why Contact Maithree?",
  cards: [
    {
      title: "Quick Response",
      body: "We value your time and respond promptly to all inquiries.",
      tone: "teal" as const,
      icon: "zap" as const,
    },
    {
      title: "Friendly Assistance",
      body: "Our team ensures clear, compassionate communication.",
      tone: "leaf" as const,
      icon: "smile" as const,
    },
    {
      title: "Transparent Support",
      body: "Whether it's donations, volunteering, or programmes, every query is handled with care and clarity.",
      tone: "gold" as const,
      icon: "shield" as const,
    },
  ],
};

export const centresSection = {
  title: "Our Centres in Chennai",
};

export const specialEducationSchools: Centre[] = [
  {
    name: "Perambur Special School",
    code: "EPBR",
    contact: "Mrs. S. Karpagam",
    phone: "9840839246",
    email: "perambur.specialschool@maithree.org",
    mapUrl: centreMaps.peramburSpecial,
  },
  {
    name: "Madhavaram Special School",
    code: "EMVM",
    contact: "Mrs. B. Hemavathy",
    phone: "8838189757",
    email: "madhavaram.specialschool@maithree.org",
    mapUrl: centreMaps.madhavaramSpecial,
  },
  {
    name: "Nesapakkam Special School",
    code: "EKKN",
    contact: "Mrs. L. Lalitha",
    phone: "9894510744",
    email: "nesapakkam.specialschool@maithree.org",
    mapUrl: centreMaps.nesapakkamSpecial,
  },
  {
    name: "Ullagaram Special School",
    code: "EULL",
    contact: "Mrs. S. Malarvizhi",
    phone: "8122634659",
    email: "ullagaram.specialschool@maithree.org",
    mapUrl: centreMaps.ullagaramSpecial,
  },
  {
    name: "Tambaram East Special School",
    code: "ETME",
    contact: "Mrs. M. Bharathi",
    phone: "9444747022",
    email: "tambaram.east.specialschool@maithree.org",
    mapUrl: centreMaps.tambaramEastSpecial,
  },
  {
    name: "Tambaram West Special School",
    code: "ETMW",
    contact: "Mrs. C. Manochithra",
    phone: "6374093264",
    email: "tambaram.west.specialschool@maithree.org",
    mapUrl: centreMaps.tambaramWestSpecial,
  },
  {
    name: "CSI Special School",
    code: "ECSI",
    contact: "Mrs. B. Manju Thanammal",
    phone: "8939731639",
    email: "csimaithree@gmail.com",
    mapUrl: centreMaps.csiSpecial,
  },
  {
    name: "Chengalpattu Special School",
    code: "ECPT",
    contact: "Mrs. Geetha Narayanan",
    phone: "8015194046",
    email: "chengalpattu.specialschool@maithree.org",
    mapUrl: centreMaps.chengalpattuSpecial,
  },
];

export const vocationCentres: Centre[] = [
  // Live site button points at Chengalpattu; embed map uses the Perambur school address.
  {
    name: "Perambur Vocation Centre",
    code: "WPBR",
    contact: "Mrs. P.V. Padma Sujatha",
    phone: "8015194046",
    email: "chengalpattu.specialschool@maithree.org",
    mapUrl: centreMaps.peramburSpecial,
  },
  {
    name: "Sevasadan Vocation Centre",
    code: "WSSN",
    contact: "Mrs. R. Dhanalakshmi",
    phone: "9952025857",
    email: "sevasadan.skilling@maithree.org",
    mapUrl: centreMaps.sevasadanVocation,
  },
  // Live site reuses the Sevasadan/Chetpet embed for this card (button href is empty).
  {
    name: "Pallikaranai Vocation Centre",
    code: "WPAL",
    contact: "Mrs. A. Arunmozhi",
    phone: "9840484902",
    email: "pallikaranai.skilling@maithree.org",
    mapUrl: centreMaps.sevasadanVocation,
  },
  {
    name: "Tambaram West Vocation Centre",
    code: "WTMW",
    contact: "Mrs. M. Sankari",
    phone: "9962700264",
    email: "tambaram.skilling@maithree.org",
    mapUrl: centreMaps.tambaramWestVocation,
  },
  {
    name: "CSI Vocation Centre",
    code: "WCSI",
    contact: "Mrs. B. Manju Thanammal",
    phone: "8939731639",
    email: "csimaithree@gmail.com",
    mapUrl: centreMaps.csiSpecial,
  },
  {
    name: "Chengalpattu Vocation Centre",
    code: "WCPT",
    contact: "Mrs. Geetha Narayanan",
    phone: "8015194046",
    email: "chengalpattu.specialschool@maithree.org",
    mapUrl: centreMaps.chengalpattuSpecial,
  },
];

export const residentialHomes: Centre[] = [
  {
    name: "Vembakkam Residential Group Home",
    code: "RVEM",
    contact: "Mr. B. Duraimurugan",
    phone: "9159343513",
    email: "grouphome.boys@maithree.org",
    mapUrl: centreMaps.vembakkamHome,
  },
  {
    name: "Residential Perambur Group Home",
    code: "RPBR",
    contact: "Mrs. S. Karpagam",
    phone: "9840839246",
    email: "grouphome.girls@maithree.org",
    mapUrl: centreMaps.residentialPerambur,
  },
  {
    name: "Residential Group Home (Girls)",
    code: "RPAL",
    contact: "Mrs. S. Karpagam",
    phone: "9840839246",
    email: "grouphome.girls@maithree.org",
    mapUrl: centreMaps.residentialPallikaranai,
  },
];

export const centreGroups = [
  {
    id: "special-education-schools",
    title: "Maithree Special Education Schools",
    centres: specialEducationSchools,
  },
  {
    id: "vocational-training",
    title: "Vocational Training & Workshops",
    centres: vocationCentres,
  },
  {
    id: "residential-homes",
    title: "Residential Homes",
    centres: residentialHomes,
  },
] as const;

export const followUs = {
  title: "Follow Our Journey",
  links: [
    {
      label: "Facebook",
      href: "https://www.facebook.com/Maithree.Chennai/",
      ariaLabel: "Maithree on Facebook",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/c/MaithreeChennai",
      ariaLabel: "Maithree on YouTube",
    },
  ],
};
