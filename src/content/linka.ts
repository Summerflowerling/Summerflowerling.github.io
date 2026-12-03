import type { CaseStudyContent } from "./types";
import { site } from "./site";

export const linka: CaseStudyContent = {
  filename: "linkaclass.com / case-study",
  eyebrow: "Case study · Jul 2026 – Present",
  title: "Linka, the review tool I built for my own classes.",
  deck: "I built Linka because preparing review exercises after English lessons took too much time, and I wanted my students to enjoy practising. It is a tool for private English teachers. Teachers turn lesson materials into short exercises that students revisit over time. Before the next lesson, teachers can see which words and phrases students are still struggling with.",
  meta: [
    { text: "Founder & Full-Stack Engineer" },
    { text: "Sydney" },
    { text: "linkaclass.com", href: site.linka },
    { text: "Next.js · React · TypeScript · Supabase · Vercel" },
  ],
  hero: {
    filename: "linkaclass.com · garden",
    src: "/img/work/linka-garden.webp",
    alt: "Linka student garden at night, in Traditional Chinese. Each word is a potted plant. A cottage and the moon sit above the beds, and a black cat offers a challenge.",
    label: "Student garden",
    caption:
      "Each word a student learns becomes a plant in their garden. Students water their plants by completing their daily review.",
    fit: "natural",
    width: 949,
    height: 1000,
  },
  sections: [
    {
      heading: "The problem",
      paragraphs: [
        "After class, I used to spend a lot of time turning what we had just covered into a review a student would actually do. I also wanted that review to feel like fun, not like homework, and it was hard to know, before the next lesson, which words or phrases were still shaky.",
        "I built Linka to start from the lesson I had already taught, keep me in charge of what went out, and let students practise on their phones without setting up an account.",
      ],
    },
    {
      heading: "What I built",
      paragraphs: [
        "Linka is a teacher authoring tool plus a mobile-first student PWA. Teachers paste lesson content. Linka uses AI to draft a vocabulary and phrase list from the lesson. The teacher reviews and edits it before publishing. Students open a link and review with spaced repetition (FSRS). They do not need an account.",
        "Account-free student access uses single-use binding tokens, HttpOnly device credentials, and teacher-controlled revocation. Pages are server-rendered, with Server Actions, and the app is hosted on Vercel. Multi-tenant isolation is in place: each teacher has their own organisation by default.",
        "The screens in this case study are in Traditional Chinese, because Linka is built for Mandarin-speaking learners.",
      ],
      shotsLayout: "stack",
      shots: [
        {
          label: "Teacher authoring",
          caption:
            "Teachers paste the lesson they already taught, and Linka drafts the review for them to edit.",
          src: "/img/work/linka-authoring.webp",
          width: 1440,
          height: 804,
          alt: "Linka teacher screen in Traditional Chinese. Step 1 of creating a review, with lesson material for Unit 6, My Weekend Trip, pasted in, including the sentence “She bought a souvenir for her brother.”",
        },
        {
          label: "Student review",
          caption:
            "Practice uses sentences from the actual lesson, with audio for the word and the whole sentence.",
          frame: "phone",
          src: "/img/work/linka-review.webp",
          width: 569,
          height: 1000,
          alt: "Linka student review on a phone, in Traditional Chinese. A fill-in-the-blank uses the class sentence “She bought a souvenir for her brother.” Buttons play the word and the whole sentence, and a path shows progress.",
        },
      ],
    },
    {
      heading: "What a student sees",
      paragraphs: [
        "A student’s words live in a garden, and each one is a plant. Open a plant to see that word. A seed pack turns the same lesson into a short sorting game.",
      ],
      shots: [
        {
          label: "Word card",
          caption:
            "Tap a plant to see how well you remember that word, and add stickers to change how it gets practised.",
          frame: "phone",
          src: "/img/work/linka-word-card.webp",
          width: 561,
          height: 997,
          alt: "Linka word card on a phone, in Traditional Chinese, opened from a plant. The word card for “curious” is marked in full bloom, with practice stickers and a choice of pots. The garden stays behind the card.",
        },
        {
          label: "Seed sorting",
          caption: "A sorting mini-game: hear a word, then drop the seed into the jar with its meaning.",
          frame: "phone",
          src: "/img/work/linka-seeds.webp",
          width: 563,
          height: 994,
          alt: "Linka seed-pack game on a phone, in Traditional Chinese, for Unit 6, a weekend trip. Students listen to a word and drop the seed into the jar with the matching Chinese meaning. One jar is labelled scenery.",
        },
      ],
    },
    {
      heading: "Architecture and the AI pipeline",
      paragraphs: [
        "The platform is a multi-tenant Next.js, React and TypeScript application. Data lives in Supabase PostgreSQL. The schema enforces tenant and per-student isolation through row-level security, triggers and pgTAP database tests, and the migrations are versioned.",
        "Lesson extraction sits behind a modular LLM pipeline with swappable adapters for the model, storage and notifications. Prompts are versioned, each run is scored by an automated evaluation harness, and spend is capped per run. The evaluation also runs in CI, against a baseline, with that same spend cap.",
        "Even if adapters change, the teacher still approves every draft, and the database, not the application server alone, is responsible for isolation.",
      ],
    },
    {
      heading: "Testing",
      paragraphs: [
        "Linka was built with a test-first workflow, architecture decision records, and continuous integration on GitHub Actions. The suite includes unit tests and Playwright end-to-end specs, and workflows that run unit and database tests, the extraction evaluation (with a spend cap), and migrations on merge.",
        "Account-data changes are audit-logged, and a student-data consent flow is built into the product. The risky paths (tenancy, tokens, and model output) are checked automatically, not just by hand before a release.",
      ],
    },
    {
      heading: "Simplifying teacher sign-up",
      paragraphs: [
        "Early on, I saw people enter an email address at sign-up and then stop. I thought the remaining questions were asking too much, too soon.",
        "The live flow is shorter. Before activation, the only question left is a location check. Questions about the teacher’s situation now sit on an in-app feedback page, after activation. Each step after that has one optional question about whether it was easy to use, which teachers can answer as they go.",
        "I have not measured whether more people finish signing up, so I won’t claim the redesign helped. Teachers now answer fewer questions before activating their accounts. The remaining questions are available in the app after sign-up.",
      ],
      shotsLayout: "stack",
      shots: [
        {
          label: "Sign-up, before activation",
          caption: "Early access starts with a short eligibility check, before the account is activated.",
          src: "/img/work/linka-signup.webp",
          width: 1440,
          height: 804,
          alt: "Linka early-access sign-up in Traditional Chinese. It asks whether the teacher lives in Taiwan or elsewhere, and whether their students are in Taiwan, before the account continues.",
        },
        {
          label: "In-app feedback",
          caption: "Teachers can score each step and leave a note. This screen shows the demo account, Alice.",
          src: "/img/work/linka-feedback.webp",
          width: 1440,
          height: 804,
          alt: "Linka feedback page in Traditional Chinese, signed in as the demo teacher Alice. Rating rows cover creating a review, checking and publishing, the student device, student practice, and lesson notes, with a comment box underneath.",
        },
      ],
    },
    {
      heading: "Outcome",
      paragraphs: [
        "Linka is deployed to production and has been piloted with students, who review material with spaced repetition. I’m still learning from those first student sessions.",
      ],
    },
  ],
  credit: {
    heading: "A note on credit",
    paragraphs: [
      "I founded Linka in July 2026 and continue to develop it as a full-stack engineer. A collaborator joined later in the project.",
    ],
  },
  liveHref: site.linka,
  liveLabel: "Visit linkaclass.com",
};
