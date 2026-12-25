import Image from 'next/image';
import { ArrowRight, CheckCircle2, Leaf, MessageCircle, Sprout } from 'lucide-react';
import { ContactForm } from '@/components/contact-form';
import { ServiceCard, type Service } from '@/components/service-card';
import { SiteHeader } from '@/components/site-header';

const services: Service[] = [
  {
    title: 'Landscape design',
    description: 'Plan a garden that fits your space, practical needs and the way you want to use it.',
    image: '/images/landscape-design.jpg',
    icon: 'trees',
    value: 'Landscape design',
  },
  {
    title: 'Garden maintenance',
    description: 'Keep lawns, planting beds and outdoor details looking cared for through the seasons.',
    image: '/images/garden-maintenance.jpg',
    icon: 'sprout',
    value: 'Garden maintenance',
  },
  {
    title: 'Hardscaping',
    description: 'Bring structure to your garden with patios, paths, edging and durable outdoor surfaces.',
    image: '/images/hardscaping.jpg',
    icon: 'leaf',
    value: 'Hardscaping',
  },
];

export default function Home() {
  return (
    <div id="top" className="min-h-screen">
      <a className="skip-link" href="#main">Skip to content</a>
      <SiteHeader />
      <main id="main">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">Design · Build · Maintain</span>
              <h1>Outdoor spaces with <span>room to grow.</span></h1>
              <p>From thoughtful garden design to ongoing care and hardscaping, explore ways to make your outdoor space work beautifully for you.</p>
              <div className="hero-actions">
                <a className="button-primary" href="#contact">Talk about your garden <ArrowRight size={18} aria-hidden="true" /></a>
                <a className="button-secondary" href="#services">Explore services</a>
              </div>
              <div className="hero-note">
                <CheckCircle2 size={18} aria-hidden="true" />
                Practical ideas, considered planting and spaces made for everyday life.
              </div>
            </div>
            <div className="hero-image-wrap">
              <div className="hero-image">
                <Image
                  src="/images/hero-garden.jpg"
                  alt="Illustrative view of a lush garden with a landscaped path"
                  fill priority sizes="(max-width: 767px) 100vw, 52vw"
                />
                <div className="image-caption"><Leaf size={19} aria-hidden="true" /><span>Make more of the space you have</span></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services" aria-labelledby="services-title">
          <div className="container">
            <div className="section-heading center">
              <span className="eyebrow">What we can help with</span>
              <h2 id="services-title">A garden that works for you</h2>
              <p>Start with one improvement or bring the whole outdoor space together. Choose a service to begin the conversation.</p>
            </div>
            <div className="service-grid">
              {services.map((service) => <ServiceCard key={service.value} service={service} />)}
            </div>
          </div>
        </section>

        <section className="section approach-section" id="approach" aria-labelledby="approach-title">
          <div className="container approach-grid">
            <div className="approach-copy">
              <span className="eyebrow">A considered process</span>
              <h2 id="approach-title">Good outdoor spaces start with listening.</h2>
              <p>Every garden has its own light, shape and possibilities. A useful first step is to understand what matters to you, what the space needs and what feels achievable.</p>
              <div className="steps">
                <div className="step"><span className="step-number">01</span><div><h3>Talk through your ideas</h3><p>Share the space, the challenges and how you would like to use it.</p></div></div>
                <div className="step"><span className="step-number">02</span><div><h3>Explore the right approach</h3><p>Discuss suitable planting, layout, materials and the work involved.</p></div></div>
                <div className="step"><span className="step-number">03</span><div><h3>Plan your next step</h3><p>Decide what to tackle first and how to move the project forward.</p></div></div>
              </div>
              <a className="text-link" href="#contact">Start a conversation <ArrowRight size={17} aria-hidden="true" /></a>
            </div>
            <div className="approach-visual">
              <Image
                src="/images/outdoor-living.jpg"
                alt="Illustrative outdoor living space surrounded by garden planting"
                fill sizes="(max-width: 767px) 100vw, 42vw"
              />
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="container contact-grid">
            <div className="contact-copy">
              <span className="eyebrow">Get in touch</span>
              <h2 id="contact-title">Let’s talk about your outdoor space.</h2>
              <p>Tell us what you have in mind. Include the service you are interested in and a few details about the space, and we can take it from there.</p>
              <div className="contact-points">
                <div className="contact-point"><MessageCircle size={21} aria-hidden="true" /><span>Start with a few details about your project.</span></div>
                <div className="contact-point"><Sprout size={21} aria-hidden="true" /><span>Choose a service or select “Not sure yet”.</span></div>
                <div className="contact-point"><CheckCircle2 size={21} aria-hidden="true" /><span>You will see a clear confirmation when an enquiry is sent.</span></div>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand">
              <a className="brand" href="#top" aria-label="GreenScape home">
                <span className="brand-mark"><Leaf size={22} aria-hidden="true" /></span>
                <span><span className="brand-name">GreenScape</span><span className="brand-tagline">Landscaping services</span></span>
              </a>
              <p>Thoughtful landscaping, garden care and outdoor spaces shaped around the people who use them.</p>
            </div>
            <nav className="footer-links" aria-label="Footer navigation">
              <a href="#services">Services</a><a href="#approach">Our approach</a><a href="#contact">Contact</a><a href="#top">Back to top</a>
            </nav>
          </div>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} GreenScape Landscaping Services</span>
            <span>Designed for outdoor living.</span>
          </div>
        </div>
      </footer>
    </div>
  );
}