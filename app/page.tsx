import { Hero } from "@/components/hero/Hero";
import { BigType } from "@/components/home/BigType";
import { FinalCta } from "@/components/home/FinalCta";
import { Numbers } from "@/components/home/Numbers";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { Toolkit } from "@/components/home/Toolkit";
import { TrustStrip } from "@/components/home/TrustStrip";
import { SelectedWork } from "@/components/work/SelectedWork";
import { site } from "@/data/site";
import { siteUrl } from "@/lib/site-url";

/** Who the site is about, for search engines. Only facts that are already on the page; "<" is escaped below. */
const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.tagline,
  description: site.description,
  url: siteUrl,
  sameAs: site.socials.filter((social) => social.href).map((social) => social.href),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, "\\u003c") }}
      />
      <Hero />
      <TrustStrip />
      <Services />
      <SelectedWork />
      <Numbers />
      <Toolkit />
      <Process />
      <BigType />
      <FinalCta />
    </>
  );
}
