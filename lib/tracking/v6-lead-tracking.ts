export const V6_META_PIXEL_ID = "1420692253182696";
const TAG_TIMEOUT_MS = 1500;

export interface V6TrackingContact {
  tracking_version: "v6";
  meta_pixel_id: typeof V6_META_PIXEL_ID;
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
    const digest = await globalThis.crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(value),
    );
    return Array.from(new Uint8Array(digest), (byte) =>
      byte.toString(16).padStart(2, "0"),
    ).join("");
  } catch {
    // Tracking must never block registration or fall back to clear-text contact data.
    return null;
  }
}

/** The phone already includes the selected DDI. Never infer or prepend a country code. */
export async function buildV6TrackingContact(contact: {
  email: string;
  phone: string;
}): Promise<V6TrackingContact> {
  const [emailHash, phoneHash] = await Promise.all([
    hashContactValue(contact.email.trim().toLowerCase()),
    hashContactValue(contact.phone.replace(/\D/g, "")),
  ]);

  return {
    tracking_version: "v6",
    meta_pixel_id: V6_META_PIXEL_ID,
    email_sha256: emailHash,
    phone_sha256: phoneHash,
    // Explicit nulls prevent GTM's merged data model from reusing a previous contact.
    meta_user_data: { em: emailHash, ph: phoneHash },
  };
}

/** Allow GTM to finish its tags before navigation, with a bounded fallback if blocked. */
export function publishV6TrackingEvent(
  event: "lead_registered_v6" | "leadscore",
  contact: V6TrackingContact,
  details?: LeadScoreTrackingDetails,
): Promise<void> {
  if (typeof window === "undefined") return Promise.resolve();

  return new Promise((resolve) => {
    const finish = () => {
      clearTimeout(timeout);
      resolve();
    };
    const timeout = setTimeout(finish, TAG_TIMEOUT_MS);

    try {
      const trackingWindow = window as typeof window & {
        dataLayer?: Record<string, unknown>[];
      };
      const dataLayer = (trackingWindow.dataLayer ??= []);
      dataLayer.push({
        event,
        ...details,
        ...contact,
        eventCallback: finish,
        eventTimeout: TAG_TIMEOUT_MS,
      });
    } catch {
      // A blocked or broken tag manager must not interrupt the lead's journey.
      finish();
    }
  });
}
