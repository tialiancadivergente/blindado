import { readLeadContact } from "../lead-contact-storage";
import { buildLeadTrackingContact } from "./lead-meta-tracking";
import { getLeadPageVersion, getLeadTrackingContext } from "./lead-tracking-context";

/** Build the context before gtm.js so PageView cannot start with legacy matching cookies. */
export async function buildLeadTrackingBootstrap(): Promise<Record<string, unknown> | undefined> {
  if (typeof window === "undefined") return undefined;
  const { pathname, search } = window.location;
  const pageVersion = getLeadPageVersion(pathname);
  const isQuiz = /^\/quiz-new\/?$/.test(pathname);
  if (!pageVersion && !isQuiz) return undefined;
  const requestId = new URLSearchParams(search).get("requestId");
  const contact = isQuiz && requestId ? readLeadContact(requestId) : null;
  return {
    ...getLeadTrackingContext(contact?.attribution),
    ...await buildLeadTrackingContact(
      contact || { email: "", phone: "" },
      pageVersion || contact?.trackingVersion || "legacy",
    ),
    event_id: null,
  };
}
