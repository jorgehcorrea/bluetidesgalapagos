import type { Metadata } from 'next';
import Hero from '@/components/layout/Hero';
import BookingCTA from '@/components/forms/BookingCTA';
import { SITE_NAME } from '@/lib/constants';
import { FaAnchor, FaGlobeAmericas, FaHandsHelping, FaUserTie } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'About Us',
  description: `Learn about ${SITE_NAME} — your local Galápagos tour operator committed to sustainable tourism and unforgettable experiences.`,
};

export default function AboutPage() {
  return (
    <>
      <Hero
        title="About Blue Tides"
        subtitle="Your local Galápagos experts since day one"
        compact
        ctaText=""
      />

      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose prose-lg max-w-none text-gray-600">
            <p>
              Blue Tides Galápagos was born from a simple belief: the Galápagos Islands should be
              experienced authentically, sustainably, and with the guidance of people who truly
              know these enchanted islands.
            </p>
            <p>
              Based in Puerto Ayora on Santa Cruz Island, we are a local travel agency specializing
              in personalized, exclusive tourism packages. Our certified bilingual naturalist guides
              bring the islands to life, sharing their deep knowledge of the unique wildlife and
              ecosystems that make this archipelago a world treasure.
            </p>
            <p>
              We offer over 25 day tours across four major islands — from snorkeling with
              hammerhead sharks at Kicker Rock to hiking the volcanic caldera of Sierra Negra.
              Every experience is designed to create lasting memories while protecting the
              natural heritage of the Galápagos.
            </p>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <ValueCard
              icon={<FaAnchor className="w-8 h-8 text-ocean" />}
              title="Local Expertise"
              text="We live and breathe the Galápagos. Our guides are certified locals who know every trail, bay, and wildlife hotspot."
            />
            <ValueCard
              icon={<FaGlobeAmericas className="w-8 h-8 text-sage" />}
              title="Sustainability"
              text="Responsible tourism is our foundation. We minimize environmental impact and support conservation efforts."
            />
            <ValueCard
              icon={<FaHandsHelping className="w-8 h-8 text-coral" />}
              title="Community First"
              text="We employ local guides, support local businesses, and reinvest in our island communities."
            />
            <ValueCard
              icon={<FaUserTie className="w-8 h-8 text-ocean-dark" />}
              title="Personalized Service"
              text="Every trip is tailored to you. Small groups, flexible schedules, and attention to detail."
            />
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Ready to Explore?</h2>
          <p className="text-gray-600 mb-8">Let us help you plan your perfect Galápagos adventure.</p>
          <div className="max-w-sm mx-auto">
            <BookingCTA />
          </div>
        </div>
      </section>
    </>
  );
}

function ValueCard({ icon, title, text }: { icon: React.ReactNode; title: string; text: string }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm text-center hover:shadow-md transition-shadow">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-sm text-gray-600">{text}</p>
    </div>
  );
}
