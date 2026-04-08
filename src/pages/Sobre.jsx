import React from 'react';
import AboutHero from '../components/about/AboutHero';
import AcronymSection from '../components/about/AcronymSection';
import OriginSection from '../components/about/OriginSection';
import HistorySection from '../components/about/HistorySection';
import MissionVisionValues from '../components/about/MissionVisionValues';
import FounderSection from '../components/about/FounderSection';

export default function Sobre() {
  return (
    <>
      <AboutHero />
      <AcronymSection />
      <OriginSection />
      <HistorySection />
      <MissionVisionValues />
      <FounderSection />
    </>
  );
}