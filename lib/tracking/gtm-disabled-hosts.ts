// Subdomínios de dois níveis sem GTM (ex.: bld.2027.aliancadivergente.com.br).
const SUBDOMAINS_WITHOUT_GTM = ["bld.2027"];

export function isGtmDisabledHost(hostname?: string): boolean {
  const host = hostname ?? (typeof window !== "undefined" ? window.location.hostname : "");
  const [first, second] = host.split(":")[0].toLowerCase().split(".");
  return SUBDOMAINS_WITHOUT_GTM.includes(`${first}.${second}`);
}
