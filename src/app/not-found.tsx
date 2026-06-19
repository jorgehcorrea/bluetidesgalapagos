import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <h1 className="text-6xl font-bold text-ocean-dark mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">This page doesn&apos;t exist.</p>
      <Link
        href="/"
        className="bg-ocean hover:bg-ocean-dark text-white font-semibold px-6 py-3 rounded-full transition-colors"
      >
        Back to Home
      </Link>
    </div>
  );
}
