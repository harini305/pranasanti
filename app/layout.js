import localFont from 'next/font/local';
import './styles/base.css';
import './styles/header.css';
import './styles/hero.css';
import './styles/about.css';
import './styles/retreats.css';
import './styles/tours.css';
import './styles/experiences.css';
import './styles/team.css';
import './styles/contact.css';
import './styles/footer.css';

// Font 1: Instrument Sans, open-licence stand-in for the logo's Helvetica-style wordmark.
const sans = localFont({
  src: [
    { path: './fonts/instrument-sans-latin-400-normal.woff2', weight: '400', style: 'normal' },
    { path: './fonts/instrument-sans-latin-500-normal.woff2', weight: '500', style: 'normal' },
    { path: './fonts/instrument-sans-latin-600-normal.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-sans',
  display: 'swap',
});

// Font 2: Quattrocento, the source site's own heading serif.
const serif = localFont({
  src: [
    { path: './fonts/quattrocento-latin-400-normal.woff2', weight: '400', style: 'normal' },
  ],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata = {
  title: 'Pranasanti | Yoga & cultural retreats in Bali',
  description:
    'Authentic Balinese Experiences by Ni Luh Manis, a Jero Priestess. Pranasanti takes you to the heart of Bali through spiritual and cultural tours, retreats and yoga classes.',
};

export const viewport = { themeColor: '#13233A' };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body>
        {/* Shared image shape: the pointed lobe of the Pranasanti triquetra */}
        <svg width="0" height="0" aria-hidden="true" focusable="false" style={{ position: 'absolute' }}>
          <defs>
            <clipPath id="lobe" clipPathUnits="objectBoundingBox">
              <path d="M0,1 L0,0.34 C0,0.17 0.26,0.05 0.5,0 C0.74,0.05 1,0.17 1,0.34 L1,1 Z" />
            </clipPath>
          </defs>
        </svg>
        {children}
      </body>
    </html>
  );
}
