"use client";

import { useEffect } from "react";
import TagManager from "react-gtm-module";
import useUserIP from "../hooks/useUserIP";
import { useParams, usePathname } from "next/navigation";
import { buildLeadTrackingBootstrap } from "@/lib/tracking/lead-tracking-bootstrap";
import { getLeadTrackingContext } from "@/lib/tracking/lead-tracking-context";
import { isGtmDisabledHost } from "@/lib/tracking/gtm-disabled-hosts";

const initializedGtmIds = new Set<string>();

const GoogleTagManager = () => {
    const { temperature, slug } = useParams();
    const pathname = usePathname();
    const temperatureParam = Array.isArray(temperature) ? temperature[0] : temperature;
    const slugKey = (Array.isArray(slug) ? slug : slug ? [slug] : []).join("/");
    const userIp = useUserIP(); // Captura o IP no carregamento
    console.log('meu ip =>', userIp);
    useEffect(() => {
        const defaultGtmId = 'GTM-PT8FKTDN';
        const oroOrgGtmId = 'GTM-KDPHP732';
        // The quiz carries temperature in the query, rather than a dynamic route segment.
        const quizTemperature = /^\/quiz-new\/?$/.test(window.location.pathname)
            ? new URLSearchParams(window.location.search).get('temperature') : null;
        const normalizedTemperature = (temperatureParam || quizTemperature || '').toLowerCase();
        const normalizedSlug = slugKey ? slugKey.toLowerCase().split('/') : [];
        const isNomineesSlug = normalizedSlug.length === 1 && normalizedSlug[0] === 'nominees';

        if (isNomineesSlug) {
            return;
        }

        const getGtmIdByHostname = (hostname: string) => {
            // Normaliza host (ignora porta, se houver)
            const cleanHost = hostname.split(':')[0].toLowerCase();

            // Captura subdomínio (primeiro label)
            const [firstLabel] = cleanHost.split('.');

            // Mapeamento por subdomínio específico
            const map: Record<string, string> = {
                mt: 'GTM-K72SR8R4',
                gg: 'GTM-NNCP73G5',
                tt: 'GTM-WD86PJNQ',
            };

            // Se houver correspondência exata para o primeiro label, usa-a
            if (map[firstLabel]) return map[firstLabel];

            // Mantém o atual para o domínio principal e demais casos
            return defaultGtmId;
        };

        const getGtmIdByPathname = () => {
            const isEligibleTemperature = normalizedTemperature === 'o' || normalizedTemperature === 'org'  || normalizedTemperature === 'ind' || normalizedTemperature === 'indi';
            if (isEligibleTemperature) return oroOrgGtmId;
            return defaultGtmId;
        };

        // Subdomínios de dois níveis (ex.: bld.tt.aliancadivergente.com.br) têm GTM fixo,
        // com prioridade sobre as regras de temperatura e de subdomínio simples.
        const getGtmIdByTwoLevelSubdomain = (hostname: string) => {
            const [first, second] = hostname.split(':')[0].toLowerCase().split('.');
            const map: Record<string, string> = {
                'bld.tt': 'GTM-WD86PJNQ',
                'bld.gg': 'GTM-M58D86DR',
            };
            return map[`${first}.${second}`];
        };

        const host = typeof window !== 'undefined' ? window.location.hostname : '';

        if (isGtmDisabledHost(host)) {
            return;
        }

        const gtmIdBySubdomain = host ? getGtmIdByTwoLevelSubdomain(host) : undefined;
        const gtmIdByPath = getGtmIdByPathname();
        const gtmId = gtmIdBySubdomain
            ? gtmIdBySubdomain
            : gtmIdByPath !== defaultGtmId
            ? gtmIdByPath
            : host
                ? getGtmIdByHostname(host)
                : defaultGtmId;
        console.log('gtmId =====> ', gtmId)
        let cancelled = false;
        const initialize = async () => {
            const dataLayer = await buildLeadTrackingBootstrap();
            if (cancelled) return;
            // A client-side navigation out of this flow must not retain its matching context.
            const context = dataLayer || (initializedGtmIds.size ? {
                ...getLeadTrackingContext(),
                tracking_schema: null,
                tracking_version: null,
                meta_pixel_id: null,
                email_sha256: null,
                phone_sha256: null,
                meta_user_data: { em: null, ph: null },
                event_id: null,
            } : undefined);
            if (initializedGtmIds.has(gtmId)) {
                if (context) TagManager.dataLayer?.({ dataLayer: context });
                return;
            }
            TagManager.initialize({ gtmId, ...(context ? { dataLayer: context } : {}) });
            initializedGtmIds.add(gtmId);
        };
        void initialize().catch((error) => console.error("Erro ao inicializar GTM:", error));
        return () => { cancelled = true; };
    }, [pathname, temperatureParam, slugKey]);

    return null; // Esse componente não precisa renderizar nada
};

export default GoogleTagManager;
