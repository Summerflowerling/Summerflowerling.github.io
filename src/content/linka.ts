import type { CaseStudyContent } from "./types";
import { site } from "./site";

export const linka: CaseStudyContent = {
  filename: "linka.app / case-study",
  eyebrow: "Case study · Jul 2026 – present",
  title: "Linka, for the lesson after the lesson.",
  deck: "I built Linka as founder and full-stack engineer: a multi-tenant SaaS that helps private English teachers turn today’s materials into short, spaced reviews — then see what is still shaky before the next class.",
  meta: [
    { text: "Founder & Full-Stack Engineer" },
    { text: "Sydney, Australia" },
    { text: "linkaclass.com", href: site.linka },
    { text: "Next.js · React · TypeScript · Supabase · Vercel" },
  ],
  hero: {
    filename: "linka.app — preview",
    src: "/img/work/linka-public.webp",
    alt: "Linka public site share image. A headline in Chinese says each lesson should continue after class, with the English line “Less admin. More teaching. More learning.”",
    label: "Public site",
    width: 1200,
    height: 630,
  },
  sections: [
    {
      heading: "The problem",
      paragraphs: [
        "A private lesson is only an hour. After class, the teacher still has to turn what was just taught into review that a student will actually do — and it is hard to know, before the next lesson, which words or phrases are still shaky.",
        "I wanted a tool that starts from the lesson the teacher already taught, keeps the teacher in charge of what goes out, and lets a student practise on a phone without setting up another account.",
      ],
    },
    {
      heading: "What I built",
      paragraphs: [
        "Linka is a teacher authoring tool plus a mobile-first student PWA. Teachers paste lesson content. An AI draft of vocabulary and phrases appears. The teacher edits that draft, then publishes. Students open a link and review with spaced repetition (FSRS), without creating an account.",
        "Account-free student access uses single-use binding tokens, HttpOnly device credentials, and teacher-controlled revocation. Pages are server-rendered, with Server Actions, and the app is hosted on Vercel. Multi-tenant isolation has shipped: each teacher has their own organisation by default.",
      ],
      shots: [
        {
          label: "Teacher authoring",
          alt: "Placeholder for a teacher-authoring screenshot. A real frame from the signed-in product is still to come.",
        },
        {
          label: "Student review",
          alt: "Placeholder for a student-review screenshot. A real frame from the signed-in product is still to come.",
        },
      ],
    },
    {
      heading: "Architecture and the AI pipeline",
      paragraphs: [
        "The platform is a multi-tenant Next.js, React and TypeScript application. Data lives in Supabase PostgreSQL. The schema — 33 tables, with 75 versioned migrations — enforces tenant and per-student isolation through Row-Level Security, triggers, and pgTAP database tests.",
        "Lesson extraction sits behind a modular LLM pipeline with swappable adapters for the model, storage and notifications. Prompts are versioned (21 versions in the suite), each run is scored by an automated evaluation harness, and spend is capped per run. The evaluation also runs in CI, against a baseline, with that same spend cap.",
        "I kept the boundaries deliberate: adapters can change, the teacher still approves every draft, and the database — not the application server alone — is responsible for isolation.",
      ],
    },
    {
      heading: "Testing",
      paragraphs: [
        "Linka was built with a test-first workflow, 6 architecture decision records, and continuous integration on GitHub Actions. The suite includes 97 unit-test files, 34 Playwright end-to-end specs, and 4 workflows that run unit and database tests, the extraction evaluation (with a spend cap), and migrations on merge.",
        "Account-data changes are audit-logged, and a student-data consent flow lives in the product. I wanted the risky paths — tenancy, tokens, and model output — to be checked automatically, not only by hand before a release.",
      ],
    },
    {
      heading: "A quieter sign-up",
      paragraphs: [
        "Early on, I saw sign-up attempts that entered an email address and then stopped. My working hypothesis was that the remaining questions were asking too much, too soon.",
        "The shipped flow is slimmer. Before activation, only a location confirmation remains. Questions about the teacher’s situation now sit on an in-app feedback page, after activation. Each later step has one optional question, asking whether the flow is easy to use, with feedback in real time.",
        "I have not measured a completion-rate change, so I will not claim that the redesign improved sign-up. It did make the first session shorter, and it moved research questions out of the way of starting work.",
      ],
      shots: [
        {
          label: "Sign-up, before activation",
          alt: "Placeholder for the sign-up screen before activation. A real frame is still to come.",
        },
        {
          label: "In-app feedback",
          alt: "Placeholder for the in-app feedback screen. A real frame is still to come.",
        },
      ],
    },
    {
      heading: "Outcome",
      paragraphs: [
        "Linka is deployed to production and has been piloted with students, who review material with spaced repetition. I am still learning from that pilot — carefully, and without dressing early use up as traction.",
      ],
    },
  ],
  credit: {
    heading: "A note on credit",
    paragraphs: [
      "I founded Linka in July 2026 and remain the founder and full-stack engineer. A collaborator joined later. This was not a solo effort for the whole of the project, and the work on this page should be read that way.",
    ],
  },
  liveHref: site.linka,
  liveLabel: "Visit linkaclass.com",
};
