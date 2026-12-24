import media from "@/content/program.images.json";

type MediaImage = {
  src: string;
  objectPosition: string;
  width: number;
  height: number;
  blurDataURL: string;
};

const mediaImages = media as MediaImage[];

export type ProgramImage = MediaImage & { alt: string };

const alts: Record<string, string> = {
  "special-education.webp":
    "Learners writing on worksheets at a blue table during a Maithree class.",
  "functional-training.webp":
    "A teacher and a learner using a computer together in a Maithree classroom.",
  "functional-academics.webp":
    "A teacher guiding learners at their desks in a Maithree classroom.",
  "integrated-therapeutics.webp":
    "A group sorting grains from metal bowls during a hands-on activity at Maithree.",
  "co-curricular.webp": "A learner painting a wooden block during an art activity at Maithree.",
  "vocational-weaving.webp": "Two people working at a large green loom in a Maithree weaving workshop.",
  "vocational-assembly.webp":
    "A group sorting small parts around a work table in a Maithree workshop.",
  "vocational-sewing.webp":
    "A learner at a sewing machine with a trainer beside them in a Maithree workshop.",
  "employment-tailoring.webp":
    "A trainer guiding a learner at a sewing machine in a Maithree workshop.",
  "employment-workshop.webp":
    "Learners stitching fabric at sewing machines in a Maithree workshop.",
  "employment-weaving.webp": "A person weaving cloth on a wooden loom in a Maithree workshop.",
  "residential-garden.webp": "Residents exercising together on the lawn of a Maithree group home.",
  "residential-home.webp": "A Maithree group home with a garden and a swing in front.",
  "residential-activity.webp":
    "Residents exercising together in a covered hall at a Maithree home.",
};

export function programImage(filename: string): ProgramImage {
  const image = mediaImages.find((item) => item.src.endsWith(`/${filename}`));
  const alt = alts[filename];
  if (!image || !alt) {
    throw new Error(`Missing program image ${filename}`);
  }
  return { ...image, alt };
}

export const programHeader = {
  title: "Programs",
  subtitle: "Empowering Abilities, Transforming Lives",
  parts: [
    { text: "Maithree offers " },
    { text: "special education", strong: true },
    { text: ", " },
    { text: "skill training", strong: true },
    { text: ", " },
    { text: "residential care", strong: true },
    { text: ", and " },
    { text: "social enterprises", strong: true },
    {
      text: " to help individuals with intellectual disabilities achieve independence and inclusion.",
    },
  ],
};

export const programOverview = {
  title: "Our Programs: Building Skills, Confidence & Inclusion",
  readMore: "Read more",
  cards: [
    {
      id: "special-education",
      accent: "sky" as const,
      icon: "education" as const,
      title: "Special Education",
      body: "Education is more than academics: it is a journey of empowerment, inclusion, and independence.",
    },
    {
      id: "vocational-training",
      accent: "teal" as const,
      icon: "work" as const,
      title: "Vocational Training",
      body: "Unlocking Potential, Building Futures",
    },
    {
      id: "assisted-employment",
      accent: "gold" as const,
      icon: "path" as const,
      title: "Vocation & Assisted Employment",
      body: "Creating Pathways to Independence",
    },
    {
      id: "residential-care",
      accent: "coral" as const,
      icon: "home" as const,
      title: "Residential Care",
      body: "Safe, Supportive Homes for Independent Living",
    },
  ],
};

