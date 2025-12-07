import Hero from '@/components/sections/Hero';
import Philosophy from '@/components/sections/Philosophy';
import Craftsmanship from '@/components/sections/Craftsmanship';
import PortfolioGrid from '@/components/sections/PortfolioGrid';
import CaseStudies from '@/components/sections/CaseStudies';
import Footer from '@/components/sections/Footer';

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <Hero />
      <Philosophy />
      <Craftsmanship />
      <PortfolioGrid />
      <CaseStudies />
      <Footer />
    </main>
  );
}
