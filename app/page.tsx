import { Hero } from "@/components/hero/Hero";
import { BigType } from "@/components/home/BigType";
import { FinalCta } from "@/components/home/FinalCta";
import { Numbers } from "@/components/home/Numbers";
import { Process } from "@/components/home/Process";
import { Services } from "@/components/home/Services";
import { Toolkit } from "@/components/home/Toolkit";
import { TrustStrip } from "@/components/home/TrustStrip";
import { SelectedWork } from "@/components/work/SelectedWork";

export default function HomePage() {
  return (
    <>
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
