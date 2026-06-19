import { CONTACT } from '@/lib/constants';
import { FaWhatsapp, FaEnvelope } from 'react-icons/fa';

export default function BookingCTA({ tourTitle }: { tourTitle?: string }) {
  const message = tourTitle
    ? `Hi! I'm interested in the "${tourTitle}" tour. Can you help me book?`
    : "Hi! I'm interested in booking a Galápagos tour.";
  const whatsappUrl = `${CONTACT.whatsappLink}?text=${encodeURIComponent(message)}`;
  const emailSubject = tourTitle
    ? `Booking inquiry: ${tourTitle}`
    : 'Tour booking inquiry';
  const mailtoUrl = `mailto:${CONTACT.email}?subject=${encodeURIComponent(emailSubject)}`;

  return (
    <div className="space-y-3">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 w-full bg-green-500 hover:bg-green-600 text-white font-semibold py-3 rounded-lg transition-colors"
      >
        <FaWhatsapp className="w-5 h-5" />
        Book via WhatsApp
      </a>
      <a
        href={mailtoUrl}
        className="flex items-center justify-center gap-2 w-full bg-ocean hover:bg-ocean-dark text-white font-semibold py-3 rounded-lg transition-colors"
      >
        <FaEnvelope className="w-5 h-5" />
        Email Us
      </a>
    </div>
  );
}
