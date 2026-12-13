import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import Destinations from '@/components/sections/Destinations';
import TripSection from '@/components/sections/TripSection';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Destinations />
      <TripSection />
    </main>
  );
}
