import React, { useState, useRef } from 'react';
import { SYSTEMEIO_CONFIG, getFormActionUrl } from '@/lib/systemeio-config';
import { useUtmParams } from '@/hooks/useUtmParams';

const LeadCaptureSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const formRef = useRef<HTMLFormElement>(null);
  const { utmParams, getHiddenFields } = useUtmParams();

  const formActionUrl = getFormActionUrl('newsletter');
  const hiddenFields = getHiddenFields({
    funnel_name: SYSTEMEIO_CONFIG.funnel.name,
    funnel_step: SYSTEMEIO_CONFIG.funnel.stepId,
  });

  /**
   * Attempts AJAX submission to Systeme.io first.
   * If AJAX fails (CORS, network, etc.), falls back to native form POST.
   */
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // ── Client-side validation ──
    if (!email.trim()) {
      setError('Please enter your email address.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setSubmitting(true);

    try {
      // ── Build FormData matching Systeme.io field names ──
      const formData = new FormData();
      formData.append('email', email.trim());
      if (firstName.trim()) {
        formData.append('first_name', firstName.trim());
      }

      // Append Systeme.io tags
      formData.append('tag', SYSTEMEIO_CONFIG.tags.newsletterSubscriber);
      formData.append('tag', SYSTEMEIO_CONFIG.tags.emailSeriesSignup);
      formData.append('tag', SYSTEMEIO_CONFIG.tags.funnelSource);

      // Append UTM + tracking hidden fields
      Object.entries(hiddenFields).forEach(([key, value]) => {
        formData.append(key, value);
      });

      // ── AJAX POST to Systeme.io ──
      const response = await fetch(formActionUrl, {
        method: 'POST',
        body: formData,
        mode: 'no-cors', // Systeme.io may not return CORS headers
      });

      // mode: 'no-cors' always returns opaque response (status 0),
      // so we treat any non-error as success
      setSubmitted(true);

      // Fire Systeme.io tracking event if their script is loaded
      if (typeof window !== 'undefined' && (window as any).systemeioTracker) {
        (window as any).systemeioTracker.trackConversion('email_series_optin', {
          email: email.trim(),
          tags: [
            SYSTEMEIO_CONFIG.tags.newsletterSubscriber,
            SYSTEMEIO_CONFIG.tags.emailSeriesSignup,
          ],
        });
      }
    } catch (fetchError) {
      // ── Fallback: native HTML form submission ──
      console.warn(
        'AJAX submission failed, falling back to native form POST:',
        fetchError
      );

      if (formRef.current) {
        formRef.current.submit();
        return; // Page will navigate to Systeme.io redirect
      }

      setError(
        'Something went wrong. Please try again or refresh the page.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="newsletter"
      className="py-20 sm:py-28 bg-gradient-to-br from-[#1a1510] via-[#2a2318] to-[#1a1510] relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C8A951] to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#C8A951] to-transparent" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C8A951]/5 rounded-full blur-[100px]" />

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        {/* Icon */}
        <div className="w-16 h-16 mx-auto mb-6 rounded-2xl bg-[#C8A951]/15 border border-[#C8A951]/30 flex items-center justify-center">
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#C8A951"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
          </svg>
        </div>

        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
          26 Week Email Series for the
          <span className="text-[#C8A951]"> Discipleship Journey</span>
        </h2>

        <p className="text-white/60 text-lg mb-3 max-w-xl mx-auto leading-relaxed">
          Sign up and receive a powerful 26-week email series that walks you
          step-by-step through the discipleship journey. One email per week,
          rooted in Scripture, designed to transform how you make disciples.
        </p>

        <p className="text-white/40 text-sm mb-8">
          Join fellow believers committed to making disciples. Unsubscribe
          anytime.
        </p>

        {submitted ? (
          <div className="bg-[#C8A951]/10 border border-[#C8A951]/30 rounded-2xl p-8 max-w-md mx-auto">
            <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#C8A951]/20 flex items-center justify-center">
              <svg
                width="28"
                height="28"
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
            <h3 className="font-serif text-2xl font-bold text-white mb-2">
              You're Signed Up!
            </h3>
            <p className="text-white/60">
              Check your inbox for your first email in the 26-week discipleship
              series. Your journey starts now.
            </p>
          </div>
        ) : (
          /**
           * ═══════════════════════════════════════════════════════
           * SYSTEME.IO NATIVE FORM
           * ═══════════════════════════════════════════════════════
           * action  → Systeme.io embedded form endpoint
           * method  → POST (standard form submission as fallback)
           * The AJAX handler in handleSubmit intercepts first;
           * if it fails, the form falls back to native POST.
           */
          <form
            ref={formRef}
            action={formActionUrl}
            method="POST"
            onSubmit={handleSubmit}
            className="max-w-md mx-auto"
            data-systemeio-form={SYSTEMEIO_CONFIG.forms.newsletter.formId}
          >
            {/* ── Visible Fields ── */}
            <div className="space-y-3 mb-4">
              <input
                type="text"
                name="first_name"
                placeholder="First Name (optional)"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                className="w-full px-5 py-3.5 rounded-xl bg-white/10 border border-white/15 text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#C8A951]/50 focus:border-[#C8A951]/50 transition-all"
                autoComplete="given-name"
              />
              <input
                type="email"
                name="email"
                placeholder="Your email address *"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                required
                className={`w-full px-5 py-3.5 rounded-xl bg-white/10 border text-white placeholder-white/40 focus:outline-none focus:ring-2 focus:ring-[#C8A951]/50 focus:border-[#C8A951]/50 transition-all ${
                  error ? 'border-red-400/60' : 'border-white/15'
                }`}
                autoComplete="email"
              />
            </div>

            {/* ── Hidden Fields: Systeme.io Tags ── */}
            <input
              type="hidden"
              name="tag"
              value={SYSTEMEIO_CONFIG.tags.newsletterSubscriber}
            />
            <input
              type="hidden"
              name="tag"
              value={SYSTEMEIO_CONFIG.tags.emailSeriesSignup}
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
              value={utmParams.utm_source || SYSTEMEIO_CONFIG.funnel.defaultUtmSource}
            />
            <input
              type="hidden"
              name="utm_medium"
              value={utmParams.utm_medium || SYSTEMEIO_CONFIG.funnel.defaultUtmMedium}
            />
            <input
              type="hidden"
              name="utm_campaign"
              value={utmParams.utm_campaign || SYSTEMEIO_CONFIG.funnel.defaultUtmCampaign}
            />
            {utmParams.utm_term && (
              <input type="hidden" name="utm_term" value={utmParams.utm_term} />
            )}
            {utmParams.utm_content && (
              <input type="hidden" name="utm_content" value={utmParams.utm_content} />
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
              value={SYSTEMEIO_CONFIG.funnel.stepId}
            />

            {/* ── Hidden Fields: Ad Platform Click IDs ── */}
            {utmParams.fbclid && (
              <input type="hidden" name="fbclid" value={utmParams.fbclid} />
            )}
            {utmParams.gclid && (
              <input type="hidden" name="gclid" value={utmParams.gclid} />
            )}
            {utmParams.sio_aff && (
              <input type="hidden" name="sio_aff" value={utmParams.sio_aff} />
            )}

            {/* ── Hidden Field: Redirect URL after submission ── */}
            <input
              type="hidden"
              name="redirect_url"
              value={SYSTEMEIO_CONFIG.forms.newsletter.redirectUrl}
            />

            {/* ── Error Display ── */}
            {error && (
              <p className="text-red-400 text-sm mb-3 flex items-center justify-center gap-1">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="12" r="10" />
                  <line x1="15" y1="9" x2="9" y2="15" />
                  <line x1="9" y1="9" x2="15" y2="15" />
                </svg>
                {error}
              </p>
            )}

            {/* ── Submit Button ── */}
            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#C8A951] hover:bg-[#D4B85E] text-[#1a1510] font-bold text-lg px-6 py-4 rounded-xl transition-all duration-300 shadow-[0_0_30px_rgba(200,169,81,0.3)] hover:shadow-[0_0_50px_rgba(200,169,81,0.5)] hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed disabled:hover:translate-y-0 disabled:hover:shadow-[0_0_30px_rgba(200,169,81,0.3)]"
            >
              {submitting ? (
                <>
                  <svg
                    className="animate-spin h-5 w-5"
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
                  Signing Up...
                </>
              ) : (
                <>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  Sign Up for Email Series
                </>
              )}
            </button>

            <p className="text-white/30 text-xs mt-3">
              We respect your privacy. No spam, ever.
            </p>
          </form>
        )}

        {/* Trust elements */}
        <div className="flex flex-wrap items-center justify-center gap-6 mt-12">
          {[
            {
              icon: (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C8A951"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
              ),
              label: 'Secure & Private',
            },
            {
              icon: (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C8A951"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                </svg>
              ),
              label: '26 Weeks of Content',
            },
            {
              icon: (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#C8A951"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
              ),
              label: 'Unsubscribe Anytime',
            },
          ].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-2 text-white/40 text-sm"
            >
              {item.icon}
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default LeadCaptureSection;
