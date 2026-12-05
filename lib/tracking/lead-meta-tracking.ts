import {
  getLeadTrackingContext,
  type LeadAttribution,
  type LeadTrackingVersion,
} from "./lead-tracking-context";

export const LEAD_META_PIXEL_ID = "1420692253182696";
export const LEAD_TRACKING_SCHEMA = "lead-v1";
const TAG_TIMEOUT_MS = 1500;

export interface LeadTrackingContact {
  tracking_schema: typeof LEAD_TRACKING_SCHEMA;
  tracking_version: LeadTrackingVersion;
  meta_pixel_id: typeof LEAD_META_PIXEL_ID;
  email_sha256: string | null;
  phone_sha256: string | null;
  meta_user_data: { em: string | null; ph: string | null };
}

export interface LeadScoreTrackingDetails {
  answers: Record<string, string>;
  totalScore: number;
  faixa: string;
}

async function hashContactValue(value: string): Promise<string | null> {
  if (!value) return null;
  try {
    const digest = await globalThis.crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  } catch {
    // A blocked tracker or unavailable crypto must not interrupt registration or expose contacts.
    return null;
  }
}

/** The form supplies the selected DDI. Remove formatting only; never infer a country code. */
export async function buildLeadTrackingContact(
  contact: { email: string; phone: string },
  version: LeadTrackingVersion,
): Promise<LeadTrackingContact> {
  const [em, ph] = await Promise.all([
    hashContactValue(contact.email.trim().toLowerCase()),
    hashContactValue(contact.phone.replace(/\D/g, "")),
  ]);
  return {
    tracking_schema: LEAD_TRACKING_SCHEMA,
    tracking_version: version,
    meta_pixel_id: LEAD_META_PIXEL_ID,
    email_sha256: em,
    phone_sha256: ph,
    // Nulls prevent the GTM data model from keeping a previous lead's matching values.
    meta_user_data: { em, ph },
  };
}

/** One confirmed action, one stable ID shared by all browser/server transports. */
export function publishLeadTrackingEvent(
  event: "lead_registered" | "leadscore",
  contact: LeadTrackingContact,
  context: {
    requestId: string;
    attribution?: LeadAttribution;
    score?: LeadScoreTrackingDetails;
  },
): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();
  return new Promise((resolve) => {
    const finish = () => { clearTimeout(timeout); resolve(); };
    const timeout = setTimeout(finish, TAG_TIMEOUT_MS);
    try {
      const trackingWindow = window as typeof window & { dataLayer?: Record<string, unknown>[] };
      (trackingWindow.dataLayer ??= []).push({
        ...getLeadTrackingContext(context.attribution),
        ...context.score,
        ...contact,
        event,
        event_id: `${event}:${context.requestId}`,
        eventCallback: finish,
        eventTimeout: TAG_TIMEOUT_MS,
      });
    } catch {
      finish();
    }
  });
}
