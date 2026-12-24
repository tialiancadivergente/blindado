"use client";

import React from "react";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { type LeadCaptureSubmitData } from "@/app/components/form/lead-capture-form";
import { Headline } from "./headline"
import { LEAD_TRACK_CONFIG } from "@/lib/config/lead-track-config";
import {
  getTrackingCookies,
  getTrackingPageInfo,
  getTrackingUtmInfo,
} from "@/lib/tracking/lead-tracking-browser";
import {
  normalizeTemperature,
  type NormalizedTemperature,
} from "@/lib/temperature-utils";
import { useCreateLeadCapture } from "@/app/modules/lead-capture/hook/use-create-lead-capture";
import { useCaptacaoBldWebhook } from "@/app/modules/lead-capture/hook/use-captacao-bld-webhook";
import { buildCaptacaoBldPayload } from "@/lib/webhooks/captacao-bld";
import type {
  LeadRegistrationPayload,
} from "@/app/modules/lead-capture/lead-capture.model";
import ContainerTeste from "./container";
import { saveLeadContact } from "@/lib/lead-contact-storage";
import { getLeadAttribution } from "@/lib/tracking/lead-tracking-context";
import { buildLeadTrackingContact, publishLeadTrackingEvent } from "@/lib/tracking/lead-meta-tracking";
import { isGtmDisabledHost } from "@/lib/tracking/gtm-disabled-hosts";

export default function Formv3() {
  const params = useParams();
  const [titleRedLine, setTitleRedLine] = useState<React.ReactNode | null>(
    null
  );
  const [redLine, setRedLine] = useState<React.ReactNode | null>(null);
  const [temperatura, setTemperatura] = useState<NormalizedTemperature | undefined>(
    undefined
  );
  const [submitError, setSubmitError] = useState<string | null>(null);

  const { launch, season, tag_id } = LEAD_TRACK_CONFIG;

  const mutationCreate = useCreateLeadCapture();
  const mutationCaptacaoBld = useCaptacaoBldWebhook(temperatura);

  useEffect(() => {
    if (params && params.temperature) {
      const temperaturaValue = normalizeTemperature(params.temperature);
      const redLineVersion = params.headline;

      const redLineText = Headline.find(
        (benefit) => benefit.id === redLineVersion
      )?.text;

      const titleRedLineText = Headline.find(
        (benefit) => benefit.id === redLineVersion
      )?.title;

      if (redLineText) {
        setRedLine(redLineText);
      }

      if (titleRedLineText) {
        setTitleRedLine(titleRedLineText);
      }

      setTemperatura(temperaturaValue);
    }
  }, [params]);

  const handleLeadCaptureSubmit = async (data: LeadCaptureSubmitData) => {
    setSubmitError(null);

    try {
      const resolvedTagId = tag_id(temperatura);
      const { currentUrl, currentPath, currentPage } = getTrackingPageInfo();
      const { utmObject, getUtmValue } = getTrackingUtmInfo();
      const cookies = getTrackingCookies();
      const attribution = getLeadAttribution();
      const shouldSendGtmEvent = !isGtmDisabledHost();
      const trackingContact = shouldSendGtmEvent
        ? await buildLeadTrackingContact({
          email: data.email,
          phone: data.normalizedPhone,
        }, "v5")
        : null;

      const payload: LeadRegistrationPayload = {
        email: data.email,
        telefone: data.normalizedPhone,
        launch,
        season,
        tag_id: resolvedTagId,
        page: currentPage,
        path: currentPath,
        utm_source: getUtmValue("utm_source"),
        utm_medium: getUtmValue("utm_medium"),
        utm_campaign: getUtmValue("utm_campaign"),
        utm_content: getUtmValue("utm_content"),
        utm_term: getUtmValue("utm_term"),
        utm_id: getUtmValue("utm_id"),
        utms: utmObject,
        metadados: {
          url: currentUrl,
          referer: document.referrer || "",
          ip: "",
          user_agent: navigator.userAgent || "",
          cookies,
          temperature: temperatura,
        },
      };

      const response = await mutationCreate.mutateAsync(payload);

      const requestId = response.data?.requestId;

      if (!requestId) {
        throw new Error("requestId nao retornado na resposta.");
      }

      try {
        const captacaoBldPayload = buildCaptacaoBldPayload({
          launch,
          season,
          temperatura,
          lead: { phone: data.normalizedPhone, email: data.email },
          getUtmValue,
        });
        await mutationCaptacaoBld.mutateAsync(captacaoBldPayload);
      } catch {
        console.warn("Falha na automacao de captacao BLD. Continuando para o quiz.");
      }

      if (!saveLeadContact(requestId, {
        email: data.email,
        phone: data.normalizedPhone,
        trackingVersion: "v5",
        attribution,
      })) {
        setSubmitError("Nao foi possivel guardar seus dados neste navegador. Habilite o armazenamento para continuar.");
        return;
      }

      if (trackingContact) {
        await publishLeadTrackingEvent("lead_registered", trackingContact, { requestId, attribution });
      }

      window.location.href = `/quiz-new/?temperature=${temperatura}&requestId=${encodeURIComponent(
        requestId
      )}`;
    } catch (error) {
      console.error("Erro ao enviar cadastro:", error);
      setSubmitError("Nao foi possivel enviar seu cadastro agora.");
    }
  };

  return (
    <ContainerTeste
      titleRedLine={titleRedLine}
      redLine={redLine}
      formName={launch}
      onSubmit={handleLeadCaptureSubmit}
      submitError={submitError}
    />
  );
}
