/**
 * Our Team content.
 *
 * Optional `focus` (area of work) and `bio` (short description) are set only
 * when supplied. Optional `qualification` (e.g. "BPT") is still empty until HR
 * provides it. Do not invent values. Display names and titles stay as stored;
 * supplied copy may use different spellings (matched by person, not rewritten).
 */
import photos from "@/content/team.photos.json";

type PhotoRecord = {
  card: string;
  hd: string | null;
  cardWidth: number;
  cardHeight: number;
  hdWidth: number | null;
  hdHeight: number | null;
  blurDataURL: string;
  originalWidth: number;
  originalHeight: number;
};

const photoMap = photos as Record<string, PhotoRecord>;

/** Shared zoom for circular portraits (object-cover + scale). Zoom-out was removed. */
export const TEAM_PHOTO_SCALE = 1.2;

export type TeamPhotoFraming = {
  /** Zoom applied with transform scale. Defaults to TEAM_PHOTO_SCALE when omitted. */
  zoom?: number;
  /** Vertical object-position nudge in % (added to the 10% default). Positive shows more of the lower source. Default 0. */
  y?: number;
  /** Horizontal object-position nudge in %. Positive shifts the focal point right. Default 0. */
  x?: number;
};

export type TeamPerson = {
  name: string;
  role: string | null;
  slug: string;
  card: string;
  hdPath: string | null;
  cardWidth: number;
  cardHeight: number;
  hdWidth: number | null;
  hdHeight: number | null;
  blurDataURL: string;
  alt: string;
  zoom: number;
  y: number;
  x: number;
  /** Area of focus, e.g. "Strategy & Operations". Empty until supplied. */
  focus: string | null;
  /** Brief professional bio. Empty until supplied. */
  bio: string | null;
  /** Short qualification line, e.g. "BPT". Empty until HR provides copy. */
  qualification: string | null;
};

type PersonInput = {
  name: string;
  role?: string;
  slug: string;
  focus?: string;
  bio?: string;
  qualification?: string;
  /** Optional alt override (descriptive, no name). */
  alt?: string;
} & TeamPhotoFraming;

function person(input: PersonInput): TeamPerson | null {
  const photo = photoMap[input.slug];
  if (!photo) return null;
  return {
    name: input.name,
    role: input.role ?? null,
    slug: input.slug,
    card: photo.card,
    hdPath: photo.hd,
    cardWidth: photo.cardWidth,
    cardHeight: photo.cardHeight,
    hdWidth: photo.hdWidth,
    hdHeight: photo.hdHeight,
    blurDataURL: photo.blurDataURL,
    alt:
      input.alt?.trim() ||
      (input.role ? `Portrait of ${input.name}, ${input.role}` : `Portrait of ${input.name}`),
    zoom: input.zoom ?? TEAM_PHOTO_SCALE,
    y: input.y ?? 0,
    x: input.x ?? 0,
    focus: input.focus?.trim() ? input.focus.trim() : null,
    bio: input.bio?.trim() ? input.bio.trim() : null,
    qualification: input.qualification?.trim() ? input.qualification.trim() : null,
  };
}

function people(list: PersonInput[]) {
  return list.map(person).filter((item): item is TeamPerson => item !== null);
}

export const teamHeader = {
  title: "The People Behind Maithree",
  /** Tagline shown under the H1 (replaces the previous subtitle and body). */
  tagline: "12 individuals, diverse professional backgrounds, several decades of collective experience, one shared purpose.",
};

export const teamAnchors = [
  { href: "#executive", label: "Executive Team" },
  { href: "#patrons", label: "Patron Advisors" },
  { href: "#education", label: "Education Centre Heads" },
  { href: "#vocational", label: "Vocational Centre Incharges" },
  { href: "#residential", label: "Residential Services" },
];

/**
 * Leadership rows for the Executive Team org chart.
 * Row 1: President, Secretary, Treasurer.
 * Row 2: Honorary Vice-Presidents.
 * Row 3: four EC members first, then Heads/Advisor. No connector lines on this page.
 */
