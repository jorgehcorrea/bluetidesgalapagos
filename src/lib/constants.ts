export const SITE_NAME = 'Blue Tides Galápagos';
export const SITE_URL = 'https://galapagosbluetides.com';
export const SITE_DESCRIPTION = 'Premium day tours and exclusive experiences in the Galápagos Islands. Expert guides, sustainable tourism, authentic adventure.';

export const CONTACT = {
  whatsapp: '+593985305530',
  whatsappLink: 'https://wa.me/593985305530',
  email: 'info@galapagosbluetides.com',
  phone: '+593 98 530 5530',
  address: 'Av. Baltra y Tomás de Berlanga, Puerto Ayora, Santa Cruz, Galápagos, Ecuador',
};

export const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/tours', label: 'Tours' },
  { href: '/islands', label: 'Islands' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
];

export const ISLANDS = ['Santa Cruz', 'Isabela', 'San Cristóbal', 'Floreana'] as const;

export const DIFFICULTY_COLORS: Record<string, string> = {
  easy: 'bg-green-100 text-green-800',
  'easy-moderate': 'bg-lime-100 text-lime-800',
  moderate: 'bg-yellow-100 text-yellow-800',
  hard: 'bg-red-100 text-red-800',
};

export const ACTIVITY_COLORS: Record<string, string> = {
  hiking: 'bg-sage',
  snorkeling: 'bg-ocean',
  kayaking: 'bg-ocean-light',
  diving: 'bg-ocean-dark',
};
