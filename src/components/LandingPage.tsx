import { Navbar } from './Navbar';
import { Hero } from './Hero';
import { Features } from './Features';
import { PricingSection } from './PricingSection';
import { Templates } from './Templates';
import { Testimonials } from './Testimonials';
import { FAQ } from './FAQ';
import { CTA } from './CTA';
import { Footer } from './Footer';
import { ChatWidget } from './ChatWidget';

interface LandingPageProps {
  onSplashComplete?: boolean;
}

export function LandingPage({ onSplashComplete = false }: LandingPageProps) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <PricingSection />
      <Templates />
      <Testimonials />
      <FAQ />
      <CTA />
      <Footer />
      <ChatWidget onSplashComplete={onSplashComplete} />
    </div>
  );
}