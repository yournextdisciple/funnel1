/**
 * ═══════════════════════════════════════════════════════════════════
 * SYSTEME.IO CONFIGURATION — Your Next Disciple Funnel
 * ═══════════════════════════════════════════════════════════════════
 *
 * HOW TO SET UP:
 *
 * 1. Log into your Systeme.io dashboard at https://systeme.io
 * 2. Go to Funnels → Your Next Disciple Rebuild
 * 3. For each form (newsletter opt-in, contact form), click the form
 *    element and find the Form ID in the settings panel
 * 4. Replace the placeholder IDs below with your actual form IDs
 * 5. Update the tag names to match your email automation tags
 *
 * FINDING YOUR FORM ID:
 *   - In the Systeme.io funnel editor, click on any form block
 *   - The Form ID appears in the URL or in the "Form Settings" panel
 *   - It's typically a numeric string like "123456"
 *
 * FINDING YOUR API KEY (optional, for advanced integration):
 *   - Go to Settings → API Keys in your Systeme.io dashboard
 *   - Generate a new key or copy your existing one
 *   - Only needed if you want server-side contact creation
 *
 * ═══════════════════════════════════════════════════════════════════
 */

export const SYSTEMEIO_CONFIG = {
  // ─── Base URLs ──────────────────────────────────────────────────
  /** Systeme.io embedded form submission endpoint */
  baseUrl: 'https://systeme.io/embedded',

  /** Your Systeme.io API base (for advanced integrations) */
  apiBaseUrl: 'https://api.systeme.io/api',

  // ─── Form IDs ───────────────────────────────────────────────────
  // Replace these with your actual Systeme.io form IDs
  forms: {
    /**
     * EMAIL SERIES OPT-IN FORM
     * This is the lead capture form for the 26 Week Discipleship Journey email series.
     * Connected to your "26 Week Email Series" automation sequence.
     *
     * To find: Funnel Editor → Newsletter section → Form Settings → Form ID
     */

    newsletter: {
      formId: 'YOUR_NEWSLETTER_FORM_ID',
      /** URL where subscribers land after successful opt-in */
      redirectUrl: 'https://drxavier.systeme.io/your-next-disciple-thank-you',
    },

    /**
     * CONTACT / INQUIRY FORM
     * This form feeds into your "Contact Inquiry" automation workflow.
     * Triggers a notification email to you + auto-reply to the sender.
     *
     * To find: Funnel Editor → Contact section → Form Settings → Form ID
     */
    contact: {
      formId: 'YOUR_CONTACT_FORM_ID',
      /** URL where contacts land after successful submission */
      redirectUrl: 'https://drxavier.systeme.io/your-next-disciple-contact-received',
    },
  },

  // ─── Tags ───────────────────────────────────────────────────────
  // These tags are applied to contacts in Systeme.io for segmentation.
  // Create matching tags in Systeme.io: Contacts → Tags → Create Tag
  tags: {
    /** Applied to all newsletter subscribers */
    newsletterSubscriber: 'ynd-newsletter-subscriber',
    /** Applied when someone signs up for the 26 Week Email Series */
    emailSeriesSignup: 'ynd-26week-email-series',
    /** Applied to contact form submissions */
    contactInquiry: 'ynd-contact-inquiry',
    /** Applied to speaking engagement requests */
    speakingRequest: 'ynd-speaking-request',
    /** Applied to discipleship training inquiries */
    discipleshipTraining: 'ynd-discipleship-training',
    /** Source tag for this specific funnel */
    funnelSource: 'ynd-funnel-2026',
  },


  // ─── Funnel Tracking ───────────────────────────────────────────
  funnel: {
    /** Your funnel name for internal tracking */
    name: 'your-next-disciple-rebuild',
    /** The funnel step ID for this landing page */
    stepId: 'ynd-landing-page',
    /** Default UTM source when none is provided */
    defaultUtmSource: 'systemeio-funnel',
    /** Default UTM medium */
    defaultUtmMedium: 'funnel',
    /** Default UTM campaign */
    defaultUtmCampaign: 'ynd-main-funnel',
  },

  // ─── API Key (Optional) ────────────────────────────────────────
  // Only needed for server-side API calls. NEVER expose in client code
  // in production. Use environment variables instead.
  // apiKey: import.meta.env.VITE_SYSTEMEIO_API_KEY || '',

  // ─── Embed Script ──────────────────────────────────────────────
  /** Systeme.io tracking script URL for funnel analytics */
  trackingScriptUrl: 'https://systeme.io/platform/scripts/tracking.js',

  // ─── Custom Fields ─────────────────────────────────────────────
  // Map your custom Systeme.io contact fields here.
  // Create these in Systeme.io: Contacts → Custom Fields
  customFields: {
    /** Custom field for storing the contact message */
    message: 'contact_message',
    /** Custom field for storing the website URL */
    website: 'website_url',
    /** Custom field for tracking which funnel page they came from */
    funnelPage: 'funnel_page',
    /** Custom field for the inquiry type */
    inquiryType: 'inquiry_type',
  },
} as const;

/**
 * Builds the full Systeme.io form action URL for a given form.
 */
export function getFormActionUrl(formKey: keyof typeof SYSTEMEIO_CONFIG.forms): string {
  const form = SYSTEMEIO_CONFIG.forms[formKey];
  return `${SYSTEMEIO_CONFIG.baseUrl}/${form.formId}/subscribe`;
}

/**
 * Builds the Systeme.io API endpoint for contacts.
 */
export function getApiContactUrl(): string {
  return `${SYSTEMEIO_CONFIG.apiBaseUrl}/contacts`;
}

export type SystemeFormKey = keyof typeof SYSTEMEIO_CONFIG.forms;
