import rawCatalog from "../data/catalog.json";
export type CategoryId = "park-pms" | "cabins-tours" | "wifi-utilities" | "pos-guest-ops" | "oss-lodging";
export type PricingModel = "commercial" | "freemium" | "oss" | "quote";
export type BillingCycle = "annual" | "monthly";
export interface SiteTier { maxSites: number; annualMonthly: number; monthlyRate: number; }
export interface RateCard {
  unit: "per_booking" | "site_tier" | "per_user" | "flat_tier";
  planName: string;
  annualMonthly: number;
  monthlyRate: number;
  minMonthly?: number;
  tiers?: SiteTier[];
  freeTier?: boolean;
  note: string;
  sourceUrl: string;
  verifiedDate: string;
}
export interface OssInfo { repo: string; license: string; stars: number; pushedAt: string; archived?: boolean; }
export interface CampTool {
  slug: string; name: string; cat: CategoryId; model: PricingModel;
  desc: string; url: string; pricingUrl: string; rate: RateCard | null; oss?: OssInfo | null;
}
export interface EstimateInputs { sites: number; bookings: number; cycle: BillingCycle; }
export const CATEGORIES: CategoryId[] = ["park-pms", "cabins-tours", "wifi-utilities", "pos-guest-ops", "oss-lodging"];
const catalogData = rawCatalog as { verifiedDate: string; items: CampTool[] };
export const CATALOG_VERIFIED_DATE = catalogData.verifiedDate;
export const items: CampTool[] = catalogData.items;
export const pricedItems: CampTool[] = items.filter((it) => it.rate !== null || it.model === "oss");
export const bySlug = new Map<string, CampTool>(items.map((it) => [it.slug, it]));

export function estimateMonthly(item: CampTool, input: EstimateInputs): number | null {
  if (item.model === "oss") return 0;
  const r = item.rate;
  if (!r) return null;
  const st = Math.max(1, Math.round(input.sites || 1));
  const bk = Math.max(0, Math.round(input.bookings || 0));
  if (r.unit === "site_tier" && r.tiers?.length) {
    const m = r.tiers.find((t) => st <= t.maxSites) || r.tiers[r.tiers.length - 1];
    return Math.round((input.cycle === "annual" ? m.annualMonthly : m.monthlyRate) * 100) / 100;
  }
  const rate = input.cycle === "annual" ? r.annualMonthly : r.monthlyRate;
  if (r.unit === "per_booking") {
    const raw = bk * rate;
    return Math.round((r.minMonthly ? Math.max(r.minMonthly, raw) : raw) * 100) / 100;
  }
  if (r.unit === "per_user") return Math.round(rate * Math.max(1, Math.ceil(st / 50)) * 100) / 100;
  return Math.round(rate * 100) / 100;
}

export function formatMoney(n: number): string {
  return `$${n.toLocaleString("en-US", { maximumFractionDigits: n % 1 === 0 ? 0 : 2 })}`;
}
export function middleRange(input: EstimateInputs): { low: number; high: number; sampleCount: number } {
  const vals = items.map((it) => estimateMonthly(it, input)).filter((v): v is number => v !== null && v > 0).sort((a, b) => a - b);
  if (vals.length === 0) return { low: 0, high: 0, sampleCount: 0 };
  return { low: vals[Math.floor(vals.length * 0.2)], high: vals[Math.min(vals.length - 1, Math.floor(vals.length * 0.8))], sampleCount: vals.length };
}
export function logoPath(slug: string): string { return `/media/items/logos/${slug}.png`; }
export function previewPath(slug: string): string { return `/media/items/previews/${slug}.jpg`; }
