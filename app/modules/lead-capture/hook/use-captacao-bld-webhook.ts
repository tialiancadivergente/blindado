import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import type { NormalizedTemperature } from "@/lib/temperature-utils";
import type { CaptacaoBldWebhookPayload } from "@/lib/webhooks/captacao-bld";

export const useCaptacaoBldWebhook = (temperature: NormalizedTemperature | undefined) => {
  return useMutation({
    mutationFn: (body: CaptacaoBldWebhookPayload) =>
      axios.post<{ success: boolean }>("/api/webhooks/captacao-bld", body, {
        params: { temperature },
      }),
    // A failed response may still mean that the automation processed the lead.
    retry: false,
  });
};
