import Link from 'next/link';

interface HeroProps {
  title: string;
  subtitle?: string;
  ctaText?: string;
  ctaHref?: string;
  backgroundImage?: string;
  compact?: boolean;
}

export default function Hero({
  title,
  subtitle,
  ctaText = 'Explore Tours',
  ctaHref = '/tours',
  backgroundImage,
  compact = false,
}: HeroProps) {
  return (
    <section
      className={`relative ${compact ? 'py-16 md:py-24' : 'py-24 md:py-40'} bg-ocean-dark overflow-hidden`}
    >
      {backgroundImage && (
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${backgroundImage})` }}
        >
          <div className="absolute inset-0 bg-ocean-dark/60" />
        </div>
      )}

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className={`${compact ? 'text-3xl md:text-4xl' : 'text-4xl md:text-6xl'} font-bold text-white mb-4 leading-tight`}>
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-ocean-light max-w-2xl mx-auto mb-8">
            {subtitle}
          </p>
        )}
        {ctaText && (
          <Link
            href={ctaHref}
            className="inline-block bg-coral hover:bg-coral/90 text-white font-semibold px-8 py-3 rounded-full transition-colors text-lg"
          >
            {ctaText}
          </Link>
        )}
      </div>
    </section>
  );
}
