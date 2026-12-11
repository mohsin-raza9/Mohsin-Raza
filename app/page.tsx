import { Hero } from "@/components/home/Hero";
import { Marquee } from "@/components/home/Marquee";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Services } from "@/components/home/Services";
import { Showcase } from "@/components/home/Showcase";

export default function Home() {
  return (
    <>
      <Hero />
      <Showcase />
      <Marquee />
      <Services />
      <SelectedWork />
    </>
  );
}
