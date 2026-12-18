export const TRIBO_V5_WHATSAPP_URL = "https://sendflow.click/i/bld27-vip";

export const TRIBO_V5_TAG_ID = 121422;

export const TRIBO_V5_TAG_NAME = "[BLD27] ORGANICO - ALUNOS";

export const TRIBO_V5_GTM_ID = "GTM-KDPHP732";

export function resolveQuestTesteWhatsappUrl(
  _temperature: string,
  _region?: string
): string {
  return TRIBO_V5_WHATSAPP_URL;
}

export const getTagIdByTemperature = (_temperature: string): number => {
  return TRIBO_V5_TAG_ID;
};

export const getTagByTemperatureOro = (_temperature: string): string => {
  return TRIBO_V5_TAG_NAME;
};