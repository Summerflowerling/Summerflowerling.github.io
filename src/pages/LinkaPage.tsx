import { CaseStudy } from "../components/CaseStudy";
import { Seo } from "../components/Seo";
import { linka } from "../content/linka";
import { routeSeo } from "../content/seo";

export function LinkaPage() {
  return (
    <>
      <Seo meta={routeSeo.linka} />
      <CaseStudy study={linka} />
    </>
  );
}
