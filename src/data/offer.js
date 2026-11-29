// Founding offer page (/offer). The page and vite.config.js (link preview) both read this file.
// Spots, deadline and WhatsApp message are in src/config.js so they can be edited in one place.
import { FOUNDING_SPOTS_LEFT, FOUNDING_SPOTS_TOTAL } from '../config.js';

export const foundingOpen = FOUNDING_SPOTS_LEFT > 0;

export const offer = {
  path: '/offer',
  title: 'Founding offer: AI assistant for your shop',
  // og:title is exactly this, without the "| JBN Media" suffix.
  ogTitle: 'Founding offer: AI assistant for your shop',
  seoDescription: foundingOpen
    ? `An AI assistant on WhatsApp and your website that answers customers from your price list, quotes delivery and takes the order. Founding price for the first ${FOUNDING_SPOTS_TOTAL} shops, with a free demo.`
    : 'An AI assistant on WhatsApp and your website that answers customers from your price list, quotes delivery and takes the order. Get a free demo built for your shop.',
  video: '/case-studies/goherbal-widget/widget-demo-portrait.mp4',
  poster: '/case-studies/goherbal-widget/widget-demo-poster.jpg',
  posterSize: { width: 1080, height: 1350 },
  posterAlt: 'Demo of the JBN Media AI chat assistant on the GoHerbal website, answering questions about products, prices and delivery.',
  regular: { setup: '30,000', monthly: '6,000' },
  options: [
    { id: 'a', name: 'Option A', amount: '9,900', unit: 'setup', lines: ['+ KES 3,500/month'] },
    {
      id: 'b',
      name: 'Option B: pay per order',
      amount: '0',
      unit: 'setup',
      lines: ['KES 50 per order the assistant closes', 'KES 1,500/month minimum', '3-month minimum term'],
    },
  ],
};