export const specialEducation = {
  id: "special-education",
  title: "Special Education at Maithree: Nurturing Potential, One Step at a Time",
  intro:
    "At Maithree, education is more than academics: it is a journey of empowerment, inclusion, and independence. Our structured Special Education Programme supports children with intellectual and developmental disabilities from birth to 18 years, helping them unlock their potential and build a foundation for a meaningful life.",
  approachTitle: "Our Approach to Learning",
  approach:
    "Each child is unique, and so is their learning path. Through Individualised Education Plans (IEPs), our qualified special educators create customised learning goals, blending academics with life skills. Parents are partners in this journey, ensuring continuity and consistency at home and school.",
  approachImage: programImage("special-education.webp"),
  componentsTitle: "Core Components of the Programme",
  components: [
    {
      title: "Functional Training",
      body: "Children are guided through activities of daily living (ADL), including self-care, hygiene, and personal responsibility, helping them build confidence and independence for everyday life.",
      image: programImage("functional-training.webp"),
    },
    {
      title: "Functional Academics",
      body: "We focus on practical academics like reading, writing, time management, and money handling, enabling children to prepare for adulthood and active participation in society.",
      image: programImage("functional-academics.webp"),
    },
    {
      title: "Integrated Therapeutics",
      body: "Our programme blends speech, physiotherapy, and occupational therapy to enhance communication, motor coordination, and sensory processing, creating a strong foundation for learning.",
      image: programImage("integrated-therapeutics.webp"),
    },
    {
      title: "Co-curricular Activities",
      body: "Through art, craft, sports, yoga, music, and cultural events, we ensure holistic development, nurturing creativity, teamwork, and a lifelong love for learning.",
      image: programImage("co-curricular.webp"),
    },
  ],
  impactTitle: "Our Impact",
  impact:
    "For over 30 years, Maithree's education programme has transformed hundreds of lives, creating children who are not just educated, but empowered to live with dignity, confidence, and inclusion.",
  helper: "IEP = Individualised Education Plan. ADL = Activities of Daily Living.",
  support: "Be a part of this journey. Your support helps us reach more children and families.",
};

export const vocationalTraining = {
  id: "vocational-training",
  title: "Vocational Training: Unlocking Potential, Building Futures",
  intro:
    "At Maithree, we believe that every person with Intellectual and Developmental Disabilities (IDD) has the ability to be productive and independent, if provided with the right opportunity. Our vocational training programme is designed to empower individuals economically, helping them contribute meaningfully to their families and society.",
  photos: [programImage("vocational-weaving.webp"), programImage("vocational-assembly.webp")],
  approachTitle: "Our Approach to Skill Development",
  approach:
    "Through strategic involvement in tasks and the use of innovative, technology-enabled methods, we maximise each individual's potential. Every learner receives an Individualised Vocational Training Plan (IVTP), tailored to their aptitude, needs, and vocational ability.",
  goalsTitle: "Structured Training with Measurable Goals",
  goals: [
    {
      icon: "calendar" as const,
      title: "Two-Year Programme",
      body: "Skill development spread across two years for steady growth",
    },
    {
      icon: "target" as const,
      title: "Quarterly Targets",
      body: "Each apprentice gets personalised, task-level goals",
    },
    {
      icon: "work" as const,
      title: "On-the-Job Training (OJT)",
      body: "Real work-based learning to build confidence",
    },
    {
      icon: "check" as const,
      title: "Regular Evaluation",
      body: "Skills are reviewed every six months by an external panel",
    },
  ],
  goalsImage: programImage("vocational-sewing.webp"),
  transitionTitle: "Seamless Transition to Work",
  transition:
    "At the end of the two-year programme, individuals graduate with task-level or product-level skills, ready to work in an assisted environment. Maithree facilitates placement at its vocational centres or helps apprentices set up assisted workshops as independent entrepreneurs.",
  whyTitle: "Why Vocational Training Matters",
  why: "This programme not only builds employable skills but also restores confidence, dignity, and financial independence, turning ability into opportunity.",
  support:
    "Empower through skills. Your support helps us train and employ more individuals with intellectual disabilities.",
};

