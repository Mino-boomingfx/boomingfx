"use client";
import React, { useState } from 'react';
import { Mail, MapPin, Clock, CheckCircle2, AlertCircle, Loader2, ArrowRight } from 'lucide-react';
import { useSiteContent } from '@/context/ContentContext';
import { Container, CtaBand, PageHero } from '@/components/ui';

const inputClass =
  "w-full rounded-lg border border-brand-line bg-white px-4 py-3.5 text-base text-slate-900 shadow-sm outline-none transition-all placeholder:text-slate-400 focus:border-brand focus:ring-4 focus:ring-brand/10";

export default function ContactUs() {
  const { content } = useSiteContent();
  const { general } = content;
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.firstName || !formData.email || !formData.message) {
      setErrorMessage('Please fill in all required fields.');
      return;
    }

    setIsSubmitting(true);
    setErrorMessage('');

    try {
      // Try the site mailer first, then fall back to direct delivery to support@boomingfx.org
      let delivered = false;
      let serverError = '';
      try {
        const res = await fetch('/api/contact', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(formData)
        });
        const data = await res.json().catch(() => null);
        delivered = !!(res.ok && data?.success);
        serverError = data?.error || '';
      } catch {
        delivered = false;
      }

      if (!delivered) {
        const fullName = `${formData.firstName} ${formData.lastName}`.trim();
        const relayRes = await fetch('https://formsubmit.co/ajax/support@boomingfx.org', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: fullName,
            email: formData.email,
            message: formData.message,
            _subject: `New Inquiry from ${fullName} - BoomingFX`,
            _replyto: formData.email,
            _template: 'table',
            _captcha: 'false'
          })
        });
        const relayData = await relayRes.json().catch(() => null);
        delivered = !!(relayRes.ok && String(relayData?.success) === 'true');
      }

      if (delivered) {
        setIsSubmitted(true);
        setFormData({ firstName: '', lastName: '', email: '', message: '' });
      } else {
        setErrorMessage(serverError || 'Failed to send message. Please try again.');
      }
    } catch (err: any) {
      console.error('Submission error:', err);
      setErrorMessage('Network connection error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white">
      <PageHero eyebrow="Get In Touch" title="Contact Us" />

      <section className="py-16 md:py-24">
        <Container className="grid items-start gap-12 lg:grid-cols-2 lg:gap-20">
          <div>
            <h2 className="font-serif text-3xl font-bold leading-tight text-brand-deep md:text-4xl">Let&apos;s start a conversation.</h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              We&apos;d love to hear from you. Whether you have a question about our mentorship programs, need help with your trading strategy, or just want to connect, our team is ready to answer all your questions.
            </p>

            <ul className="mt-10 space-y-4">
              <li className="flex items-start gap-5 rounded-xl border border-brand-line bg-white p-5 shadow-sm">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-tint text-brand">
                  <Mail className="h-6 w-6" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-bold text-slate-900">Email Us</h3>
                  <a href={`mailto:${general.supportEmail || "support@boomingfx.org"}`} className="break-all font-semibold text-brand hover:underline">
                    {general.supportEmail || "support@boomingfx.org"}
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-5 rounded-xl border border-brand-line bg-white p-5 shadow-sm">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-tint text-brand">
                  <MapPin className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">Office Location</h3>
                  <p className="text-slate-600">{general.officeAddress || "10665 Jasper Ave, 14th floor, First Edmonton Place"}</p>
                </div>
              </li>
              <li className="flex items-start gap-5 rounded-xl border border-brand-line bg-white p-5 shadow-sm">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-brand-tint text-brand">
                  <Clock className="h-6 w-6" aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">Business Hours</h3>
                  <p className="text-slate-600">{general.businessHours || "8 AM to 8 PM (Mon to Fri)"}</p>
                </div>
              </li>
            </ul>

            <h3 className="mt-10 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Follow Us</h3>
            <div className="mt-4 flex gap-3">
              <a href={general.facebookUrl || "#"} target="_blank" rel="noopener noreferrer" aria-label="BoomingFX on Facebook" className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-line bg-white text-brand transition-all hover:border-brand hover:bg-brand hover:text-white">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" clipRule="evenodd" /></svg>
              </a>
              <a href={general.youtubeUrl || "#"} target="_blank" rel="noopener noreferrer" aria-label="BoomingFX on YouTube" className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-line bg-white text-brand transition-all hover:border-brand hover:bg-brand hover:text-white">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M21.582 6.186a2.686 2.686 0 00-1.884-1.884C17.973 3.84 12 3.84 12 3.84s-5.973 0-7.698.462a2.686 2.686 0 00-1.884 1.884C1.956 7.91 1.956 12 1.956 12s0 4.09.462 5.814a2.686 2.686 0 001.884 1.884c1.725.462 7.698.462 7.698.462s5.973 0 7.698-.462a2.686 2.686 0 001.884-1.884C22.044 16.09 22.044 12 22.044 12s0-4.09-.462-5.814zM9.91 15.55L15.025 12 9.91 8.45v7.1z" clipRule="evenodd" /></svg>
              </a>
              <a href={general.instagramUrl || "#"} target="_blank" rel="noopener noreferrer" aria-label="BoomingFX on Instagram" className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-line bg-white text-brand transition-all hover:border-brand hover:bg-brand hover:text-white">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.46 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.256 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-brand-line bg-white p-7 shadow-[0_24px_60px_-28px_rgba(0,42,92,0.4)] md:p-10">
            {isSubmitted ? (
              <div className="flex flex-col items-center space-y-5 py-10 text-center" role="status">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-brand-tint text-brand">
                  <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                </span>
                <h3 className="font-serif text-2xl font-bold text-brand-deep">Message Sent Successfully!</h3>
                <p className="max-w-md leading-relaxed text-slate-600">
                  Thank you for reaching out. Our support team at <span className="font-semibold text-brand">{general.supportEmail || "support@boomingfx.org"}</span> will get back to you as soon as possible.
                </p>
                <button
                  type="button"
                  onClick={() => setIsSubmitted(false)}
                  className="rounded-lg border border-brand/30 px-6 py-3 font-bold text-brand transition-colors hover:bg-brand-tint"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <h3 className="font-serif text-2xl font-bold text-brand-deep">Send us a message</h3>
                {errorMessage && (
                  <div className="flex items-center gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700" role="alert">
                    <AlertCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}
                <fieldset>
                  <legend className="mb-2 block text-sm font-bold text-slate-800">Name <span className="text-brand">*</span></legend>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First" autoComplete="given-name" aria-label="First name" className={inputClass} required />
                    <input type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last" autoComplete="family-name" aria-label="Last name" className={inputClass} />
                  </div>
                </fieldset>
                <div>
                  <label htmlFor="contact-email" className="mb-2 block text-sm font-bold text-slate-800">Email <span className="text-brand">*</span></label>
                  <input id="contact-email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="john@example.com" autoComplete="email" className={inputClass} required />
                </div>
                <div>
                  <label htmlFor="contact-message" className="mb-2 block text-sm font-bold text-slate-800">Comment or Message <span className="text-brand">*</span></label>
                  <textarea id="contact-message" rows={5} name="message" value={formData.message} onChange={handleChange} placeholder="How can we help you?" className={`${inputClass} resize-y`} required></textarea>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-brand px-8 py-4 text-base font-bold text-white shadow-sm transition-all hover:bg-brand-deep hover:shadow-md disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      Send Message
                      <ArrowRight className="h-5 w-5" aria-hidden="true" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </Container>
      </section>

      <CtaBand
        title="Ready to Join the Success Stories?"
        subtitle="Where transparency meets expertise. Get mentorship, signals, and community support to trade with confidence."
        buttonText="Enroll Now!"
        href="/packages"
      />
    </div>
  );
}
