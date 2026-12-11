import { z } from "zod";
import { normalizeTemperature, type NormalizedTemperature } from "@/lib/temperature-utils";

export const CAPTACAO_BLD_ORGANIC_WEBHOOK_URL =
  "https://n8n.prod.awsales.io/webhook-test/captura-leads-bld-jan27-org";
export const CAPTACAO_BLD_TRAFFIC_WEBHOOK_URL =
  "https://n8n.prod.awsales.io/webhook/captura-leads-bld-jan27-traf";

export function getCaptacaoBldWebhookUrl(temperature: string | undefined): string {
  return normalizeTemperature(temperature) === "org"
    ? CAPTACAO_BLD_ORGANIC_WEBHOOK_URL
    : CAPTACAO_BLD_TRAFFIC_WEBHOOK_URL;
}

export const captacaoBldPayloadSchema = z.object({
  event: z.literal("custom_action"),
  timestamp: z.string(),
  source: z.object({ id: z.string(), name: z.string() }),
  lead: z.object({ phone: z.string().min(1), email: z.string().email(), name: z.string() }),
  utm: z.object({
    source: z.string(),
    campaign: z.string(),
    medium: z.string(),
    content: z.string(),
    term: z.string(),
  }),
  metadata: z.object({
    action_details: z.string(),
    engagement_level: z.string(),
    intent_level: z.string(),
    emotional_tone: z.string(),
    context_notes: z.string(),
  }),
});

export type CaptacaoBldWebhookPayload = z.infer<typeof captacaoBldPayloadSchema>;

export function buildCaptacaoBldPayload(input: {
  launch: string;
  season: string;
  temperatura: NormalizedTemperature | undefined;
  lead: { phone: string; email: string; name?: string };
  getUtmValue: (key: string) => string;
}): CaptacaoBldWebhookPayload {
  return {
    event: "custom_action",
    timestamp: new Intl.DateTimeFormat("pt-BR", {
      timeZone: "America/Sao_Paulo",
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).format(new Date()).replace(",", ""),
    source: {
      id: [input.launch, input.season, input.temperatura].filter(Boolean).join("-"),
      name: `[${input.launch}] ${input.season} - captura`,
    },
    lead: {
      phone: input.lead.phone,
      email: input.lead.email,
      name: input.lead.name ?? "",
    },
    utm: {
      source: input.getUtmValue("utm_source"),
      campaign: input.getUtmValue("utm_campaign"),
      medium: input.getUtmValue("utm_medium"),
      content: input.getUtmValue("utm_content"),
      term: input.getUtmValue("utm_term"),
    },
    metadata: {
      action_details: "",
      engagement_level: "",
      intent_level: "",
      emotional_tone: "",
      context_notes: "",
    },
  };
}
