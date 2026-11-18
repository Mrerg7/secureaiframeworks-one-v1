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
  /**
   * On-domain JPEG so Googlebot can crawl Product.image
   * (Cloudflare Images historically 403'd bots → Search Console "Missing field image").
   */
  productImage: 'https://secureaiframeworks.one/product.jpg',
  ogImage: 'https://secureaiframeworks.one/og-image.jpg',
  /** Google recommends 1x1, 4x3, and 16x9 Product images for merchant listings. */
  productImages: [
    {
      url: 'https://secureaiframeworks.one/images/product-1x1.jpg',
      width: 768,
      height: 768,
    },
    {
      url: 'https://secureaiframeworks.one/images/product-4x3.jpg',
      width: 1024,
      height: 768,
    },
    {
      url: 'https://secureaiframeworks.one/images/product-16x9.jpg',
      width: 1144,
      height: 644,
    },
    {
      url: 'https://secureaiframeworks.one/product.jpg',
      width: 1144,
      height: 768,
    },
  ],
} as const;

export const ACQUISITION_MAILTO = `mailto:${SITE.email}?subject=${encodeURIComponent('Acquisition Inquiry - secureaiframeworks.one')}&body=${encodeURIComponent('Hello,\n\nI am interested in acquiring secureaiframeworks.one. Please provide details and next steps.\n\nBest regards,')}`;
