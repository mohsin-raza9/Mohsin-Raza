import { Hero } from "@/components/hero/Hero";
import { Services } from "@/components/home/Services";
import { TrustStrip } from "@/components/home/TrustStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustStrip />
      <Services />
    </>
  );
}
