'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { ArrowRight } from 'lucide-react';

type FormStatus = 'idle' | 'sending' | 'success' | 'error';

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle');
  const [message, setMessage] = useState('');

  useEffect(() => {
    function handleServiceSelected(event: Event) {
      const customEvent = event as CustomEvent<string>;
      const select = document.getElementById('service-interest') as HTMLSelectElement | null;
      if (select && customEvent.detail) select.value = customEvent.detail;
    }
    window.addEventListener('greenscape:service-selected', handleServiceSelected);
    return () => window.removeEventListener('greenscape:service-selected', handleServiceSelected);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;
    const form = event.currentTarget;
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());
    setStatus('sending');
    setMessage('');
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json() as { message?: string };
      if (!response.ok) {
        setStatus('error');
        setMessage(result.message ?? 'Your request could not be sent. Please try again.');
        return;
      }
      form.reset();
      setStatus('success');
      setMessage(result.message ?? 'Thank you. Your enquiry has been sent.');
    } catch {
      setStatus('error');
      setMessage('We could not connect. Your details are still in the form; please try again.');
    }
  }

  return (
    <div className="form-panel">
      <h3>Tell us about your space</h3>
      <p className="form-intro">Share a few details and we’ll get back to you about the next step.</p>
      <form className="form-grid" onSubmit={handleSubmit}>
        <div className="hp-field" aria-hidden="true"><label htmlFor="website">Leave this field empty</label><input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
        <div className="form-field">
          <label htmlFor="full-name">Your name</label>
          <input id="full-name" name="name" type="text" autoComplete="name" maxLength={100} minLength={2} required placeholder="Your name" />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <input id="email" name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" />
        </div>
        <div className="form-field">
          <label htmlFor="phone">Phone <span className="form-hint">(optional)</span></label>
          <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder="Your phone number" />
        </div>
        <div className="form-field">
          <label htmlFor="service-interest">Service you’re interested in</label>
          <select id="service-interest" name="service" required defaultValue="">
            <option value="" disabled>Choose a service</option>
            <option value="Landscape design">Landscape design</option>
            <option value="Garden maintenance">Garden maintenance</option>
            <option value="Hardscaping">Hardscaping</option>
            <option value="Not sure yet">Not sure yet</option>
          </select>
        </div>
        <div className="form-field full">
          <label htmlFor="project-message">A little about your project</label>
          <textarea id="project-message" name="message" minLength={10} maxLength={2000} required placeholder="What would you like to change or create in your outdoor space?" />
          <span className="form-hint">Please include enough detail for us to understand what you need.</span>
        </div>
        <div className="form-field full">
          <button className="button-primary form-submit" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? 'Sending your enquiry…' : 'Send enquiry'}
            {status !== 'sending' && <ArrowRight size={18} aria-hidden="true" />}
          </button>
          <span className="form-hint">Your details are sent securely to the configured GreenScape enquiry inbox.</span>
        </div>
      </form>
      {message && <p className={'form-message ' + (status === 'error' ? 'error' : status === 'success' ? 'success' : '')} role="status" aria-live="polite">{message}</p>}
    </div>
  );
}