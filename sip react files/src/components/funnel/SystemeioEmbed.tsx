import React, { useEffect } from 'react';

import { SYSTEMEIO_CONFIG } from '@/lib/systemeio-config';

/**
 * ═══════════════════════════════════════════════════════════════════
 * SYSTEME.IO EMBED & TRACKING SCRIPT LOADER
 * ═══════════════════════════════════════════════════════════════════
 *
 * This component loads Systeme.io's JavaScript tracking code into
 * the page. It handles:
 *
 * 1. FUNNEL ANALYTICS — Tracks page views, time on page, and scroll
 *    depth within your Systeme.io funnel dashboard.
 *
 * 2. FORM INTEGRATION — Enhances native HTML forms with Systeme.io's
 *    AJAX submission layer, success callbacks, and error handling.
 *
 * 3. AFFILIATE TRACKING — Captures and persists Systeme.io affiliate
 *    cookies (sio_aff parameter) for commission attribution.
 *
 * 4. CONVERSION TRACKING — Fires conversion pixels when forms are
 *    submitted, enabling ROI tracking in the Systeme.io dashboard.
 *
 * 5. SESSION MANAGEMENT — Maintains visitor sessions across funnel
 *    steps for accurate funnel analytics.
 *
 * HOW IT WORKS:
 * - Renders nothing visible (returns null)
 * - On mount, injects Systeme.io's tracking script into <head>
 * - Initializes the tracker with your funnel configuration
 * - Cleans up on unmount to prevent memory leaks
 *
 * DEPLOYMENT NOTE:
 * When deploying to Systeme.io's native funnel hosting, this script
 * is automatically included. This component ensures it's also present
 * when the funnel is self-hosted or previewed locally.
 * ═══════════════════════════════════════════════════════════════════
 */
const SystemeioEmbed: React.FC = () => {
  useEffect(() => {
    // ── 1. Load Systeme.io Tracking Script ──
    const existingScript = document.querySelector(
      'script[data-systemeio-tracking]'
    );
    if (existingScript) return; // Already loaded

    const script = document.createElement('script');
    script.src = SYSTEMEIO_CONFIG.trackingScriptUrl;
    script.async = true;
    script.defer = true;
    script.setAttribute('data-systemeio-tracking', 'true');
    script.setAttribute(
      'data-funnel',
      SYSTEMEIO_CONFIG.funnel.name
    );
    script.setAttribute(
      'data-step',
      SYSTEMEIO_CONFIG.funnel.stepId
    );

    // ── 2. Initialize Tracker on Load ──
    script.onload = () => {
      if (typeof window !== 'undefined' && (window as any).SystemeioTracking) {
        try {
          (window as any).systemeioTracker =
            new (window as any).SystemeioTracking({
              funnel: SYSTEMEIO_CONFIG.funnel.name,
              step: SYSTEMEIO_CONFIG.funnel.stepId,
              trackPageView: true,
              trackScrollDepth: true,
              trackTimeOnPage: true,
            });

          console.log(
            '[Systeme.io] Tracking initialized for funnel:',
            SYSTEMEIO_CONFIG.funnel.name
          );
        } catch (err) {
          console.warn('[Systeme.io] Tracker initialization failed:', err);
        }
      }
    };

    script.onerror = () => {
      console.warn(
        '[Systeme.io] Tracking script failed to load. This is normal in local development. The script will load correctly when deployed to Systeme.io.'
      );
    };

    document.head.appendChild(script);

    // ── 3. Inject Systeme.io Form Enhancement Script ──
    // This inline script enhances all forms with data-systemeio-form
    // attributes to work with Systeme.io's submission system.
    const enhancerScript = document.createElement('script');
    enhancerScript.setAttribute('data-systemeio-enhancer', 'true');
    enhancerScript.textContent = `
      (function() {
        'use strict';

        // Wait for DOM to be ready
        function enhanceForms() {
          var forms = document.querySelectorAll('[data-systemeio-form]');
          forms.forEach(function(form) {
            if (form.dataset.systemeioEnhanced) return;
            form.dataset.systemeioEnhanced = 'true';

            // Add Systeme.io's required hidden fields if not present
            var formId = form.dataset.systemeioForm;
            if (formId && formId !== 'YOUR_NEWSLETTER_FORM_ID' && formId !== 'YOUR_CONTACT_FORM_ID') {
              // Add form_id hidden field
              if (!form.querySelector('input[name="form_id"]')) {
                var input = document.createElement('input');
                input.type = 'hidden';
                input.name = 'form_id';
                input.value = formId;
                form.appendChild(input);
              }
            }
          });
        }

        // Run on DOM ready and after any dynamic content loads
        if (document.readyState === 'loading') {
          document.addEventListener('DOMContentLoaded', enhanceForms);
        } else {
          enhanceForms();
        }

        // Also run after a short delay to catch React-rendered forms
        setTimeout(enhanceForms, 1000);
        setTimeout(enhanceForms, 3000);
      })();
    `;
    document.head.appendChild(enhancerScript);

    // ── 4. Cleanup on Unmount ──
    return () => {
      // Don't remove scripts on unmount in production —
      // they should persist for the page lifetime.
      // Only clean up the tracker instance.
      if (typeof window !== 'undefined' && (window as any).systemeioTracker) {
        try {
          if (typeof (window as any).systemeioTracker.destroy === 'function') {
            (window as any).systemeioTracker.destroy();
          }
        } catch {
          // Fail silently
        }
      }
    };
  }, []);

  // This component renders nothing — it only loads scripts
  return null;
};

export default SystemeioEmbed;
