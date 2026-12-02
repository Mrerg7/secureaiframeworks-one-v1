export const SITE = {
  name: 'secureaiframeworks.one',
  title: 'secureaiframeworks.one | The One for Secure AI Frameworks — Premium Domain',
  description:
    'secureaiframeworks.one — The One for Secure AI Frameworks. A premium, high-conversion landing page positioning this as the definitive, singular choice for enterprise AI security, guardrails, and trustworthy frameworks.',
  url: 'https://secureaiframeworks.one',
  email: 'sales@desertrich.com',
  locale: 'en_US',
  location: 'Scottsdale, Arizona',
  price: '15997',
  googleSiteVerification: 'i3lCVDSEuEosrNsJwy4_vWvNU0E0UgiWTEHeALjXPiY',
  /** On-domain JPEG so Googlebot can crawl Product.image (Cloudflare Images 403s bots). */
  productImage: 'https://secureaiframeworks.one/product.jpg',
  ogImage: 'https://secureaiframeworks.one/og-image.jpg',
  productImages: [
    'https://secureaiframeworks.one/images/product-1x1.jpg',
    'https://secureaiframeworks.one/images/product-4x3.jpg',
    'https://secureaiframeworks.one/images/product-16x9.jpg',
    'https://secureaiframeworks.one/product.jpg',
  ],
  /** Cloudflare Web Analytics token - set via CF_PAGES_ANALYTICS_TOKEN env var or add manually */
  cfAnalyticsToken: import.meta.env.CF_PAGES_ANALYTICS_TOKEN || '',
} as const;

export const ACQUISITION_MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent('Acquisition Inquiry - secureaiframeworks.one')}&body=${encodeURIComponent('Hello,\n\nI am interested in acquiring secureaiframeworks.one. Please provide details and next steps.\n\nBest regards,')}`;
