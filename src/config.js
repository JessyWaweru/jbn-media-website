// ─── Edit your contact details here. Everything on the site reads from this file. ───
export const SITE = {
  name: 'JBN Media',
  url: 'https://jbnmedia.org',
  domain: 'jbnmedia.org',
  tagline: 'AI assistants, websites and M‑Pesa payments for Kenyan businesses.',
  // WhatsApp number in international format: digits only, no "+", no spaces, no leading 0.
  whatsapp: '254115393779',
  whatsappDisplay: '0115 393 779',
  // Number for normal phone calls.
  phone: '+254115393779',
  phoneDisplay: '0115 393 779',
  email: 'hello@jbnmedia.org',
  location: 'Kenya',
  hours: 'Mon to Sat, 8am to 6pm',
};

export const waLink = (message = "Hi JBN Media, I'd like to know more about your services.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message).replace(/'/g, '%27')}`;

export const telLink = () => `tel:${SITE.phone}`;

export const mailLink = (subject = 'Enquiry from jbnmedia.org', body = '') =>
  `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`;

// ─── Founding offer page (/offer). Edit these by hand. ───
// How many of the 3 founding spots are still open. Set to 0 to hide the founding prices
// and show only the regular price. Never animate or fake this number.
export const FOUNDING_SPOTS_TOTAL = 3;
export const FOUNDING_SPOTS_LEFT = 3;
// Shown as "Order by <date> to go live before the December rush."
export const OFFER_DEADLINE = 'Fri Dec 11';
// The offer's WhatsApp button goes to SITE.whatsapp (above) with this message pre-filled.
export const OFFER_WA_MESSAGE = "Hi Jessy, I saw the JBN Media assistant offer. I'd like a free demo for my shop. My shop is: ";
