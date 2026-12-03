import { CaseStudy } from "../components/CaseStudy";
import { Seo } from "../components/Seo";
import { bakesfriend } from "../content/bakesfriend";
import { routeSeo } from "../content/seo";

export function BakesFriendPage() {
  return (
    <>
      <Seo meta={routeSeo.bakesfriend} />
      <CaseStudy study={bakesfriend} />
    </>
  );
}
