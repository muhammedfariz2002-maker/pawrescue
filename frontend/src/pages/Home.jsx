import React from 'react';
import HeroSection from '../components/HeroSection';
import RescuedPetsSection from '../components/RescuedPetsSection';
import ImpactSection from '../components/ImpactSection';
import Testimonials from '../components/Testimonials';
import QuickLinks from '../components/QuickLinks';

function Home() {
  return (
    <div>
      <HeroSection />
      <section className="rescued-background">
      <RescuedPetsSection showButton={true} limit={3} title='Recently Rescued Pets'/>
      </section>
      <ImpactSection />
      <Testimonials />
      <QuickLinks />
    </div>
  );
}

export default Home;
