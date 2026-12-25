import type { CategoryId, PricingModel, RateCard } from "./catalog";
import type { Messages } from "./i18n/en";
export function catLabel(cat: CategoryId, m: Messages): string {
  if (cat === "park-pms") return m.catParkPms;
  if (cat === "cabins-tours") return m.catCabins;
  if (cat === "wifi-utilities") return m.catWifi;
  if (cat === "pos-guest-ops") return m.catPos;
  return m.catOss;
}
export function modelLabel(model: PricingModel, m: Messages): string {
  if (model === "commercial") return m.modelCommercial;
  if (model === "freemium") return m.modelFreemium;
  if (model === "oss") return m.modelOss;
  return m.modelQuote;
}
export function unitLabel(rate: RateCard | null, model: PricingModel, m: Messages): string {
  if (model === "oss") return m.modelOss;
  if (!rate) return m.unitQuote;
  if (rate.unit === "per_booking") return m.unitPerBooking;
  if (rate.unit === "site_tier") return m.unitSiteTier;
  if (rate.unit === "per_user") return m.unitPerUser;
  return m.unitFlatTier;
}
