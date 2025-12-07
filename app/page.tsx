'use client';

import dynamic from 'next/dynamic';
// import Header from '../components/layout/Header';
import Hero from '../components/sections/Hero';
import Philosophy from '../components/sections/Philosophy';
import Craftsmanship from '../components/sections/Craftsmanship';
import PortfolioGrid from '../components/sections/PortfolioGrid';
// import Services from '../components/sections/Services'; // Removed/Hidden based on flow
import CaseStudies from '../components/sections/CaseStudies';
import Testimonials from '../components/sections/Testimonials';
import Footer from '../components/sections/Footer';

// Dynamic import for heavy 3D components if needed later, but current sections are mainly 2D/Video
// const BentoGrid = dynamic(() => import('../components/sections/BentoGrid'), { ssr: false });

import MainLayout from '../components/layout/MainLayout';

export default function Home() {
  return (
    <MainLayout>
      {/* 
          Page Structure 
          - All sections are stacked vertically via MainLayout's flex-col
          - Background is controlled globally by MainLayout
      */}
      <Hero />
      <Philosophy />
      <PortfolioGrid />
      <Craftsmanship />
      <CaseStudies />
      <Testimonials />
      <Footer />
    </MainLayout>
  );
}
