import type { Metadata } from 'next';
import Hero from '@/components/layout/Hero';
import ContactForm from '@/components/forms/ContactForm';
import { CONTACT, SITE_NAME } from '@/lib/constants';
import { FaWhatsapp, FaEnvelope, FaPhone, FaMapMarkerAlt, FaClock } from 'react-icons/fa';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: `Contact ${SITE_NAME} to book your Galápagos tour. WhatsApp, email, or visit us in Puerto Ayora, Santa Cruz Island.`,
};

export default function ContactPage() {
  return (
    <>
      <Hero
        title="Contact Us"
        subtitle="We'd love to help you plan your Galápagos adventure"
        compact
        ctaText=""
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
            <ContactForm />
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Get in Touch</h2>

            <ContactItem
              icon={<FaWhatsapp className="w-5 h-5 text-green-500" />}
              label="WhatsApp"
              value={CONTACT.phone}
              href={CONTACT.whatsappLink}
            />
            <ContactItem
              icon={<FaEnvelope className="w-5 h-5 text-ocean" />}
              label="Email"
              value={CONTACT.email}
              href={`mailto:${CONTACT.email}`}
            />
            <ContactItem
              icon={<FaPhone className="w-5 h-5 text-ocean" />}
              label="Phone"
              value={CONTACT.phone}
              href={`tel:${CONTACT.whatsapp}`}
            />
            <ContactItem
              icon={<FaMapMarkerAlt className="w-5 h-5 text-coral" />}
              label="Office"
              value={CONTACT.address}
            />
            <ContactItem
              icon={<FaClock className="w-5 h-5 text-sage" />}
              label="Hours"
              value="Monday - Saturday: 7:00 AM - 7:00 PM"
            />

            <div className="mt-8 rounded-xl overflow-hidden border border-gray-200 h-64">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15959.4!2d-90.3113!3d-0.7453!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9033c0e5e!2sPuerto%20Ayora!5e0!3m2!1sen!2sec"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Blue Tides Galápagos office location"
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function ContactItem({ icon, label, value, href }: { icon: React.ReactNode; label: string; value: string; href?: string }) {
  const content = (
    <div className="flex items-start gap-3 p-4 rounded-lg hover:bg-gray-50 transition-colors">
      <div className="mt-0.5">{icon}</div>
      <div>
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <p className="text-gray-900">{value}</p>
      </div>
    </div>
  );

  if (href) {
    return <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}>{content}</a>;
  }
  return content;
}
