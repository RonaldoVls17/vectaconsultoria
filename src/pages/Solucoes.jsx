import React from 'react';
import SolutionsHero from '../components/solutions/SolutionsHero';
import FeaturedSolution from '../components/solutions/FeaturedSolution';
import SolutionsGrid from '../components/solutions/SolutionsGrid';
import PricingSection from '../components/solutions/PricingSection';
import FaqSection from '../components/solutions/FaqSection';

export default function Solucoes() {
  return (
    <>
      <SolutionsHero />
      <FeaturedSolution />
      <SolutionsGrid />
      <PricingSection />
      <FaqSection />
    </>
  );
}