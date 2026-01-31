// app/page.js
import BenefitSection from "@/components/BenefitSection";
import ContentLeverageSection from "@/components/ContentLeverageSection";
import HowItWorksSection from "@/components/HowItWorksSection";
import LandingHero from "@/components/LandingHero";
import MeetTheCreatorSection from "@/components/MeetTheCreatorSection";
import NoTechSection from "@/components/NoTechSection";
import StorySection from "@/components/StorySection";
import WhatYouGetSection from "@/components/WhatYouGetSection";
import WhoIsItForSection from "@/components/WhoIsForItSection";
import SuccessStoriesSection from "@/components/SucessStoriesSection";
import FAQSection from "@/components/FAQSection";
import TestimonialsSection from "@/components/TestimonialSection";

export default function Home() {
  return (
    <>
      <LandingHero></LandingHero>
  <BenefitSection></BenefitSection>
  <StorySection></StorySection>
  <NoTechSection></NoTechSection>
  <TestimonialsSection></TestimonialsSection>
  <HowItWorksSection></HowItWorksSection>
  <ContentLeverageSection></ContentLeverageSection>
  <WhoIsItForSection></WhoIsItForSection>
  <WhatYouGetSection></WhatYouGetSection>
  <MeetTheCreatorSection></MeetTheCreatorSection>
  <SuccessStoriesSection></SuccessStoriesSection>
  <FAQSection></FAQSection>
  
    </>


  );
}