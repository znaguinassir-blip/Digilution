import { Check, Copy, Mail, Send } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { TranslationDictionary } from '../i18n/types';

interface ContactSectionProps {
  t: TranslationDictionary;
  preselectedService: string;
}

interface FormState {
  name: string;
  company: string;
  email: string;
  service: string;
  message: string;
}

const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || 'contact.digilution@zohomail.com';
const FORMSPREE_ENDPOINT = import.meta.env.VITE_FORMSPREE_ENDPOINT || '';

export function ContactSection({ t, preselectedService }: ContactSectionProps) {
  const [formData, setFormData] = useState<FormState>({
    name: '',
    company: '',
    email: '',
    service: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
      setIsSubmitted(false);
    }
  }, [preselectedService]);

  const serviceOptions = [
    ...t.services.items.map((item) => item.inquiryValue),
    ...t.solutions.items.map((proj) => proj.name),
  ];

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!formData.name.trim()) {
      nextErrors.name = t.contact.form.errors.nameRequired;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = t.contact.form.errors.emailInvalid;
    }
    if (!formData.message.trim() || formData.message.trim().length < 8) {
      nextErrors.message = t.contact.form.errors.messageRequired;
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const subjectParts = ['Digilution Inquiry'];
    if (formData.service) subjectParts.push(formData.service);
    if (formData.company) subjectParts.push(formData.company);

    const bodyLines = [
      `Name: ${formData.name || '-'}`,
      `Company: ${formData.company || '-'}`,
      `Email: ${formData.email || '-'}`,
      `Area of Interest: ${formData.service || '-'}`,
      '',
      formData.message || '',
    ];

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
      subjectParts.join(' — ')
    )}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    try {
      if (FORMSPREE_ENDPOINT) {
        const response = await fetch(FORMSPREE_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(formData),
        });
        if (!response.ok) {
          throw new Error('Submission failed');
        }
      }
      setIsSubmitted(true);
    } catch {
      // Static-first fallback: confirm inquiry brief and provide immediate mailto dispatch
      setIsSubmitted(true);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setFormData({
      name: '',
      company: '',
      email: '',
      service: '',
      message: '',
    });
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <section id="contact" className="border-t border-neutral-200 bg-[#FAFAFA] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left column: Direct business inquiries */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-wide text-[#1D4ED8]">
              {t.contact.kicker}
            </p>
            <h2 className="headline-balance mt-3 font-display text-3xl font-bold leading-tight tracking-tight text-[#0A0B0E] md:text-4xl">
              {t.contact.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              {t.contact.subtitle}
            </p>

            <div className="mt-10 rounded-lg border border-neutral-200 bg-white p-6">
              <p className="text-xs font-medium tracking-wide text-neutral-500">
                {t.contact.directLabel}
              </p>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  dir="ltr"
                  className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#0A0B0E] transition-colors hover:text-[#1D4ED8] break-all sm:text-base"
                >
                  <Mail className="h-4 w-4 shrink-0 text-[#1D4ED8]" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-md border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-50 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1D4ED8]" aria-hidden="true" />
                      <span>{t.contact.copiedEmail}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{t.contact.copyEmail}</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-5 space-y-2 border-t border-neutral-200 pt-4 text-xs leading-relaxed text-neutral-600">
                <p>{t.contact.responseNote}</p>
                <p>{t.contact.languagesNote}</p>
              </div>
            </div>
          </div>

          {/* Right column: Validated minimalist inquiry form */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-neutral-200 bg-white p-7 md:p-9">
              {isSubmitted ? (
                <div className="space-y-6 py-4">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-blue-50 text-[#1D4ED8]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#0A0B0E]">
                      {t.contact.form.successTitle}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-neutral-600">
                      {t.contact.form.successBody}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-neutral-200 pt-6">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 rounded-md bg-[#1D4ED8] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1E40AF]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>{t.contact.form.openMailClient}</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-md border border-neutral-300 px-4 py-2.5 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-50 cursor-pointer"
                    >
                      {t.contact.form.sendAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-neutral-700"
                      >
                        {t.contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder={t.contact.form.namePlaceholder}
                        className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0A0B0E] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 ${
                          errors.name
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-neutral-300 focus:border-[#1D4ED8]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-red-600" role="alert">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-xs font-medium text-neutral-700"
                      >
                        {t.contact.form.companyLabel}
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={formData.company}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, company: e.target.value }))
                        }
                        placeholder={t.contact.form.companyPlaceholder}
                        className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#0A0B0E] placeholder:text-neutral-400 focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-neutral-700"
                      >
                        {t.contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        dir="ltr"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder={t.contact.form.emailPlaceholder}
                        className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0A0B0E] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 ${
                          errors.email
                            ? 'border-red-500 focus:border-red-500'
                            : 'border-neutral-300 focus:border-[#1D4ED8]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-600" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-service"
                        className="block text-xs font-medium text-neutral-700"
                      >
                        {t.contact.form.serviceLabel}
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, service: e.target.value }))
                        }
                        className="mt-1.5 w-full rounded-md border border-neutral-300 bg-white px-3.5 py-2.5 text-sm text-[#0A0B0E] focus:border-[#1D4ED8] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20"
                      >
                        <option value="">{t.contact.form.servicePlaceholder}</option>
                        {serviceOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-neutral-700"
                    >
                      {t.contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={formData.message}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, message: e.target.value }));
                        if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                      }}
                      placeholder={t.contact.form.messagePlaceholder}
                      className={`mt-1.5 w-full rounded-md border bg-white px-3.5 py-2.5 text-sm text-[#0A0B0E] placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-[#1D4ED8]/20 ${
                        errors.message
                          ? 'border-red-500 focus:border-red-500'
                          : 'border-neutral-300 focus:border-[#1D4ED8]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600" role="alert">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center gap-2 rounded-md bg-[#0A0B0E] px-6 py-3 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>
                        {isSubmitting
                          ? t.contact.form.submittingLabel
                          : t.contact.form.submitLabel}
                      </span>
                    </button>

                    <a
                      href={buildMailtoHref()}
                      className="text-xs font-medium text-neutral-600 underline-offset-4 hover:text-[#1D4ED8] hover:underline"
                    >
                      {t.contact.form.emailClientLabel}
                    </a>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
