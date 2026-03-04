import { useEffect, useState, useCallback } from 'react';

/**
 * UTM parameter keys tracked across the funnel.
 * These are captured from the URL on first visit and persisted
 * in sessionStorage so they survive page navigation within the funnel.
 */
export interface UtmParams {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
  /** Systeme.io funnel step tracking */
  sio_funnel: string;
  /** Systeme.io affiliate tracking */
  sio_aff: string;
  /** Facebook click ID */
  fbclid: string;
  /** Google click ID */
  gclid: string;
  /** Generic referral parameter */
  ref: string;
}

const UTM_KEYS: (keyof UtmParams)[] = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'sio_funnel',
  'sio_aff',
  'fbclid',
  'gclid',
  'ref',
];

const STORAGE_KEY = 'ynd_funnel_utm_params';

/**
 * Reads UTM and tracking parameters from the current URL.
 */
function getUtmFromUrl(): Partial<UtmParams> {
  if (typeof window === 'undefined') return {};

  const params = new URLSearchParams(window.location.search);
  const utm: Partial<UtmParams> = {};

  UTM_KEYS.forEach((key) => {
    const value = params.get(key);
    if (value) {
      utm[key] = value;
    }
  });

  return utm;
}

/**
 * Reads persisted UTM params from sessionStorage.
 */
function getStoredUtm(): Partial<UtmParams> {
  if (typeof window === 'undefined') return {};

  try {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

/**
 * Persists UTM params to sessionStorage.
 */
function storeUtm(params: Partial<UtmParams>): void {
  if (typeof window === 'undefined') return;

  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(params));
  } catch {
    // sessionStorage not available — fail silently
  }
}

/**
 * Hook that captures UTM parameters from the URL on first load,
 * merges them with any previously stored values (URL takes priority),
 * and persists them in sessionStorage for the duration of the session.
 *
 * Also provides defaults from the Systeme.io config when no UTM
 * params are present.
 *
 * Usage:
 *   const { utmParams, getHiddenFields } = useUtmParams();
 */
export function useUtmParams() {
  const [utmParams, setUtmParams] = useState<Partial<UtmParams>>({});

  useEffect(() => {
    // Merge: stored values as base, URL values override
    const stored = getStoredUtm();
    const fromUrl = getUtmFromUrl();
    const merged = { ...stored, ...fromUrl };

    // Apply defaults for core UTM fields if completely empty
    if (!merged.utm_source) merged.utm_source = 'systemeio-funnel';
    if (!merged.utm_medium) merged.utm_medium = 'funnel';
    if (!merged.utm_campaign) merged.utm_campaign = 'ynd-main-funnel';

    storeUtm(merged);
    setUtmParams(merged);
  }, []);

  /**
   * Returns an object of hidden field name/value pairs ready to be
   * injected into a form as <input type="hidden" /> elements.
   * Includes all captured UTM params plus any additional metadata.
   */
  const getHiddenFields = useCallback(
    (extras?: Record<string, string>): Record<string, string> => {
      const fields: Record<string, string> = {};

      // Add all UTM params
      Object.entries(utmParams).forEach(([key, value]) => {
        if (value) fields[key] = value;
      });

      // Add page URL and referrer
      if (typeof window !== 'undefined') {
        fields['page_url'] = window.location.href;
        if (document.referrer) {
          fields['referrer'] = document.referrer;
        }
      }

      // Add timestamp
      fields['submitted_at'] = new Date().toISOString();

      // Merge any extras
      if (extras) {
        Object.entries(extras).forEach(([key, value]) => {
          if (value) fields[key] = value;
        });
      }

      return fields;
    },
    [utmParams]
  );

  return { utmParams, getHiddenFields };
}
