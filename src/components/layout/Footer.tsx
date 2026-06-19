import Link from 'next/link';
import { SITE_NAME, CONTACT, NAV_LINKS } from '@/lib/constants';
import { FaWhatsapp, FaInstagram, FaFacebook, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-ocean-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{SITE_NAME}</h3>
            <p className="text-ocean-light text-sm leading-relaxed">
              Premium day tours and exclusive experiences in the Galápagos Islands.
              Sustainable tourism that preserves the archipelago&apos;s natural heritage.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="https://www.instagram.com/bluetidesgalapagos/" target="_blank" rel="noopener noreferrer" className="text-ocean-light hover:text-white transition-colors" aria-label="Instagram">
                <FaInstagram className="w-5 h-5" />
              </a>
              <a href="https://www.facebook.com/bluetidesgalapagos" target="_blank" rel="noopener noreferrer" className="text-ocean-light hover:text-white transition-colors" aria-label="Facebook">
                <FaFacebook className="w-5 h-5" />
              </a>
              <a href={CONTACT.whatsappLink} target="_blank" rel="noopener noreferrer" className="text-ocean-light hover:text-white transition-colors" aria-label="WhatsApp">
                <FaWhatsapp className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Explore</h4>
            <nav className="space-y-2">
              {NAV_LINKS.map((link) => (
                <Link key={link.href} href={link.href} className="block text-sm text-ocean-light hover:text-white transition-colors">
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact Us</h4>
            <div className="space-y-3 text-sm text-ocean-light">
              <a href={`tel:${CONTACT.whatsapp}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <FaPhone className="w-4 h-4 shrink-0" />
                {CONTACT.phone}
              </a>
              <a href={`mailto:${CONTACT.email}`} className="flex items-center gap-2 hover:text-white transition-colors">
                <FaEnvelope className="w-4 h-4 shrink-0" />
                {CONTACT.email}
              </a>
              <div className="flex items-start gap-2">
                <FaMapMarkerAlt className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{CONTACT.address}</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-ocean text-center text-sm text-ocean-light">
          &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
