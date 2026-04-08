import React from 'react';
import HeroSection from '../components/home/HeroSection';
import SocialProofBar from '../components/home/SocialProofBar';
import PainPointsSection from '../components/home/PainPointsSection';
import HowItWorksSection from '../components/home/HowItWorksSection';
import WhyVectaSection from '../components/home/WhyVectaSection';
import FeaturedProductSection from '../components/home/FeaturedProductSection.jsx';
import CtaSection from '../components/home/CtaSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <SocialProofBar />
      <PainPointsSection />
      <HowItWorksSection />
      <WhyVectaSection />
      <FeaturedProductSection />
      <CtaSection />
    </>
  );
}