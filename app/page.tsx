import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { Services } from "@/components/home/Services";
import { Showcase } from "@/components/home/Showcase";

export default function Home() {
  return (
    <>
      <Hero />
      <Showcase />
      <Marquee />
      <Services />
    </>
  );
}
