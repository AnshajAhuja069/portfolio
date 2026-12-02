import { Hero } from "@/components/hero/Hero";
import { SelectedWork } from "@/components/work/SelectedWork";
import { Anatomy } from "@/components/anatomy/Anatomy";
import { ScaleBand } from "@/components/scale/ScaleBand";
import { Approach } from "@/components/about/Approach";
import { Contact } from "@/components/contact/Contact";
import { Bird } from "@/components/critters/Bird";

export default function HomePage() {
  return (
    <>
      <Hero />
      <SelectedWork />
      <Anatomy />
      <ScaleBand />
      <Approach />
      <Contact />
      <Bird />
    </>
  );
}
