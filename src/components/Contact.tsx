import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { FaXTwitter } from 'react-icons/fa6';
import { PERSONAL_INFO } from '../data';
import Reveal from './Reveal';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleInputChange = (key: keyof typeof formData, value: string) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');
    setErrorMessage('');

    try {
      // Delivered via Brevo through the /api/send-message serverless
      // function, so the Brevo API key never reaches the browser.
      const response = await fetch('/api/send-message', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          subject: formData.subject || `New Portfolio Message from ${formData.name}`,
          message: formData.message,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (response.ok && data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        throw new Error(data.error || 'Delivery service unavailable');
      }
    } catch (error) {
      console.error('Contact submit error:', error);
      setStatus('error');
      setErrorMessage(`Could not deliver automatically. You can email me directly at ${PERSONAL_INFO.email}.`);
    }
  };

  const inputClasses =
    'w-full bg-transparent border-0 border-b border-cream/35 focus:border-cream focus:outline-none rounded-none px-0 py-3 text-base text-cream placeholder:text-cream/45 transition-colors';
  const labelClasses = 'eyebrow block text-cream/70 mb-1';

  return (
    <section
      id="contact"
      data-dark-section
      className="on-dark relative overflow-hidden text-cream"
      style={{
        background:
          'linear-gradient(180deg, #0f3d3e 0%, #082a2b 55%, #051e1f 100%)',
      }}
    >
      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-10 lg:px-16 pt-20 sm:pt-28 pb-16 sm:pb-20">
        <Reveal>
          <p className="eyebrow text-cream/65">Get in touch</p>
          <h2 className="mt-5 font-display font-light leading-[1.02] text-[clamp(2.8rem,8vw,6.5rem)]">
            Let's work <em className="italic">together.</em>
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-20">
          {/* Direct info */}
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-[0.98rem] leading-relaxed text-cream/85">
              Have a project in mind, want to discuss an open role, or just want to say hi? Feel free to reach out via email or send a message using the form.
            </p>

            <div className="mt-10 border-t border-cream/20">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="group flex items-center gap-4 border-b border-cream/20 py-5"
              >
                <Mail size={19} className="shrink-0 text-cream/80" aria-hidden="true" />
                <span>
                  <span className="eyebrow block text-cream/60">Direct email</span>
                  <span className="mt-1 block font-display text-xl sm:text-2xl group-hover:italic break-all">
                    {PERSONAL_INFO.email}
                  </span>
                </span>
              </a>
              <div className="border-b border-cream/20 py-5">
                <p className="eyebrow text-cream/60">Location</p>
                <p className="mt-1 font-display text-xl sm:text-2xl">{PERSONAL_INFO.location}</p>
              </div>
            </div>

            <div className="mt-9">
              <p className="eyebrow text-cream/60">Connect on social</p>
              <div className="mt-4 flex items-center gap-6 text-cream/85">
                <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="hover:text-cream transition-colors">
                  <Github size={20} />
                </a>
                <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="hover:text-cream transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href={PERSONAL_INFO.twitter} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="hover:text-cream transition-colors">
                  <FaXTwitter size={19} />
                </a>
              </div>
            </div>
          </Reveal>

          {/* Form — same fields, states and Brevo delivery as before */}
          <Reveal className="lg:col-span-7" delay={120}>
            <h3 className="font-display font-normal text-3xl">Send a message</h3>
            <p className="mt-2 text-sm text-cream/75">
              Fill out the form below to deliver a message straight to my inbox.
            </p>

            <form onSubmit={handleFormSubmit} className="mt-9 space-y-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <label htmlFor="contact-name" className={labelClasses}>
                    Your name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={(e) => handleInputChange('name', e.target.value)}
                    placeholder="e.g. John Doe"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className={labelClasses}>
                    Your email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="john@example.com"
                    className={inputClasses}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className={labelClasses}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => handleInputChange('subject', e.target.value)}
                  placeholder="Project inquiry / Opportunity"
                  className={inputClasses}
                />
              </div>

              <div>
                <label htmlFor="contact-message" className={labelClasses}>
                  Message <span aria-hidden="true">*</span>
                </label>
                <textarea
                  id="contact-message"
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => handleInputChange('message', e.target.value)}
                  placeholder="Tell me about your project, timeline, or idea..."
                  className={`${inputClasses} resize-none`}
                />
              </div>

              <div aria-live="polite">
                {status === 'success' && (
                  <div className="flex items-center gap-3 border border-emerald-300/50 bg-emerald-300/10 px-4 py-3.5 text-sm text-emerald-100 rounded-lg">
                    <CheckCircle2 size={17} className="shrink-0" aria-hidden="true" />
                    <span>Thank you! Your message has been sent successfully. I will get back to you soon.</span>
                  </div>
                )}

                {status === 'error' && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-rose-300/50 bg-rose-300/10 px-4 py-3.5 text-sm text-rose-100 rounded-lg">
                    <div className="flex items-center gap-3">
                      <AlertCircle size={17} className="shrink-0" aria-hidden="true" />
                      <span>{errorMessage}</span>
                    </div>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}?subject=${encodeURIComponent(formData.subject || 'Portfolio Contact')}&body=${encodeURIComponent(`From: ${formData.name} (${formData.email})\n\n${formData.message}`)}`}
                      className="shrink-0 font-semibold underline underline-offset-4 hover:text-white"
                    >
                      Send via Email App &rarr;
                    </a>
                  </div>
                )}
              </div>

              <button type="submit" disabled={status === 'sending'} className="btn btn-cream w-full sm:w-auto">
                <Send size={15} aria-hidden="true" />
                <span className="btn-label">{status === 'sending' ? 'Sending message...' : 'Send message'}</span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
