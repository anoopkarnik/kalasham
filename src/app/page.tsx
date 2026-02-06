import Navigation from '@/components/Navigation';
import Hero from '@/components/Hero';
import OurApproach from '@/components/OurApproach';
import TheChallenge from '@/components/TheChallenge';
import FocusAreas from '@/components/FocusAreas';
import SDGConstellation from '@/components/SDGConstellation';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Navigation />
      <Hero />
      <OurApproach />
      <TheChallenge />
      <FocusAreas />
      <SDGConstellation />
      <Footer />
    </main>
  );
}
