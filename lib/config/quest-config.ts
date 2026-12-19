export const DEFAULT_QUEST_FORM_VERSION_ID =
  "3aa03f66-6d8c-4157-9909-7317a148a87b";

const QUEST_WHATSAPP_URL_BY_TEMPERATURE = {
  f: "https://sendflow.click/i/bld27-traf",
  org: "https://sendflow.click/i/bld27-org",
  m: "https://sendflow.click/i/bld27-traf",
  q: "https://sendflow.click/i/bld27-traf",
  t: "https://sendflow.click/i/bld27-traf",
  ind: "https://sendflow.click/i/bld27-indi",
} as const;

const QUEST_WHATSAPP_URL_BY_REGION = {
  latam: "https://sendflow.click/i/orolatamago26",
  eua: "https://sendflow.click/i/oroamago26",
  pt: "https://sendflow.click/i/oroeuropadez26",
} as const;

type QuestTesteTemperatureKey = keyof typeof QUEST_WHATSAPP_URL_BY_TEMPERATURE;
type QuestRegionKey = keyof typeof QUEST_WHATSAPP_URL_BY_REGION;

export function resolveQuestTesteWhatsappUrl(
  temperature: string,
  region?: string
): string {
  const normalizedRegion = (region || "").toLowerCase().trim();

  if (normalizedRegion in QUEST_WHATSAPP_URL_BY_REGION) {
    return QUEST_WHATSAPP_URL_BY_REGION[
      normalizedRegion as QuestRegionKey
    ];
  }

  const normalizedTemperature = temperature.toLowerCase().trim();
  const validKeys = Object.keys(
    QUEST_WHATSAPP_URL_BY_TEMPERATURE
  ) as QuestTesteTemperatureKey[];

  const resolvedKey = validKeys.includes(
    normalizedTemperature as QuestTesteTemperatureKey
  )
    ? (normalizedTemperature as QuestTesteTemperatureKey)
    : "f";

  return QUEST_WHATSAPP_URL_BY_TEMPERATURE[resolvedKey];
}