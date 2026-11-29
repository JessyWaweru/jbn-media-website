import { useEffect } from 'react';
import Seo from '../components/Seo';
import WaButton from '../components/WaButton';
import Faq from '../components/Faq';
import { FOUNDING_SPOTS_LEFT, FOUNDING_SPOTS_TOTAL, OFFER_DEADLINE, OFFER_WA_MESSAGE } from '../config';
import { MPESA } from '../data/work';
import { offer, foundingOpen } from '../data/offer';
import { Card, Chat, Check, Clock, Shield, Truck, Users } from '../components/Icons';

// A light page on purpose: most visitors open it from WhatsApp on a phone, so no WebGL effects.

const does = [
  { icon: <Chat />, title: 'Answers product and price questions', text: 'Straight from your own catalogue and price list, so the answers match what you sell.' },
  { icon: <Truck />, title: 'Quotes delivery', text: 'Tells the customer what delivery to their area costs before they order.' },
  { icon: <Card />, title: 'Takes the order', text: `Confirms what the customer wants and sends the ${MPESA} prompt to their phone.` },
  { icon: <Users />, title: 'Hands the chat to you', text: 'When a person is needed, the chat comes to you on WhatsApp.' },
];

const faqs = [
  {
    q: 'Do I need a new phone number?',
    a: "No. Your number can stay on the WhatsApp Business app. If you need one, I'll advise on a dedicated order line.",
  },
  { q: 'What do I pay monthly for?', a: 'Hosting, AI usage and updates.' },
  { q: 'Can it answer in Swahili?', a: 'Yes, it answers text messages in Swahili and English.' },
];

function OfferButton({ className = '' }) {
  return (
    <WaButton size="lg" message={OFFER_WA_MESSAGE} className={className}>
      Get my free demo on WhatsApp
    </WaButton>
  );
}

export default function Offer() {
  // The page has its own WhatsApp buttons, so hide the site's floating WhatsApp button and the
  // chat bubble here: on phones they sat over the demo video. See .hide-floats in styles.css.
  useEffect(() => {
    document.documentElement.classList.add('hide-floats');
    return () => document.documentElement.classList.remove('hide-floats');
  }, []);

  return (
    <>
      <Seo
        title={offer.title}
        ogTitle={offer.ogTitle}
        description={offer.seoDescription}
        image={{ src: offer.poster, ...offer.posterSize, alt: offer.posterAlt }}
      />

      {/* 1. Hero + 2. Demo video (side by side on wide screens, stacked on phones) */}
      <section className="page-hero offer-hero">
        <div className="container offer-hero-grid">
          <div className="offer-hero-copy">
            <span className="eyebrow">{foundingOpen ? `Founding offer · first ${FOUNDING_SPOTS_TOTAL} shops` : 'AI assistant for your shop'}</span>
            <h1>Your shop answers customers 24/7, <span className="hl">even while you sleep.</span></h1>
            <p className="lead">
              An AI assistant on WhatsApp and your website that answers questions from your own price list, quotes
              delivery, takes the order and hands hot leads to you.
            </p>
            <div className="offer-hero-actions">
              <OfferButton />
            </div>
          </div>

          <figure className="offer-video">
            <div className="offer-video-frame">
              <video
                src={offer.video}
                poster={offer.poster}
                width={offer.posterSize.width}
                height={offer.posterSize.height}
                controls
                muted
                playsInline
                preload="metadata"
                aria-label="Screen recording of the AI chat assistant on the GoHerbal website: a customer asks about products, prices and delivery, then places an order for two items."
              />
            </div>
            <figcaption>A real demo for GoHerbal, a Nairobi shop.</figcaption>
          </figure>
        </div>
      </section>

      {/* 3. What it does */}
      <section className="section offer-section">
        <div className="container">
          <div className="group-head">
            <span className="eyebrow">What it does</span>
            <h2>It handles the chat from question to order</h2>
          </div>
          <div className="mini-grid">
            {does.map((d) => (
              <div key={d.title} className="mini">
                <span className="icon-box">{d.icon}</span>
                <h3>{d.title}</h3>
                <p>{d.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Founding offer card */}
      <section className="section section-tint offer-section" id="price">
        <div className="container">
          <div className="founding">
            {foundingOpen ? (
              <>
                <span className="plan-badge founding-badge">Founding offer: first {FOUNDING_SPOTS_TOTAL} shops only</span>
                <h2>Founding price</h2>
                <p className="founding-regular">
                  Regular price:{' '}
                  <s>KES {offer.regular.setup} setup + KES {offer.regular.monthly}/month</s>
                </p>
                <div className="founding-options">
                  {offer.options.map((o) => (
                    <div key={o.id} className="founding-option">
                      <h3>{o.name}</h3>
                      <p className="founding-price">
                        <span className="plan-currency">KES</span>
                        <span className="plan-amount">{o.amount}</span>
                        <span className="plan-unit">{o.unit}</span>
                      </p>
                      <ul className="founding-lines">
                        {o.lines.map((l) => (<li key={l}>{l}</li>))}
                      </ul>
                    </div>
                  ))}
                </div>
                <p className="founding-spots">
                  <b>{FOUNDING_SPOTS_LEFT} of {FOUNDING_SPOTS_TOTAL}</b> founding spots left
                </p>
              </>
            ) : (
              <>
                <span className="plan-badge founding-badge">Founding spots are all taken</span>
                <h2>Price</h2>
                <div className="founding-options founding-options-single">
                  <div className="founding-option">
                    <h3>Setup and monthly</h3>
                    <p className="founding-price">
                      <span className="plan-currency">KES</span>
                      <span className="plan-amount">{offer.regular.setup}</span>
                      <span className="plan-unit">setup</span>
                    </p>
                    <p className="founding-extra">+ KES {offer.regular.monthly}/month</p>
                  </div>
                </div>
              </>
            )}
            <p className="founding-deadline">
              <Clock /> <span>Order by {OFFER_DEADLINE} to go live before the December rush.</span>
            </p>
            <OfferButton className="founding-cta" />
          </div>
        </div>
      </section>

      {/* 5. Risk removers */}
      <section className="section offer-section">
        <div className="container">
          <div className="risk-grid">
            <div className="mini risk">
              <span className="icon-box"><Shield /></span>
              <h3>14-day money-back guarantee</h3>
            </div>
            <div className="mini risk">
              <span className="icon-box"><Check /></span>
              <h3>Send me your price list and I&rsquo;ll build your own assistant demo by tomorrow, free.</h3>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FAQ */}
      <section className="section pt-0 offer-section">
        <div className="container narrow">
          <div className="group-head">
            <span className="eyebrow">Questions</span>
            <h2>Common questions</h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      {/* 7. Final call to action */}
      <section className="section pt-0 offer-section">
        <div className="container">
          <div className="cta-band offer-final">
            <div>
              <h2>See it working for your shop</h2>
              <p>Send your price list on WhatsApp and get your own demo, free.</p>
            </div>
            <div className="cta-actions">
              <OfferButton />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
