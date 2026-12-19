export const TEMPERATURE_TAG_MAP: Record<string, number> = {
  'q': 121423,
  'm': 121423,
  'f': 121423,
  't': 121423,
  'o': 121422,
  'org': 121422,
  'ind': 121440
};

export const NORMALIZED_TEMPERATURE_VALUES = ["q", "f", "m", "t", "org", "ind"] as const;

export type NormalizedTemperature =
  (typeof NORMALIZED_TEMPERATURE_VALUES)[number];

export const TEMPERATURE_TAG_MAP_ORO: Record<string, string> = {
  'q': '[BLD] JAN27 [TRAFEGO]',
  'm': '[BLD] JAN27 [TRAFEGO]',
  'f': '[BLD] JAN27 [TRAFEGO]',
  't': '[BLD] JAN27 [TRAFEGO]',
  'o': '[BLD] JAN27 [ORGANICO]',
  'org': '[BLD] JAN27 [ORGANICO]',
  'ind': '[BLD] JAN27 [INDICAÇÃO]',
  'indi': '[BLD] JAN27 [INDICAÇÃO]'
};

export const getTagIdByTemperature = (temperature: string): number | null => {
  return TEMPERATURE_TAG_MAP[temperature] || null;
};

export const getTagByTemperatureOro = (temperature: string): string | null => {
  return TEMPERATURE_TAG_MAP_ORO[temperature] || null;
};

export const isValidTemperature = (temperature: string): boolean => {
  return temperature in TEMPERATURE_TAG_MAP;
};

export const getValidTemperatures = (): string[] => {
  return Object.keys(TEMPERATURE_TAG_MAP);
};

export const normalizeTemperature = (
  value: string | string[] | undefined
): NormalizedTemperature | undefined => {
  const rawValue = Array.isArray(value) ? value[0] : value;
  if (!rawValue) return undefined;

  if (rawValue === "o") {
    return "org";
  }

  if (rawValue === "indi") {
    return "ind";
  }

  if (
    rawValue === "q" ||
    rawValue === "f" ||
    rawValue === "m" ||
    rawValue === "t" ||
    rawValue === "ind" ||
    rawValue === "org"
  ) {
    return rawValue;
  }

  return undefined;
};
