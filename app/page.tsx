import { Hero } from "@/components/hero/Hero";
import { Services } from "@/components/home/Services";
import { TrustStrip } from "@/components/home/TrustStrip";
import { SelectedWork } from "@/components/work/SelectedWork";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Services />
      <SelectedWork />
    </>
  );
}
