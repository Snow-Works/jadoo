import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import Destinations from '@/components/sections/Destinations';
import TripSection from '@/components/sections/TripSection';
import Testimonials from '@/components/sections/Testimonials';
import Brands from '@/components/sections/Brands';
import Subscribe from '@/components/sections/Subscribe';
import Footer from '@/components/layout/Footer';
import ScrollProgress from '@/components/ui/ScrollProgress';

export default function Home() {
  return (
    <main>
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Services />
      <Destinations />
      <TripSection />
      <Testimonials />
      <Brands />
      <Subscribe />
      <Footer />
    </main>
  );
}
