import type { CaseStudyContent } from "./types";
import { site } from "./site";

export const bakesfriend: CaseStudyContent = {
  filename: "bakesfriend.com / case-study",
  eyebrow: "Case study · Feb 2026 – Jul 2026",
  title: "BakesFriend, recipes tuned to the baker.",
  deck: "I designed and built BakesFriend after I tried to remake a gluten-free banana cake I had eaten. I remembered the texture, not the exact ingredients, and I wanted a way to adjust a recipe to how I like it. BakesFriend adjusts dessert recipes to the baker’s diet, sugar type, sweetness, texture and portion size, so there’s no need to adapt one yourself.",
  meta: [
    { text: "Software Engineer & Product Owner" },
    { text: "Sydney" },
    { text: "bakesfriend.com", href: site.bakesfriend },
    { text: "React · TypeScript · Vite · Supabase · Deno" },
  ],
  hero: {
    filename: "bakesfriend.com · preview",
    src: "/img/work/bakesfriend-landing.webp",
    alt: "BakesFriend landing page. The headline reads “You decide the taste. We handle the adjustments.” Sample controls show sweetness at 4 of 10 and a moist, tender texture.",
    label: "Public site",
    width: 1400,
    height: 900,
    position: "top",
  },
  sections: [
    {
      heading: "The problem",
      paragraphs: [
        "I could remember that cake’s texture, not its ingredients, and I wished something could adjust a recipe to the way I like it, with the kind of ingredients I already bake with.",
        "A written recipe usually assumes one diet, one sweetness and one tin size. Changing it (vegan, less sugar, a different texture, a smaller batch) often means guessing. The guess is easy to get wrong: a vegan muffin that still lists milk, or an ingredient amount that is wrong after a unit conversion. Bakers set their diet, sugar type, sweetness, texture and portion size, and get a recipe made for them, so there’s no need to adapt one themselves. The result is a recipe with a shopping list you can actually use.",
      ],
    },
    {
      heading: "What I built",
      paragraphs: [
        "BakesFriend covers 12 dessert types. A five-step wizard collects the choices: diet, sugar type, sweetness, texture and portion. The interface is localised in 5 languages (English, French, Japanese, Korean and Traditional Chinese), with lazy-loaded translations and a cache so a language is not downloaded twice.",
        "Usage is tiered. There is a free daily allowance. One attempt is reserved before the model is called, and refunded if the provider fails or the output cannot be used. The public try page shows recipes that were generated earlier by the same prompt pipeline. It does not call the backend, and it says so on the page.",
        "The app is a React, TypeScript and Vite single-page app, hosted on Vercel. Server state sits in TanStack Query. A small Zustand store holds interface state. Users sign in with Google through Supabase Auth, using PKCE in the browser so the one-time code can only be exchanged by the browser that started the request.",
      ],
      shots: [
        {
          src: "/img/work/bakesfriend-try.webp",
          alt: "The public BakesFriend demo, titled “Try adjusting a recipe”. It is labelled as pre-generated, and shows a classic chocolate layer cake with dietary choices for classic, gluten-free and vegan.",
          label: "Public demo",
          width: 1400,
          height: 900,
          position: "top",
        },
        {
          src: "/img/work/bakesfriend-public.webp",
          alt: "BakesFriend public share image: a chocolate cake on a kitchen table, with the BakesFriend wordmark.",
          label: "Share image",
          width: 1200,
          height: 630,
        },
      ],
    },
    {
      heading: "The model pipeline",
      paragraphs: [
        "The browser never calls the model. A Deno edge function checks the token before it reads the body, then builds the prompt on the server from the choices and a fixed recipe catalogue. The client sends choices, not a prompt. Which model runs, and at what temperature, is decided on the server. The model is Grok, from xAI.",
        "If the response fails schema validation, the server sends the validation errors back to the model and retries once. It does not retry in a loop. Prompts are versioned, so a later change can be compared with the run that produced an earlier recipe. Quantities go through rule-based unit conversion, rather than another guess from the model.",
      ],
    },
    {
      heading: "One request, end to end",
      paragraphs: [
        "Before calling the model, the server verifies the user, validates the request and reserves one attempt from their daily allowance.",
      ],
      steps: [
        {
          title: "Verify the token",
          text: "The access token is checked against the project’s public keys and issuer before the body is read. Anonymous sessions are rejected.",
        },
        {
          title: "Validate the body",
          text: "The payload is size-capped, then checked with Zod. Only then does the server assemble the prompt.",
        },
        {
          title: "Reserve one attempt",
          text: "The daily allowance is reserved in a single conditional database update, so two overlapping requests cannot both pass the limit.",
        },
        {
          title: "Call the model",
          text: "Each attempt has its own timeout, and a shared deadline keeps the whole call, including a repair turn, inside the platform’s limit.",
        },
        {
          title: "Validate, and repair once",
          text: "If the response fails schema validation, the server sends the validation errors back to the model and retries once. It does not retry in a loop.",
        },
        {
          title: "Respond, or refund",
          text: "A usable recipe is returned. If nothing usable came back, the reserved attempt is refunded: always when the provider fails, and within a daily cap when the output is invalid. A prompt that keeps failing validation cannot be used to make unlimited calls.",
        },
        {
          title: "Log the cost",
          text: "Tokens, cost, latency, prompt version and whether the attempt was refunded are written for every call.",
        },
      ],
    },
    {
      heading: "Who can change a usage quota",
      paragraphs: [
        "Postgres holds the quota and the usage log. Row-Level Security is on the tables. A signed-in client can read their own usage row and cannot write it. Quota functions run only as the service role.",
        "An earlier policy covered every command, so a signed-in session could reset its own usage row and get past the free limit. That mattered, because each extra recipe is a paid model call. The replacement policy allows reads only, and the table grants are reduced to select as a second layer. Writes go through the edge function.",
      ],
    },
    {
      heading: "Evaluation and CI",
      paragraphs: [
        "Every prompt change runs against a fixed set of cases: baseline recipes, allergens, vegan, gluten-free, stacked constraints, sugar and sweetness, texture, portions and language. Rule-based checkers then read the English output. Runs that call the paid model are capped in cost.",
        "The harness is 49 cases, three runs each. 146 of 147 checks passed on format and dietary constraints. The one failure was a real rule break: a vegan blueberry muffin kept milk in the ingredient name. The checker reads that name, because it is the shopping list. A note that says “plant-based” does not count if the line a baker skims still says milk.",
        "GitHub Actions type-checks, tests, and dry-runs database migrations on every pull request. Migrations and edge functions deploy on merge. Behaviour changes go through a test-first loop, then a dual-model review: two reviewer models read the same diff independently.",
      ],
    },
    {
      heading: "The landing page",
      paragraphs: [
        "On the marketing page I raised the Lighthouse mobile performance score from 68 to 93 and accessibility from 88 to 100, brought the main bundle down from 366 KB to 263 KB gzipped, and fixed colour contrast.",
      ],
    },
    {
      heading: "Outcome",
      paragraphs: [
        "The site is live. The model is called only from the server. The evaluation suite caught a vegan recipe that still listed milk. The try page shows the adjustments using recipes prepared in advance, so visitors can try the demo without triggering a new model call.",
      ],
    },
  ],
  liveHref: site.bakesfriend,
  liveLabel: "Visit bakesfriend.com",
};
