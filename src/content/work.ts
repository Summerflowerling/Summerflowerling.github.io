export type Chapter = {
  marker?: string;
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
    label?: string;
  };
  caseStudy: { to: string; label: string };
  live: { href: string; label: string };
};

export const chapters: Chapter[] = [
  {
    marker: "Now",
    when: "Sydney · Jul 2026 – present",
    title: "I built Linka for my own classes",
    paragraphs: [
      "I started Linka in July 2026 because writing review work for my students was taking too much time, and I wanted that practice to feel like fun rather than a chore. Teachers paste the lesson they have already taught. An AI draft of vocabulary and phrases appears. The teacher edits it, then publishes. Students review on a phone, without creating an account, using spaced repetition. The product is in production and has been piloted with students. A collaborator joined later.",
    ],
    card: {
      filename: "linka.app",
      title: "Linka",
      meta: "Founder & Full-Stack Engineer · Jul 2026 – Present",
      copy: "A review tool I built for my own classes, so prep would take less time and practice would feel less like homework. Teachers paste a lesson, edit a draft, and publish. Students review on their phone with spaced repetition, without another account. Built with Next.js, React, TypeScript and PostgreSQL, with row-level security. In production, and piloted with students.",
      chips: ["Next.js", "React", "PostgreSQL", "RLS", "Playwright"],
      image: {
        src: "/img/work/linka-garden-card.webp",
        alt: "Linka student garden at night, in Traditional Chinese. Words grow as potted plants around a cottage, with a black cat on the path and the moon above.",
        width: 1200,
        height: 675,
        label: "Student garden",
      },
      caseStudy: { to: "/linka", label: "Read the case study" },
      live: { href: "https://www.linkaclass.com/", label: "linkaclass.com" },
    },
  },
  {
    when: "Sydney · Feb 2026 – Jul 2026",
    title: "BakesFriend started with a banana cake I wanted to remake",
    paragraphs: [
      "As software engineer and product owner I designed and shipped BakesFriend after I tried to remake a gluten-free banana cake I had eaten. I remembered the texture, not the exact ingredients, and I wanted help to tune a cake to the way I like it. Bakers set their diet, sugar type, sweetness, texture and portion size, and get a recipe made for them, so there’s no need to adapt one themselves.",
    ],
    card: {
      filename: "bakesfriend.app",
      title: "BakesFriend",
      meta: "Software Engineer & Product Owner · Feb 2026 – Jul 2026",
      copy: "I started this after I tried to remake a gluten-free banana cake I had eaten. I remembered the texture, not the ingredients, and I wanted help to tune a cake to my taste. Bakers set their diet, sugar type, sweetness, texture and portion size, and get a recipe made for them, so there’s no need to adapt one themselves. Built with React, TypeScript and Vite, with a model pipeline checked by a 49-case evaluation harness (146 of 147 checks passed).",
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
    when: "Sydney · Jan 2025 – Feb 2026",
    title: "Software engineer at Auggie AI",
    paragraphs: [
      "I joined a three-developer team in Sydney. With the tech lead, I helped build a production healthcare SaaS used by 50+ dental clinics. I owned the Admin Portal, covering client onboarding, customer data management, AI prompt configuration and third-party integrations in a monorepo. I implemented role-based access control and authentication middleware, built type-safe APIs with Hono, PostgreSQL, Prisma and Zod, and improved CI/CD and AWS deployment workflows, cutting build and deployment times by about 20%.",
    ],
  },
  {
    when: "Taipei · Feb 2022 – Jul 2024",
    title: "Software engineer at MobileDrive",
    paragraphs: [
      "At MobileDrive (Stellantis Foxconn) I led the front end of a React Native smart-cockpit infotainment app, on a two-engineer team reporting to a technical lead. I mentored a fellow developer on React Native and CSS. I also worked on a greenfield React Native app that integrated with at-home testing hardware, as one of three core engineers plus a technical lead. Every project had product, QA, design and backend partners. I kept more than 80% automated test coverage under TDD. Neither application formally launched.",
    ],
  },
  {
    when: "Tainan · Mar 2019 – Feb 2022",
    title: "STEM coding instructor at First Code Academy",
    paragraphs: [
      "I ran practical coding workshops for 50+ students and coordinated school-holiday programmes as primary instructor, working with operations managers and partner organisations. I got used to explaining technical ideas in a way a student could enjoy, and I still write with that in mind.",
    ],
  },
  {
    marker: "Earlier",
    when: "Before 2022",
    title: "Before I became an engineer",
    paragraphs: [
      "Before I wrote software for a living I taught English for more than ten years. That is why education matters to me in this work: I have been the person who had to invent review practice after class, and I know how easily it becomes a chore. From February 2017 to February 2022 I volunteered with the Lifeline helpline in Kaohsiung. I studied English and Japanese at Wenzao Ursuline University of Languages, and later completed a Front End Web Developer Nanodegree with Udacity.",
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
