// app/page.js
import BenefitSection from "@/components/BenefitSection";
import ContentLeverageSection from "@/components/ContentLeverageSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import LandingHero from "@/components/LandingHero";
import NoTechSection from "@/components/NoTechSection";
import StorySection from "@/components/StorySection";
import WhatYouGetSection from "@/components/WhatYouGetSection";
import WhoIsItForSection from "@/components/WhoIsForItSection";

export default function Home() {
  return (
    <>
      <LandingHero></LandingHero>
  <BenefitSection></BenefitSection>
  <StorySection></StorySection>
  <NoTechSection></NoTechSection>
  <HowItWorksSection></HowItWorksSection>
  <ContentLeverageSection></ContentLeverageSection>
  <WhoIsItForSection></WhoIsItForSection>
  <WhatYouGetSection></WhatYouGetSection>
    </>


  );
}