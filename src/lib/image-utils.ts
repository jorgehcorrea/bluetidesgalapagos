export function getTourImagePath(localPath: string): string {
  if (localPath.startsWith('/')) return localPath;
  if (localPath.startsWith('public/')) return '/' + localPath.slice(7);
  return '/images/tours/' + localPath;
}

export function getMainImagePath(tourId: string): string {
  return `/images/tours/${tourId}/main.webp`;
}

export function getMainImageFallback(tourId: string): string {
  return `/images/tours/${tourId}/main.jpg`;
}

export function getResponsiveSrc(tourId: string): {
  src: string;
  srcSet: string;
  fallback: string;
} {
  const base = `/images/tours/${tourId}`;
  return {
    src: `${base}/main.webp`,
    srcSet: `${base}/main-small.webp 400w, ${base}/main-medium.webp 800w, ${base}/main-large.webp 1200w`,
    fallback: `${base}/main.jpg`,
  };
}