export const executiveLeadership = {
  row1: people([
    // Zoom reduced so the full head stays inside the new ~176px circle.
    // y: -10 → object-position top (0%) so hair is not clipped by the default 10% offset.
    {
      name: "Dr. K. Prabakar",
      role: "Honorary President",
      slug: "dr-k-prabakar",
      zoom: 1,
      y: -10,
      focus: "Human Resources & Medical Education",
      bio: "An accomplished HR professional with over four decades of experience in people management, human resource processes and education in the medical sector.",
    },
    {
      name: "Mr. P. John Rajkumar",
      role: "Honorary Secretary",
      slug: "p-john-rajkumar",
      // AI-completed shoulders on team-sky; cover framing matches other executives.
      zoom: 1.28,
      x: -10,
      y: 2,
      alt: "Portrait of a smiling man in a dark suit and maroon tie",
      focus: "Strategy & Operations",
      bio: "A civil engineering professional with over four decades of leadership experience in operational excellence, business development and strategic planning in the construction and infrastructure sector.",
    },
    {
      name: "Mrs. M. Jaya Saraswathi",
      role: "Honorary Treasurer",
      slug: "m-jaya-saraswathi",
      zoom: 1.2,
      y: 8,
      focus: "Social Engagement & Community Relations",
      bio: "A commerce graduate and homemaker with three decades of committed involvement in the social sector, bringing strong community connect and a passion for social contribution.",
    },
  ]),
  row2: people([
    {
      name: "Mrs. Kousalya Murali",
      role: "Honorary Vice-President",
      slug: "kousalya-murali",
      zoom: 1.2,
      y: 6,
      focus: "Administration & Project Management",
      bio: "A banking sector professional with expertise in administration, project management and planning, bringing structured execution and organisational discipline.",
    },
    {
      name: "Mrs. Uma Sridhar",
      role: "Honorary Vice President",
      slug: "uma-sridhar",
      zoom: 1,
      y: -10,
      focus: "Special Education & Neurodiversity",
      bio: "An experienced Special Educator with over two decades of professional engagement and independent practice in the neurodivergent sector.",
    },
  ]),
  row3: people([
    {
      name: "Mrs. Annapoorani",
      role: "EC Member",
      slug: "annapoorani",
      zoom: 1.2,
      focus: "Education & Skilling",
      bio: "A Special Educator specialising in vocational training and skill development for Persons with Intellectual and Developmental Disabilities (PwIDDs), with a focus on building functional competencies and livelihood opportunities.",
    },
    {
      name: "Mr. Sriram",
      role: "EC Member",
      slug: "sriram",
      zoom: 1.2,
      y: 2,
      focus: "Technology & Enterprise Management",
      bio: "A technology professional with over two decades of expertise in enterprise management, bringing a contemporary perspective on technology-enabled systems and organisational efficiency.",
    },
    {
      name: "Mr. R. Kumar",
      role: "EC Member",
      slug: "r-kumar",
      zoom: 1.2,
      focus: "Service Operations & Administration",
      bio: "A government sector professional with specialised experience in service operations, administrative processes and institutional functioning.",
    },
    {
      name: "Mr. Subramani J",
      role: "EC Member",
      slug: "subramani-j",
      zoom: 1.2,
      focus: "Artisan Expertise",
      bio: "An accomplished artisan from the gold jewellery industry, specialising in bulk manufacturing, bringing valuable practical knowledge of traditional craftsmanship and production skills.",
    },
    {
      name: "Mr. Pandian",
      role: "Advisor",
      slug: "pandian",
      zoom: 1.2,
      focus: "People Management & Behavioural Development",
      bio: "A seasoned people management professional with four decades of experience in human resource processes, people development and behavioural management.",
    },
    {
      name: "Mrs. Usha Rani",
      role: "Head, Residential Services",
      slug: "usha-rani",
      zoom: 1.2,
      y: 6,
      bio: "Entrepreneur in the Catering and Hospitality Industry.",
    },
    {
      name: "Mrs. Priya Rajkumar",
      role: "Head, Operations",
      slug: "priya-rajkumar",
      alt: "Portrait of a smiling woman in a blue saree with a long braid",
      focus: "Education, Nutrition & Programme Leadership",
      bio: "A seasoned Special Educator and Nutritionist with three decades of leadership experience in the education, development and management of neurodivergent individuals.",
    },
  ]),
} as const;

