import { NextRequest, NextResponse } from "next/server";
import {
  CAPTURE_LOOKUP_CONTEXT,
  CAPTURE_LOOKUP_ERROR_MESSAGE,
  CAPTURE_NOT_FOUND_MESSAGE,
  captureLookupEmailSchema,
  captureLookupResponseSchema,
} from "@/app/modules/lead-capture/capture-lookup.model";

const NO_STORE_HEADERS = { "Cache-Control": "no-store" };

function lookupError(message: string, status: number) {
  return NextResponse.json({ message }, { status, headers: NO_STORE_HEADERS });
}

export async function GET(request: NextRequest) {
  const email = captureLookupEmailSchema.safeParse(request.nextUrl.searchParams.get("email"));
  if (!email.success) {
    return lookupError("Informe um e-mail válido para continuar.", 400);
  }

  const apiBase = process.env.NEXT_PUBLIC_API_URL?.trim();
  const apiKey = process.env.BBF_X_API_KEY?.trim();
  if (!apiBase || !apiKey) {
    return lookupError(CAPTURE_LOOKUP_ERROR_MESSAGE, 500);
  }

  try {
    const url = new URL(`${apiBase.replace(/\/+$/, "")}/capture/lookup`);
    url.search = new URLSearchParams({ email: email.data, ...CAPTURE_LOOKUP_CONTEXT }).toString();

    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json", "x-api-key": apiKey },
      cache: "no-store",
      signal: AbortSignal.timeout(10000),
    });

    if (response.status === 404) {
      return lookupError(CAPTURE_NOT_FOUND_MESSAGE, 404);
    }
    if (!response.ok) {
      return lookupError(CAPTURE_LOOKUP_ERROR_MESSAGE, 502);
    }

    const capture = captureLookupResponseSchema.safeParse(await response.json());
    if (!capture.success || capture.data.email.toLowerCase() !== email.data.toLowerCase()) {
      return lookupError(CAPTURE_LOOKUP_ERROR_MESSAGE, 502);
    }

    return NextResponse.json(capture.data, { headers: NO_STORE_HEADERS });
  } catch {
    // Do not log upstream URLs, response bodies, or headers containing contact data or the key.
    return lookupError(CAPTURE_LOOKUP_ERROR_MESSAGE, 502);
  }
}
