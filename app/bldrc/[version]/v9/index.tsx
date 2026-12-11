"use client";

import React from "react";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import { type LeadCaptureSubmitData } from "@/app/components/form/lead-capture-form";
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
import { formatRequestErrorMessage } from "@/app/modules/format-request-error-message";
import type {
  LeadRegistrationPayload,
} from "@/app/modules/lead-capture/lead-capture.model";
import ContainerTeste from "./container";
import { Headline } from "./headline";
import { saveLeadContact } from "@/lib/lead-contact-storage";
import { getLeadAttribution } from "@/lib/tracking/lead-tracking-context";
import { buildLeadTrackingContact, publishLeadTrackingEvent } from "@/lib/tracking/lead-meta-tracking";

export default function Formv9() {
  const params = useParams();
  const [titleRedLine, setTitleRedLine] = useState<React.ReactNode | null>(
    null
  );
  const [redLine, setRedLine] = useState<React.ReactNode | null>(null);
  const [temperatura, setTemperatura] = useState<NormalizedTemperature | undefined>(
    undefined
  );
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [formFields, setFormFields] = useState<Record<string, string> | null>(
    null
  );

  const rawSlug = Array.isArray(params.slug) ? params.slug[0] : params.slug;
  const region =
    rawSlug === "latam" || rawSlug === "eua" || rawSlug === "pt"
      ? rawSlug
      : undefined;

  const { launch, season, tag_id, tag_id_International } = LEAD_TRACK_CONFIG;
  const internationalTagId = tag_id_International(region);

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
      const resolvedTagId = internationalTagId || tag_id(temperatura);
      const { currentUrl, currentPath, currentPage } = getTrackingPageInfo();
      const { utmObject, getUtmValue } = getTrackingUtmInfo();
      const cookies = getTrackingCookies();
      const attribution = getLeadAttribution();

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

      if (response.status !== 202) {
        throw new Error("Cadastro nao aceito pelo servidor.");
      }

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

      const trackingContact = await buildLeadTrackingContact({
        email: data.email,
        phone: data.normalizedPhone,
      }, "v9");
      await publishLeadTrackingEvent("lead_registered", trackingContact, { requestId, attribution });

      if (!saveLeadContact(requestId, {
        email: data.email,
        phone: data.normalizedPhone,
        trackingVersion: "v9",
        attribution,
      })) {
        setSubmitError("Nao foi possivel guardar seus dados neste navegador. Habilite o armazenamento para continuar.");
        return;
      }

      window.location.href = `/quiz-bld/?temperature=${temperatura}&requestId=${encodeURIComponent(
        requestId
      )}${region ? `&region=${encodeURIComponent(region)}` : ""}`;
    } catch (error) {
      setSubmitError(formatRequestErrorMessage(error));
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
