import { NextResponse } from "next/server";
import {
  captacaoBldPayloadSchema,
  getCaptacaoBldWebhookUrl,
} from "@/lib/webhooks/captacao-bld";

export async function POST(request: Request) {
  const headers = { "Cache-Control": "no-store" };

  try {
    const parsed = captacaoBldPayloadSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, message: "Dados invalidos para a automacao de captacao BLD." },
        { status: 400, headers }
      );
    }

    const temperature = new URL(request.url).searchParams.get("temperature") ?? undefined;
    const response = await fetch(getCaptacaoBldWebhookUrl(temperature), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(parsed.data),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      console.error("Falha no webhook captacao-bld:", response.status);
      return NextResponse.json(
        { success: false, message: "Nao foi possivel enviar os dados para a automacao de captacao BLD." },
        { status: 502, headers }
      );
    }

    return NextResponse.json({ success: true }, { headers });
  } catch (error) {
    const invalidJson = error instanceof SyntaxError;
    return NextResponse.json(
      { success: false, message: invalidJson ? "JSON invalido." : "Erro ao enviar a automacao de captacao BLD." },
      { status: invalidJson ? 400 : 502, headers }
    );
  }
}