export const assistedEmployment = {
  id: "assisted-employment",
  title: "Vocation & Assisted Employment: Creating Pathways to Independence",
  intro:
    "While inclusion and equality are essential, true empowerment for persons with intellectual disabilities comes from equity and justice. At Maithree, we recognise that cognitive limitations may require additional support, which is why our assisted employment programme creates a nurturing space where every individual can thrive.",
  approachTitle: "Our Approach to Empowerment",
  approach:
    "We provide a conducive and supportive work environment that helps individuals harness their potential. With guided decision-making, adaptive tools, and tailored tasks, we ensure every person can work with dignity and confidence.",
  photos: [
    programImage("employment-tailoring.webp"),
    programImage("employment-workshop.webp"),
    programImage("employment-weaving.webp"),
  ],
  featuresTitle: "Key Features of Our Assisted Employment",
  features: [
    {
      icon: "shield" as const,
      title: "Conducive Environment",
      body: "Safe, encouraging, and structured spaces to work",
    },
    {
      icon: "users" as const,
      title: "Facilitated Atmosphere",
      body: "Mentors and trainers to guide and support daily activities",
    },
    {
      icon: "decision" as const,
      title: "Decision-Making Support",
      body: "Assistance to make informed, independent choices",
    },
    {
      icon: "tools" as const,
      title: "Adaptive Tools & Gadgets",
      body: "Customised devices to improve efficiency",
    },
    {
      icon: "badge" as const,
      title: "Meaningful Job Roles",
      body: "Tasks are matched to ability, interest, and growth potential",
    },
  ],
  transitionTitle: "From Training to Employment",
  transition:
    "Once apprentices complete their vocational training, they are engaged at Maithree's Assisted Workshops. Every individual, regardless of their proficiency level, is given an appropriate job role, ensuring no one is left behind.",
  whyTitle: "Why This Matters",
  why: "Assisted employment at Maithree transforms lives, turning individuals into confident contributors to society and giving families hope for a secure, dignified future.",
  support: "Support our workshops. Help us create more job opportunities for persons with intellectual disabilities.",
};

export const residentialCare = {
  id: "residential-care",
  title: "Residential Care: Safe, Supportive Homes for Independent Living",
  intro:
    "At Maithree, residential care means more than just a place to stay. It is truly a 'Home Away from Home.' Each of our group homes is thoughtfully designed to be safe, peaceful, and comfortable, supporting the unique needs and personalities of every resident.",
  introImage: programImage("residential-garden.webp"),
  dailyTitle: "Holistic Support for Daily Living",
  daily:
    "Our trained staff provide round-the-clock assistance with personal hygiene, dressing, meal preparation, and medical needs. Residents also participate in household chores, recreational activities, and social skill development, building confidence and independence.",
  beyondTitle: "Opportunities Beyond Care",
  beyond:
    "Beyond daily living, we offer vocational employment, farming, gardening, weaving, and arts & crafts activities. These experiences enrich their lives, provide meaningful engagement, and prepare them for greater participation in the community.",
  beyondImage: programImage("residential-home.webp"),
  homesTitle: "Our Homes & Locations",
  homes: [
    {
      title: "Men's Residential Home",
      body: "Located in the serene rural setting of Vembakkam, Tiruvannamalai District (near Kanchipuram), offering a farm-like environment ideal for growth and well-being.",
    },
    {
      title: "Women's Residential Home",
      body: "Located in the heart of Chennai city (Perambur), giving residents access to city amenities while maintaining a secure, nurturing space.",
    },
  ],
  homesImage: programImage("residential-activity.webp"),
  whyTitle: "Why It Matters",
  why: "Residential care at Maithree ensures that every resident can lead a safe, dignified, and independent life, not just within the home but as part of society.",
  support:
    "Support our homes. Your contribution helps us maintain safe, comfortable residences and provide round-the-clock care.",
};

export const whyPrograms = {
  title: "Why Our Programs Matter",
  cards: [
    {
      icon: "layers" as const,
      title: "Holistic approach",
      body: "From education to livelihoods, every stage of life is supported",
    },
    {
      icon: "heart" as const,
      title: "Parent-led model",
      body: "Ensures empathy, understanding, and accountability",
    },
    {
      icon: "educators" as const,
      title: "Qualified professionals",
      body: "Experienced special educators, therapists, and caregivers",
    },
    {
      icon: "growth" as const,
      title: "Sustainable impact",
      body: "Focus on independence, dignity, and long-term empowerment",
    },
  ],
};

export const supportLine = {
  donate: "Donate Now",
};
