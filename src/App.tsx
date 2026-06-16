/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Analytics } from '@vercel/analytics/react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { FeaturedProducts } from './components/FeaturedProducts';
import { CustomCake } from './components/CustomCake';
import { Catering } from './components/Catering';
import { WhyChooseUs } from './components/WhyChooseUs';
import { Gallery } from './components/Gallery';
import { FAQ } from './components/FAQ';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bakery-100 selection:bg-bakery-action/30 selection:text-bakery-900">
      <Navigation />
      <Hero />
      <SocialProof />
      <FeaturedProducts />
      <CustomCake />
      <Catering />
      <WhyChooseUs />
      <Gallery />
      <FAQ />
      <FinalCTA />
      <Footer />

      {/* Sticky Order Button for Mobile */}
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] pointer-events-none">
        <a 
          href="#custom-cakes"
          className="pointer-events-auto block w-full bg-bakery-900 text-white text-center py-4 rounded-full font-semibold shadow-lg shadow-bakery-900/30 active:scale-95 transition-transform"
        >
          Order Now
        </a>
      </div>

      {/* Vercel Web Analytics */}
      <Analytics />
    </div>
  );
}