export const teamSections = [
  {
    id: "executive",
    title: "The Executive Team",
    subtitle:
      "Committed leaders responsible for steering the organization and ensuring impactful programs and services.",
    tone: "white" as const,
    kind: "executive" as const,
    centred: false,
    priorityCount: 5,
    /** Executive cards are drawn from `executiveLeadership`, so this list stays empty. */
    people: [] as TeamPerson[],
  },
  {
    id: "patrons",
    title: "Patron Advisors",
    subtitle: "Guiding the vision and strengthening the mission of Maithree through their experience and support.",
    tone: "butter" as const,
    kind: "grid" as const,
    centred: true,
    priorityCount: 0,
    people: people([
      { name: "Mr. R. Bala Krishnan", slug: "r-bala-krishnan", zoom: 1.28 },
      { name: "Mrs. Sumitra Manoharan", slug: "sumitra-manoharan", zoom: 1.28, y: 6 },
      { name: "Mr. Ahmed Sirajjudeen", slug: "ahmed-sirajjudeen", zoom: 1, y: -10 },
      { name: "Mrs. Muthulakshmi", slug: "muthulakshmi", zoom: 1.28, y: 6 },
    ]),
  },
  {
    id: "education",
    title: "Education Centre Head Mistresses",
    subtitle: "",
    tone: "white" as const,
    kind: "grid" as const,
    centred: false,
    priorityCount: 0,
    people: people([
      { name: "Ms. B. Hemavathy", role: "Unit Head, Madhavaram", slug: "b-hemavathy", zoom: 1.28, y: 4 },
      { name: "Ms. S. Karpagam", role: "Unit Head, Perambur", slug: "s-karpagam", zoom: 1.28, y: 4 },
      { name: "Mrs. Lalitha", role: "Unit Head, K.K. Nagar", slug: "lalitha", zoom: 1.26, y: 2 },
      { name: "Mrs. Malarvizhi", role: "Unit Head, Ullagaram", slug: "malarvizhi", zoom: 1.26, y: 2 },
      { name: "Ms. M. Bharathi", role: "Unit Head, Tambaram East", slug: "m-bharathi", zoom: 1, y: -10 },
      { name: "Ms. S. Manochitra", role: "Unit Head, Tambaram West", slug: "s-manochitra", zoom: 1.28, y: 6 },
      { name: "Mrs. B. Manjuthanammal", role: "Unit Head, CSI School for IDD, Santhome", slug: "b-manjuthanammal", zoom: 1.28, y: 4 },
      { name: "Mrs N. Geetha", role: "Unit Head, ECPT / WCPT", slug: "n-geetha", zoom: 1.28, y: 6 },
    ]),
  },
  {
    id: "vocational",
    title: "Vocational Centre Incharges",
    subtitle: "",
    tone: "mint" as const,
    kind: "grid" as const,
    /** Two rows of three from 768px up. */
    columns: 3 as const,
    centred: false,
    priorityCount: 0,
    people: people([
      { name: "Mrs. Padmasujatha", role: "Vocational Centre Incharge, Perambur", slug: "padmasujatha", zoom: 1.28, y: 4 },
      { name: "Mrs. S. Aruna", role: "Vocational Centre Incharge, Valasaravakkam", slug: "s-aruna", zoom: 1.28, y: 6 },
      { name: "Mrs. Arunmozhi", role: "Vocational Centre Incharge, Pallikaranai", slug: "arunmozhi", zoom: 1, y: -10 },
      { name: "Mrs. M. Sankari", role: "Vocational Centre Incharge, Tambaram", slug: "m-sankari", zoom: 1, y: -10 },
      { name: "Mrs. R. Dhanalakshmi", role: "Vocational Centre Incharge, Sevasadan", slug: "r-dhanalakshmi", zoom: 1.3, y: 10 },
      { name: "Mr. Vijay Pratap", role: "Vocational Centre Incharge, Vembakkam", slug: "vijay-pratap", zoom: 1.26 },
    ]),
  },
  {
    id: "residential",
    title: "Residential Services",
    subtitle: "",
    tone: "cream" as const,
    kind: "grid" as const,
    columns: 2 as const,
    centred: true,
    priorityCount: 0,
    people: people([
      { name: "Mr. B. Duraimurugan", role: "Warden & Admin Head", slug: "b-duraimurugan", zoom: 1.28, y: 4 },
      { name: "Mr. R. Nandhakumar", role: "Warden & VC Incharge", slug: "r-nandhakumar", zoom: 1.28, y: 2 },
    ]),
  },
];
