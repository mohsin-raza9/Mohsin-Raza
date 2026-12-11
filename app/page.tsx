import { Hero } from "@/components/home/Hero";
import { Highlights } from "@/components/home/Highlights";
import { Marquee } from "@/components/home/Marquee";
import { Process } from "@/components/home/Process";
import { SelectedWork } from "@/components/home/SelectedWork";
import { Services } from "@/components/home/Services";
import { Showcase } from "@/components/home/Showcase";
import { Toolkit } from "@/components/home/Toolkit";

export default function Home() {
  return (
    <>
      <Hero />
      <Showcase />
      <Marquee />
      <Services />
      <SelectedWork />
      <Highlights />
      <Toolkit />
      <Process />
    </>
  );
}
