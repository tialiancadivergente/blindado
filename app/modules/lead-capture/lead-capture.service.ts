import {
  CAPTURE_LOOKUP_CONTEXT,
  CAPTURE_LOOKUP_ERROR_MESSAGE,
  CAPTURE_NOT_FOUND_MESSAGE,
  captureLookupResponseSchema,
  type CaptureLookupResponse,
} from "./capture-lookup.model";

export async function lookupLeadCapture(email: string): Promise<CaptureLookupResponse> {
  const params = new URLSearchParams({ email, ...CAPTURE_LOOKUP_CONTEXT });
  const response = await fetch(`/api/capture/lookup?${params.toString()}`, {
    method: "GET",
    cache: "no-store",
  });

  if (response.status === 404) {
    throw new Error(CAPTURE_NOT_FOUND_MESSAGE);
  }
  if (!response.ok) {
    throw new Error(CAPTURE_LOOKUP_ERROR_MESSAGE);
  }

  const capture = captureLookupResponseSchema.safeParse(await response.json());
  if (!capture.success) {
    throw new Error(CAPTURE_LOOKUP_ERROR_MESSAGE);
  }

  return capture.data;
}
