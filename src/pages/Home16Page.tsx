import PageMeta from "@/seo/PageMeta";
import Section1 from "@/shared/sections/index-4/Section1";
import Section2 from "@/shared/sections/index-4/Section2";
import Section3 from "@/shared/sections/index-4/Section3";
import Section4 from "@/shared/sections/index-4/Section4";
import { SITE } from "@/config/site";

export default function Home16Page() {
  return (
    <>
      <PageMeta title={SITE.siteTitle} description={SITE.siteDescription} />
      <Section1 />
      <Section2 />
      <Section3 />
      <Section4 />
    </>
  );
}
