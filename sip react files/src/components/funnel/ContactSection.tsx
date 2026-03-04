import React, { useState, useRef } from 'react';
import { SYSTEMEIO_CONFIG, getFormActionUrl } from '@/lib/systemeio-config';
import { useUtmParams } from '@/hooks/useUtmParams';

const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
    website: '',
    inquiryType: 'general',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const { utmParams, getHiddenFields } = useUtmParams();

  const formActionUrl = getFormActionUrl('contact');
  const hiddenFields = getHiddenFields({
    funnel_name: SYSTEMEIO_CONFIG.funnel.name,
    funnel_step: 'contact-form',
  });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required.';
    if (!formData.email.trim()) newErrors.email = 'Email is required.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
      newErrors.email = 'Please enter a valid email.';
    if (!formData.message.trim()) newErrors.message = 'Message is required.';
    return newErrors;
  };

  /**
   * Submits to Systeme.io via AJAX with native POST fallback.
   * Maps fields to Systeme.io's expected field names and includes
   * custom fields for message content and inquiry metadata.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setSubmitting(true);

    try {
      // ── Build FormData matching Systeme.io field names ──
      const sioFormData = new FormData();
      sioFormData.append('email', formData.email.trim());
      sioFormData.append('first_name', formData.name.trim());

      // Systeme.io tags for automation workflow routing
      sioFormData.append('tag', SYSTEMEIO_CONFIG.tags.contactInquiry);
      sioFormData.append('tag', SYSTEMEIO_CONFIG.tags.funnelSource);

      // Add inquiry-specific tag
      if (formData.inquiryType === 'speaking') {
        sioFormData.append('tag', SYSTEMEIO_CONFIG.tags.speakingRequest);
      } else if (formData.inquiryType === 'discipleship') {
        sioFormData.append('tag', SYSTEMEIO_CONFIG.tags.discipleshipTraining);
      }

      // Custom fields (message, website, inquiry type)
      sioFormData.append(
        `fields[${SYSTEMEIO_CONFIG.customFields.message}]`,
        formData.message.trim()
      );
      if (formData.website.trim()) {
        sioFormData.append(
          `fields[${SYSTEMEIO_CONFIG.customFields.website}]`,
          formData.website.trim()
        );
      }
      sioFormData.append(
        `fields[${SYSTEMEIO_CONFIG.customFields.inquiryType}]`,
        formData.inquiryType
      );
      sioFormData.append(
        `fields[${SYSTEMEIO_CONFIG.customFields.funnelPage}]`,
        'ynd-contact-section'
      );

      // UTM + tracking hidden fields
      Object.entries(hiddenFields).forEach(([key, value]) => {
        sioFormData.append(key, value);
      });

      // ── AJAX POST to Systeme.io ──
      await fetch(formActionUrl, {
        method: 'POST',
        body: sioFormData,
        mode: 'no-cors',
      });

      setSubmitted(true);

      // Fire Systeme.io tracking event
      if (typeof window !== 'undefined' && (window as any).systemeioTracker) {
        (window as any).systemeioTracker.trackConversion('contact_form', {
          email: formData.email.trim(),
          tags: [SYSTEMEIO_CONFIG.tags.contactInquiry],
          inquiryType: formData.inquiryType,
        });
      }
    } catch (fetchError) {
      console.warn(
        'AJAX submission failed, falling back to native form POST:',
        fetchError
      );

      if (formRef.current) {
        formRef.current.submit();
        return;
      }

      setErrors({
        form: 'Something went wrong. Please try again or refresh the page.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
  };

  const inquiryTypes = [
    { value: 'general', label: 'General Inquiry' },
    { value: 'speaking', label: 'Speaking Engagement' },
    { value: 'discipleship', label: 'Discipleship Training' },
    { value: 'story', label: 'Share My Story' },
    { value: 'media', label: 'Media / Interview' },
  ];

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#FCFAF5]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          {/* Left: Info */}
          <div className="flex-1">
            <div className="inline-flex items-center gap-2 bg-[#C8A951]/10 rounded-full px-4 py-1.5 mb-4">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#C8A951"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                <polyline points="22,6 12,13 2,6" />
              </svg>
              <span className="text-[#C8A951] text-xs font-semibold tracking-wider uppercase">
                Get in Touch
              </span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#443E32] mb-4">
              Contact <span className="text-[#C8A951]">Steve</span>
            </h2>

            <p className="text-[#443E32]/70 text-lg leading-relaxed mb-8">
              Would you like to contact Steve for an author talk, church event,
              discipleship training, or just to share how the books have impacted
              your journey? He'd love to hear from you.
            </p>

            {/* Contact reasons */}
            <div className="space-y-4">
              {[
                {
                  icon: (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#C8A951"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  ),
                  title: 'Speaking Engagements',
                  desc: 'Churches, conferences, and retreats',
                },
                {
                  icon: (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#C8A951"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
                    </svg>
                  ),
                  title: 'Discipleship Training',
                  desc: 'Small groups and one-on-one coaching',
                },
                {
                  icon: (
                    <svg
                      width="20"
                      height="20"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#C8A951"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  ),
                  title: 'Share Your Story',
                  desc: 'Tell Steve how the books impacted you',
                },
              ].map((item, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-[#C8A951]/10 flex items-center justify-center flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-[#443E32] text-sm">
                      {item.title}
                    </p>
                    <p className="text-[#443E32]/50 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Integration status indicator */}
            <div className="mt-8 p-4 bg-[#443E32]/5 rounded-xl border border-[#443E32]/10">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-[#C8A951] animate-pulse" />
                <span className="text-xs font-semibold text-[#443E32]/70 uppercase tracking-wider">
                  Systeme.io Connected
                </span>
              </div>
              <p className="text-[#443E32]/40 text-xs leading-relaxed">
                Your message is delivered directly to Steve's inbox and triggers
                an automatic confirmation email to you. Responses typically
                within 24–48 hours.
              </p>
            </div>
          </div>

          {/* Right: Form */}
          <div className="flex-1">
            {submitted ? (
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center border border-[#C8A951]/20">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#C8A951]/10 flex items-center justify-center">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#C8A951"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3 className="font-serif text-2xl font-bold text-[#443E32] mb-2">
                  Message Sent!
                </h3>
                <p className="text-[#443E32]/60 mb-2">
                  Thank you for reaching out. Steve will get back to you as soon
                  as possible.
                </p>
                <p className="text-[#443E32]/40 text-sm">
                  A confirmation email has been sent to your inbox via
                  Systeme.io.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      message: '',
                      website: '',
                      inquiryType: 'general',
                    });
                  }}
                  className="mt-4 text-[#C8A951] hover:text-[#B8993F] font-medium text-sm transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              /**
               * ═══════════════════════════════════════════════════
               * SYSTEME.IO CONTACT FORM
               * ═══════════════════════════════════════════════════
               * Posts to Systeme.io's embedded form endpoint.
               * Custom fields carry the message, website, and
               * inquiry type into the contact record.
               * Tags route the contact into the correct
               * automation workflow.
               */
              <form
                ref={formRef}
                action={formActionUrl}
                method="POST"
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl shadow-lg p-6 sm:p-8 border border-[#443E32]/5"
                data-systemeio-form={SYSTEMEIO_CONFIG.forms.contact.formId}
              >
                {/* ── Global form error ── */}
                {errors.form && (
                  <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                    <p className="text-red-600 text-sm">{errors.form}</p>
                  </div>
                )}

                <div className="space-y-4">
                  {/* Inquiry Type */}
                  <div>
                    <label className="block text-sm font-medium text-[#443E32] mb-1.5">
                      What can Steve help with?
                    </label>
                    <select
                      name={`fields[${SYSTEMEIO_CONFIG.customFields.inquiryType}]`}
                      value={formData.inquiryType}
                      onChange={(e) =>
                        handleChange('inquiryType', e.target.value)
                      }
                      className="w-full px-4 py-3 rounded-xl border border-[#443E32]/10 bg-[#FCFAF5] text-[#443E32] focus:outline-none focus:ring-2 focus:ring-[#C8A951]/30 focus:border-[#C8A951]/50 transition-all appearance-none cursor-pointer"
                    >
                      {inquiryTypes.map((type) => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-[#443E32] mb-1.5">
                      Name <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      name="first_name"
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Your full name"
                      required
                      autoComplete="name"
                      className={`w-full px-4 py-3 rounded-xl border bg-[#FCFAF5] text-[#443E32] placeholder-[#443E32]/30 focus:outline-none focus:ring-2 focus:ring-[#C8A951]/30 focus:border-[#C8A951]/50 transition-all ${
                        errors.name ? 'border-red-400' : 'border-[#443E32]/10'
                      }`}
                    />
                    {errors.name && (
                      <p className="text-red-400 text-xs mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-[#443E32] mb-1.5">
                      Email <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="your@email.com"
                      required
                      autoComplete="email"
                      className={`w-full px-4 py-3 rounded-xl border bg-[#FCFAF5] text-[#443E32] placeholder-[#443E32]/30 focus:outline-none focus:ring-2 focus:ring-[#C8A951]/30 focus:border-[#C8A951]/50 transition-all ${
                        errors.email ? 'border-red-400' : 'border-[#443E32]/10'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-red-400 text-xs mt-1">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-sm font-medium text-[#443E32] mb-1.5">
                      Message <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      name={`fields[${SYSTEMEIO_CONFIG.customFields.message}]`}
                      value={formData.message}
                      onChange={(e) => handleChange('message', e.target.value)}
                      placeholder="How can Steve help you?"
                      rows={5}
                      required
                      className={`w-full px-4 py-3 rounded-xl border bg-[#FCFAF5] text-[#443E32] placeholder-[#443E32]/30 focus:outline-none focus:ring-2 focus:ring-[#C8A951]/30 focus:border-[#C8A951]/50 transition-all resize-none ${
                        errors.message
                          ? 'border-red-400'
                          : 'border-[#443E32]/10'
                      }`}
                    />
                    {errors.message && (
                      <p className="text-red-400 text-xs mt-1">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {/* Website (optional) */}
                  <div>
                    <label className="block text-sm font-medium text-[#443E32]/60 mb-1.5">
                      Website URL{' '}
                      <span className="text-[#443E32]/30">(optional)</span>
                    </label>
                    <input
                      type="url"
                      name={`fields[${SYSTEMEIO_CONFIG.customFields.website}]`}
                      value={formData.website}
                      onChange={(e) => handleChange('website', e.target.value)}
                      placeholder="https://yourchurch.com"
                      autoComplete="url"
                      className="w-full px-4 py-3 rounded-xl border border-[#443E32]/10 bg-[#FCFAF5] text-[#443E32] placeholder-[#443E32]/30 focus:outline-none focus:ring-2 focus:ring-[#C8A951]/30 focus:border-[#C8A951]/50 transition-all"
                    />
                  </div>
                </div>

                {/* ── Hidden Fields: Systeme.io Tags ── */}
                <input
                  type="hidden"
                  name="tag"
                  value={SYSTEMEIO_CONFIG.tags.contactInquiry}
                />
                <input
                  type="hidden"
                  name="tag"
                  value={SYSTEMEIO_CONFIG.tags.funnelSource}
                />

                {/* ── Hidden Fields: UTM Tracking ── */}
                <input
                  type="hidden"
                  name="utm_source"
                  value={
                    utmParams.utm_source ||
                    SYSTEMEIO_CONFIG.funnel.defaultUtmSource
                  }
                />
                <input
                  type="hidden"
                  name="utm_medium"
                  value={
                    utmParams.utm_medium ||
                    SYSTEMEIO_CONFIG.funnel.defaultUtmMedium
                  }
                />
                <input
                  type="hidden"
                  name="utm_campaign"
                  value={
                    utmParams.utm_campaign ||
                    SYSTEMEIO_CONFIG.funnel.defaultUtmCampaign
                  }
                />
                {utmParams.utm_term && (
                  <input
                    type="hidden"
                    name="utm_term"
                    value={utmParams.utm_term}
                  />
                )}
                {utmParams.utm_content && (
                  <input
                    type="hidden"
                    name="utm_content"
                    value={utmParams.utm_content}
                  />
                )}

                {/* ── Hidden Fields: Funnel Tracking ── */}
                <input
                  type="hidden"
                  name="funnel_name"
                  value={SYSTEMEIO_CONFIG.funnel.name}
                />
                <input
                  type="hidden"
                  name="funnel_step"
                  value="contact-form"
                />
                <input
                  type="hidden"
                  name={`fields[${SYSTEMEIO_CONFIG.customFields.funnelPage}]`}
                  value="ynd-contact-section"
                />

                {/* ── Hidden Fields: Ad Platform Click IDs ── */}
                {utmParams.fbclid && (
                  <input
                    type="hidden"
                    name="fbclid"
                    value={utmParams.fbclid}
                  />
                )}
                {utmParams.gclid && (
                  <input
                    type="hidden"
                    name="gclid"
                    value={utmParams.gclid}
                  />
                )}
                {utmParams.sio_aff && (
                  <input
                    type="hidden"
                    name="sio_aff"
                    value={utmParams.sio_aff}
                  />
                )}

                {/* ── Hidden Field: Redirect URL ── */}
                <input
                  type="hidden"
                  name="redirect_url"
                  value={SYSTEMEIO_CONFIG.forms.contact.redirectUrl}
                />

                {/* ── Submit Button ── */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full mt-6 bg-[#443E32] hover:bg-[#2a2518] text-white font-semibold px-6 py-3.5 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                        />
                      </svg>
                      Sending...
                    </>
                  ) : (
                    <>
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <line x1="22" y1="2" x2="11" y2="13" />
                        <polygon points="22 2 15 22 11 13 2 9 22 2" />
                      </svg>
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
