export type Chapter = {
  index: string;
  when: string;
  title: string;
  paragraphs: string[];
  card?: WindowCardData;
};

export type WindowCardData = {
  filename: string;
  title: string;
  meta: string;
  copy: string;
  chips: string[];
  warm?: boolean;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  caseStudy: { to: string; label: string };
  live: { href: string; label: string };
};

export const chapters: Chapter[] = [
  {
    index: "01 · Now",
    when: "Sydney · Jul 2026 – present",
    title: "Founder of Linka, an AI review tool for teachers",
    paragraphs: [
      "In July 2026 I started Linka, a multi-tenant SaaS for private English teachers. Teachers paste the lesson they have already taught; an AI draft of vocabulary and phrases appears; the teacher edits, then publishes. Students review on a phone, without creating an account, using spaced repetition. The product is deployed to production and has been piloted with students. A collaborator joined later.",
    ],
    card: {
      filename: "linka.app",
      title: "Linka",
      meta: "Founder & Full-Stack Engineer · Jul 2026 – Present",
      copy: "A multi-tenant SaaS with a teacher authoring tool and a mobile-first student PWA. Built with Next.js, React and TypeScript, on Supabase PostgreSQL with row-level security, and a modular LLM extraction pipeline.",
      chips: ["Next.js", "React", "PostgreSQL", "RLS", "Playwright"],
      image: {
        src: "/img/work/linka-public.webp",
        alt: "Linka public site: the share image for a review tool for private English teachers. The headline says the lesson should continue after class.",
        width: 1200,
        height: 630,
      },
      caseStudy: { to: "/linka", label: "Read the case study" },
      live: { href: "https://www.linkaclass.com/", label: "linkaclass.com" },
    },
  },
  {
    index: "02",
    when: "Sydney · Feb 2026 – Jul 2026",
    title: "I built BakesFriend, an AI recipe customisation platform",
    paragraphs: [
      "As software engineer and product owner I designed and shipped BakesFriend — a tool that lets bakers adjust a recipe to diet, sugar type, sweetness, texture and portion, without rewriting it by hand.",
    ],
    card: {
      filename: "bakesfriend.app",
      title: "BakesFriend",
      meta: "Software Engineer & Product Owner · Feb 2026 – Jul 2026",
      copy: "React, TypeScript and Vite, with Supabase and Deno Edge Functions. A five-step wizard, 12 dessert types, and localisation in 5 languages. Model output is checked against a Zod schema, with one repair retry, versioned prompts and rule-based unit conversion — validated by a 49-case evaluation harness (146 of 147 checks passed on format and dietary constraints). GitHub Actions type-checks, tests and dry-runs database migrations on every pull request.",
      chips: ["React", "TypeScript", "Vite", "Supabase", "Zod"],
      warm: true,
      image: {
        src: "/img/work/bakesfriend-landing.webp",
        alt: "BakesFriend landing page. The headline reads “You decide the taste. We handle the adjustments.” Sample controls show sweetness and a moist, tender texture.",
        width: 1400,
        height: 900,
      },
      caseStudy: { to: "/bakesfriend", label: "Read the case study" },
      live: { href: "https://www.bakesfriend.com/", label: "bakesfriend.com" },
    },
  },
  {
    index: "03",
    when: "Sydney · Jan 2025 – Feb 2026",
    title: "Software engineer at Auggie AI",
    paragraphs: [
      "I joined a three-developer team in Sydney. With the tech lead, I helped build a production healthcare SaaS used by 50+ dental clinics — I owned the Admin Portal, covering client onboarding, customer data management, AI prompt configuration and third-party integrations in a monorepo. I implemented role-based access control and authentication middleware, built type-safe APIs with Hono, PostgreSQL, Prisma and Zod, and improved CI/CD and AWS deployment workflows, cutting build and deployment times by about 20%.",
    ],
  },
  {
    index: "04",
    when: "Taipei · Feb 2022 – Jul 2024",
    title: "React Native engineer at MobileDrive",
    paragraphs: [
      "At MobileDrive (Stellantis Foxconn) I led the front end of a React Native smart-cockpit infotainment app, on a two-engineer team reporting to a technical lead. I mentored a fellow developer on React Native and CSS. I also worked on a greenfield React Native app that integrated with at-home testing hardware, as one of three core engineers plus a technical lead. Every project had product, QA, design and backend partners. I kept more than 80% automated test coverage under TDD. Neither application formally launched.",
    ],
  },
  {
    index: "05",
    when: "Tainan · Mar 2019 – Feb 2022",
    title: "STEM coding instructor at First Code Academy",
    paragraphs: [
      "I ran practical coding workshops for 50+ students and coordinated school-holiday programmes as primary instructor, working with operations managers and partner organisations. I spent those years making technical ideas clear enough for a student to enjoy — a habit I still bring to product work.",
    ],
  },
  {
    index: "06 · Earlier",
    when: "Kaohsiung · 10+ years · 2017–2022",
    title: "Why education keeps showing up in my work",
    paragraphs: [
      "Before I became an engineer I taught English for more than ten years, and from February 2017 to February 2022 I volunteered with Lifeline in Kaohsiung. That background is why I care about edtech: I have seen how much of learning happens after the lesson, and how hard it is to keep it going. I studied English and Japanese at Wenzao Ursuline University of Languages in Kaohsiung, and later completed a Front End Web Developer Nanodegree with Udacity.",
    ],
  },
];

export const engineeringRoles = [
  {
    role: "Founder & Full-Stack Engineer",
    org: "Linka · Sydney",
    when: "Jul 2026 – Present",
  },
  {
    role: "Software Engineer & Product Owner",
    org: "BakesFriend · Sydney",
    when: "Feb 2026 – Jul 2026",
  },
  {
    role: "Software Engineer",
    org: "Auggie AI · Sydney",
    when: "Jan 2025 – Feb 2026",
  },
  {
    role: "Software Engineer",
    org: "MobileDrive (Stellantis Foxconn) · Taipei",
    when: "Feb 2022 – Jul 2024",
  },
] as const;

export const backgroundRoles = [
  {
    role: "STEM Coding Instructor",
    org: "First Code Academy · Tainan",
    when: "Mar 2019 – Feb 2022",
  },
  {
    role: "Helpline Volunteer",
    org: "Lifeline · Kaohsiung",
    when: "Feb 2017 – Feb 2022",
  },
] as const;
