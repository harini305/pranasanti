/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { unoptimized: true },
  // Static assets keep their names, so cache them hard (rename a file when it changes).
  async headers() {
    const year = [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }];
    return [
      { source: '/img/:path*', headers: year },
      { source: '/video/:path*', headers: year },
      { source: '/mark.svg', headers: year },
    ];
  },
  async redirects() {
    const to = (dest) => (source) => ({ source, destination: dest, permanent: true });
    return [
      ...['/about-us', '/introduction'].map(to('/#about')),
      ...['/shop', '/booking/:slug*', '/product-category/:slug*'].map(to('/#retreats')),
      ...['/tours', '/trips', '/ancient-wisdom-and-culture-tour', '/mindful-and-compassionate-nature-walk', '/spiritual-and-stillness-trip'].map(to('/#tours')),
      ...['/retreats', '/retreat-organizer', '/activities', '/class-schedule'].map(to('/#experiences')),
      ...['/contact-us', '/cancellation-policy', '/privacy-policy'].map(to('/#contact')),
      ...['/our-blog', '/events-retreats-schedule', '/video-2', '/guided-meditation-005335', '/cart', '/checkout', '/my-account'].map(to('/')),
    ];
  },
};
export default nextConfig;
