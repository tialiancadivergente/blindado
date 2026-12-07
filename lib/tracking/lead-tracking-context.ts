export type LeadTrackingVersion = "v5" | "v6" | "v7" | "v8" | "v9" | "legacy";

export interface LeadAttribution {
  landing_page: string;
  utms: Record<string, string>;
}

const UTM_KEYS = [
  "utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "utm_id",
] as const;
const CONTACT_QUERY_KEYS = new Set(["email", "phone", "telefone", "whatsapp"]);

function trackingUrl(value: string): string {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return "";
    for (const key of [...url.searchParams.keys()]) {
      if (CONTACT_QUERY_KEYS.has(key.toLowerCase())) url.searchParams.delete(key);
    }
    url.hash = "";
    return url.href;
  } catch {
    return "";
  }
}

function readUtms(search: string): Record<string, string> {
  const utms: Record<string, string> = {};
  new URLSearchParams(search).forEach((value, key) => {
    const normalizedKey = key.replace(/^\?+/, "").trim().toLowerCase();
    if (normalizedKey.startsWith("utm_") && value) utms[normalizedKey] = value;
  });
  return utms;
}

export function getLeadPageVersion(pathname: string): Exclude<LeadTrackingVersion, "legacy"> | undefined {
  return /^\/bldrc\/(v[5-9])(?:\/|$)/.exec(pathname)?.[1] as
    Exclude<LeadTrackingVersion, "legacy"> | undefined;
}

/** Whitelist attribution fields read from storage; never spread stored contact data. */
export function readLeadAttribution(value: unknown): LeadAttribution | undefined {
  if (!value || typeof value !== "object") return undefined;
  const entry = value as Record<string, unknown>;
  const landingPage = typeof entry.landing_page === "string" ? trackingUrl(entry.landing_page) : "";
  if (!landingPage) return undefined;
  const utms: Record<string, string> = {};
  if (entry.utms && typeof entry.utms === "object") {
    for (const [key, item] of Object.entries(entry.utms)) {
      if (key.startsWith("utm_") && typeof item === "string" && item) utms[key] = item;
    }
  }
  return { landing_page: landingPage, utms };
}

export function getLeadAttribution(): LeadAttribution | undefined {
  if (typeof window === "undefined") return undefined;
  return {
    landing_page: trackingUrl(window.location.href),
    utms: readUtms(window.location.search),
  };
}

/** Current event URL and original campaign are distinct, including after quiz redirects. */
export function getLeadTrackingContext(attribution?: LeadAttribution) {
  const currentUrl = typeof window === "undefined" ? "" : trackingUrl(window.location.href);
  const current = currentUrl ? new URL(currentUrl) : undefined;
  const origin = readLeadAttribution(attribution);
  const landingPage = origin?.landing_page || currentUrl;
  const landing = landingPage ? new URL(landingPage) : undefined;
  const utms = { ...origin?.utms, ...readUtms(current?.search || "") };
  const segments = landing?.pathname.split("/") || [];
  return {
    page_location: currentUrl,
    event_source_url: currentUrl,
    page_path: current?.pathname || "",
    page_hostname: current?.hostname || "",
    page_referrer: typeof document === "undefined" ? "" : trackingUrl(document.referrer),
    landing_page: landingPage,
    page_version: getLeadPageVersion(landing?.pathname || "") || null,
    page_headline: segments[1] === "bldrc" ? segments[3] || null : null,
    utms,
    ...Object.fromEntries(UTM_KEYS.map((key) => [key, utms[key] || null])),
  };
}
