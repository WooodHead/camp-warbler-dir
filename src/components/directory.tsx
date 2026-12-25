import { useEffect, useMemo, useState } from "react";
import { BUDGET_SCENARIOS, COMPARE_PAIRS, GUIDES } from "../data/collections";
import {
  CATEGORIES, estimateMonthly, formatMoney, items, logoPath, middleRange, previewPath, pricedItems,
  type BillingCycle, type CampTool, type CategoryId, type PricingModel,
} from "../lib/catalog";
import { DEFAULT_BOOKINGS, DEFAULT_SITES, PRO_PRICE_USD, VERIFIED_DATE } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { catLabel, unitLabel } from "../lib/labels";

interface DiscoveredItem { slug: string; name: string; githubUrl: string; description: string; stars: number; license: string; }
const PAGE_SIZE = 21;

export function DirectoryView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<CategoryId | "all">("all");
  const [model, setModel] = useState<PricingModel | "all">("all");
  const [view, setView] = useState<"cards" | "table">("cards");
  const [page, setPage] = useState(1);
  const [sites, setSites] = useState(DEFAULT_SITES);
  const [bookings, setBookings] = useState(DEFAULT_BOOKINGS);
  const [cycle, setCycle] = useState<BillingCycle>("annual");
  const [compareSlugs, setCompareSlugs] = useState<string[]>([]);
  const [presetLabel, setPresetLabel] = useState("");
  const [presetMsg, setPresetMsg] = useState("");
  const [discovered, setDiscovered] = useState<DiscoveredItem[]>([]);

  useEffect(() => {
    const sp = new URLSearchParams(window.location.search);
    const rawSt = sp.get("sites"); const rawBk = sp.get("bookings");
    const st = rawSt !== null && rawSt !== "" ? Number(rawSt) : NaN;
    const bk = rawBk !== null && rawBk !== "" ? Number(rawBk) : NaN;
    const cy = sp.get("cycle"); const q = sp.get("q"); const ca = sp.get("cat") as CategoryId | null;
    if (Number.isFinite(st) && st >= 1 && st <= 5000) setSites(Math.round(st));
    if (Number.isFinite(bk) && bk >= 0 && bk <= 50000) setBookings(Math.round(bk));
    if (cy === "monthly" || cy === "annual") setCycle(cy);
    if (q) setQuery(q);
    if (ca && CATEGORIES.includes(ca)) setCat(ca);
  }, []);
  useEffect(() => {
    fetch("/api/discovery/items").then((r) => r.json()).then((d: unknown) => {
      const obj = d as { ok?: boolean; items?: DiscoveredItem[] };
      if (obj.ok && Array.isArray(obj.items)) setDiscovered(obj.items.slice(0, 6));
    }).catch(() => {});
  }, []);

  const inputs = useMemo(() => ({ sites, bookings, cycle }), [sites, bookings, cycle]);
  const band = useMemo(() => middleRange(inputs), [inputs]);
  const ossCount = useMemo(() => items.filter((it) => it.model === "oss").length, []);
  const catCounts = useMemo(() => {
    const map: Record<string, number> = { all: items.length };
    for (const c of CATEGORIES) map[c] = items.filter((it) => it.cat === c).length;
    return map;
  }, []);
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return items.filter((it) => {
      if (cat !== "all" && it.cat !== cat) return false;
      if (model !== "all" && it.model !== model) return false;
      if (q && !`${it.name} ${it.desc} ${it.cat} ${it.rate?.note || ""} ${it.oss?.repo || ""}`.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [query, cat, model]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const guideLoc: SiteLocale = locale === "zh" || locale === "zh-tw" ? locale : "en";
  const toggleCompare = (slug: string) => setCompareSlugs((prev) => prev.includes(slug) ? prev.filter((s) => s !== slug) : prev.length >= 3 ? [...prev.slice(1), slug] : [...prev, slug]);
  const savePreset = async () => {
    const label = presetLabel.trim() || `${sites}s · ${bookings} bk`; setPresetMsg("");
    try {
      const resp = await fetch("/api/presets", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ label, sites, bookings, cycle }) });
      if (resp.status === 401) { setPresetMsg(m.calcPresetAuth); return; }
      if (!resp.ok) { setPresetMsg(m.submitErr); return; }
      setPresetLabel(""); setPresetMsg(m.calcPresetSaved);
    } catch { setPresetMsg(m.calcPresetAuth); }
  };
  const priceTag = (it: CampTool) => {
    const est = estimateMonthly(it, inputs);
    if (it.model === "oss") return { text: "$0", oss: true };
    if (est === null) return { text: m.modelQuote, oss: false };
    return { text: `${formatMoney(est)}/mo`, oss: est === 0 };
  };

  return (
    <>
      <section className="cw-hero">
        <span className="cw-eyebrow">{fmt(m.heroEyebrow, { date: VERIFIED_DATE, count: items.length })}</span>
        <h1>{m.heroTitle}</h1>
        <p className="cw-hero-sub">{m.heroSub}</p>
        <div className="cw-kpis">
          <div className="cw-kpi"><strong>{items.length}</strong><span>{m.statTotal}</span></div>
          <div className="cw-kpi"><strong>{pricedItems.length}</strong><span>{m.statModeled}</span></div>
          <div className="cw-kpi"><strong>{ossCount}</strong><span>{m.statOss}</span></div>
          <div className="cw-kpi"><strong>{formatMoney(band.low)}–{formatMoney(band.high)}</strong><span>{m.statBand}</span></div>
        </div>
      </section>

      <div className="cw-strip-wrap">
        <section className="cw-strip" aria-label={m.stripSites}>
          <div className="cw-strip-top">
            <div className="cw-chips">
              <button type="button" className="cw-chip" onClick={() => { setSites(25); setBookings(60); }}>25s / 60b</button>
              <button type="button" className="cw-chip" onClick={() => { setSites(75); setBookings(200); }}>75s / 200b</button>
              <button type="button" className="cw-chip" onClick={() => { setSites(150); setBookings(450); }}>150s / 450b</button>
              <button type="button" className="cw-chip" onClick={() => { setSites(300); setBookings(800); }}>300s / 800b</button>
            </div>
            <div className="cw-preset-inline">
              <input className="cw-input" style={{ width: 170, height: 30, fontSize: 12.5 }} type="text" placeholder={m.calcPresetPlaceholder} value={presetLabel} onChange={(e) => setPresetLabel(e.target.value)} />
              <button type="button" className="cw-btn cw-btn-outline cw-btn-sm" onClick={savePreset}>{m.calcSavePreset}</button>
            </div>
          </div>
          <div className="cw-strip-grid">
            <div>
              <div className="cw-slabel"><label htmlFor="cw-sites">{m.stripSites}</label><span className="cw-mono">{sites}</span></div>
              <input id="cw-sites" className="cw-range" type="range" min={5} max={500} step={5} value={Math.min(500, sites)} onChange={(e) => setSites(Number(e.target.value))} />
            </div>
            <div>
              <div className="cw-slabel"><label htmlFor="cw-bk">{m.stripBookings}</label><span className="cw-mono">{bookings}</span></div>
              <input id="cw-bk" className="cw-range" type="range" min={0} max={1000} step={10} value={Math.min(1000, bookings)} onChange={(e) => setBookings(Number(e.target.value))} />
            </div>
            <div>
              <div className="cw-slabel"><span>{m.stripCycle}</span></div>
              <div className="cw-cycle">
                <button type="button" aria-pressed={cycle === "annual"} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button>
                <button type="button" aria-pressed={cycle === "monthly"} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button>
              </div>
            </div>
            <div className="cw-strip-readout">
              <span>{fmt(m.calcRangeLabel, { count: band.sampleCount })}</span>
              <strong>{formatMoney(band.low)}–{formatMoney(band.high)} {m.estPerMonth}</strong>
            </div>
          </div>
          <div className="cw-strip-foot">
            <p className="cw-note-muted" style={{ margin: 0, maxWidth: "68ch" }}>{presetMsg || m.calcDisclaimer}</p>
            <div className="cw-strip-actions">
              <a className="cw-btn cw-btn-outline cw-btn-sm" href={`/api/export/workbook?mode=sample&sites=${sites}&bookings=${bookings}&cycle=${cycle}`}>{m.calcSampleBtn}</a>
              <a className="cw-btn cw-btn-moss cw-btn-sm" href={localizePath("/export", locale)}>{fmt(m.calcProBtn, { price: `$${PRO_PRICE_USD}` })}</a>
            </div>
          </div>
        </section>
      </div>

      <main className="cw-main">
        <div className="cw-tabs" role="group" aria-label={m.colCategory}>
          <button type="button" className="cw-tab" aria-pressed={cat === "all"} onClick={() => { setCat("all"); setPage(1); }}><span>{m.catAll}</span><span className="cw-tab-cnt">{catCounts.all}</span></button>
          {CATEGORIES.map((cid) => (
            <button key={cid} type="button" className="cw-tab" aria-pressed={cat === cid} onClick={() => { setCat(cid); setPage(1); }}>
              <span>{catLabel(cid, m)}</span><span className="cw-tab-cnt">{catCounts[cid]}</span>
            </button>
          ))}
        </div>

        <div className="cw-toolbar">
          <div className="cw-search-wrap">
            <input className="cw-input" type="search" aria-label={m.searchPlaceholder} placeholder={m.searchPlaceholder} value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} />
          </div>
          <div className="cw-model-wrap">
            <select className="cw-select" aria-label={m.filterAll} value={model} onChange={(e) => { setModel(e.target.value as PricingModel | "all"); setPage(1); }}>
              <option value="all">{m.filterAll}</option>
              <option value="commercial">{m.filterCommercial}</option>
              <option value="freemium">{m.filterFreemium}</option>
              <option value="oss">{m.filterOss}</option>
              <option value="quote">{m.filterQuote}</option>
            </select>
          </div>
          <span style={{ fontSize: 13, color: "var(--cw-ink-muted)", whiteSpace: "nowrap" }}>{fmt(m.resultsCount, { count: filtered.length })}</span>
          <div className="cw-view-switch" role="group" aria-label="View">
            <button type="button" aria-pressed={view === "cards"} onClick={() => setView("cards")}>{m.viewCards}</button>
            <button type="button" aria-pressed={view === "table"} onClick={() => setView("table")}>{m.viewTable}</button>
          </div>
          {(query || cat !== "all" || model !== "all") && (
            <button type="button" className="cw-btn cw-btn-ghost cw-btn-sm" onClick={() => { setQuery(""); setCat("all"); setModel("all"); setPage(1); }}>{m.resetFilters}</button>
          )}
        </div>

        {pageItems.length === 0 ? (
          <div className="cw-panel" style={{ textAlign: "center" }}><p>{m.emptyResults}</p></div>
        ) : view === "cards" ? (
          <div className="cw-grid-3">
            {pageItems.map((it) => {
              const pt = priceTag(it);
              const picked = compareSlugs.includes(it.slug);
              return (
                <article key={it.slug} className="cw-card">
                  <a className="cw-card-shot" href={localizePath(`/tools/${it.slug}`, locale)}>
                    <img src={previewPath(it.slug)} alt={`${it.name} preview`} width={640} height={400} loading="lazy" />
                  </a>
                  <div className="cw-card-head">
                    <div className="cw-plat-cell">
                      <img className="cw-item-logo" src={logoPath(it.slug)} alt="" width={24} height={24} loading="lazy" />
                      <a className="cw-item-name" href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a>
                    </div>
                    <span className={`cw-price-num ${pt.oss ? "is-oss" : ""}`}>{pt.text}</span>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <span className="cw-pill">{catLabel(it.cat, m)}</span>
                    <span className={`cw-pill ${it.model === "oss" ? "cw-pill-moss" : it.rate ? "cw-pill-ochre" : ""}`}>{unitLabel(it.rate, it.model, m)}</span>
                    {it.rate?.freeTier && <span className="cw-pill cw-pill-moss">{m.freeTierBadge}</span>}
                  </div>
                  <p>{it.rate?.note || it.desc}</p>
                  <div className="cw-card-foot">
                    <button type="button" className="cw-btn cw-btn-outline cw-btn-sm" onClick={() => toggleCompare(it.slug)}>{picked ? m.comparedBtn : m.compareBtn}</button>
                    <a className="cw-btn cw-btn-ghost cw-btn-sm" href={localizePath(`/tools/${it.slug}`, locale)}>{m.details} →</a>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="cw-table-wrap">
            <table className="cw-table">
              <thead><tr><th>{m.colPlatform}</th><th>{m.colCategory}</th><th>{m.colBilling}</th><th>{m.colEstimate}</th><th>{m.colAction}</th></tr></thead>
              <tbody>
                {pageItems.map((it) => {
                  const pt = priceTag(it); const picked = compareSlugs.includes(it.slug);
                  return (
                    <tr key={it.slug}>
                      <td><div className="cw-plat-cell"><img className="cw-item-logo" src={logoPath(it.slug)} alt="" width={24} height={24} loading="lazy" /><a className="cw-item-name" href={localizePath(`/tools/${it.slug}`, locale)}>{it.name}</a></div></td>
                      <td>{catLabel(it.cat, m)}</td>
                      <td>{unitLabel(it.rate, it.model, m)}</td>
                      <td className={`cw-price-num ${pt.oss ? "is-oss" : ""}`}>{pt.text}</td>
                      <td><div style={{ display: "flex", gap: 6 }}><button type="button" className="cw-btn cw-btn-outline cw-btn-sm" onClick={() => toggleCompare(it.slug)}>{picked ? m.comparedBtn : m.compareBtn}</button><a className="cw-btn cw-btn-ghost cw-btn-sm" href={localizePath(`/tools/${it.slug}`, locale)}>{m.details}</a></div></td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {totalPages > 1 && (
          <nav className="cw-pagination" aria-label="Pagination">
            <button type="button" className="cw-btn cw-btn-outline cw-btn-sm" disabled={safePage <= 1} onClick={() => setPage(safePage - 1)}>←</button>
            <span className="cw-mono" style={{ fontSize: 13 }}>{safePage} / {totalPages}</span>
            <button type="button" className="cw-btn cw-btn-outline cw-btn-sm" disabled={safePage >= totalPages} onClick={() => setPage(safePage + 1)}>→</button>
          </nav>
        )}

        {compareSlugs.length > 0 && (
          <div className="cw-compare-tray">
            <span>{fmt(m.compareTray, { count: compareSlugs.length })}</span>
            {compareSlugs.length >= 2 && <a className="cw-btn cw-btn-moss cw-btn-sm" href={localizePath(`/compare/${compareSlugs[0]}-vs-${compareSlugs[1]}`, locale)}>{m.openCompare}</a>}
            <button type="button" className="cw-btn cw-btn-outline cw-btn-sm" style={{ color: "#1a2421" }} onClick={() => setCompareSlugs([])}>{m.clearCompare}</button>
          </div>
        )}

        {discovered.length > 0 && (
          <section className="cw-band">
            <div className="cw-section-head"><div><h2>{m.discoveryTitle}</h2><p>{m.discoverySub}</p></div></div>
            <div className="cw-grid-3">
              {discovered.map((d) => (
                <a key={d.slug} className="cw-card" href={d.githubUrl} target="_blank" rel="noopener noreferrer">
                  <div style={{ display: "flex", justifyContent: "space-between", gap: 8 }}>
                    <span className="cw-pill cw-pill-moss">{d.license}</span>
                    <span className="cw-mono" style={{ fontSize: 12, color: "var(--cw-ink-muted)" }}>{fmt(m.ossStars, { stars: d.stars.toLocaleString("en-US") })}</span>
                  </div>
                  <h3>{d.name}</h3>
                  <p>{d.description}</p>
                </a>
              ))}
            </div>
          </section>
        )}

        <section className="cw-band">
          <div className="cw-section-head"><div><h2>{m.featuredCompareTitle}</h2><p>{m.featuredCompareSub}</p></div><a className="cw-btn cw-btn-ghost cw-btn-sm" href={localizePath("/compare", locale)}>{m.viewAll} →</a></div>
          <div className="cw-grid-3">{COMPARE_PAIRS.slice(0, 6).map((p) => <a key={p.slug} className="cw-card" href={localizePath(`/compare/${p.slug}`, locale)}><h3>{p.title}</h3><p>{p.focus}</p></a>)}</div>
        </section>

        <section className="cw-band">
          <div className="cw-section-head"><div><h2>{m.featuredBudgetTitle}</h2><p>{m.featuredBudgetSub}</p></div><a className="cw-btn cw-btn-ghost cw-btn-sm" href={localizePath("/budget", locale)}>{m.viewAll} →</a></div>
          <div className="cw-grid-3">{BUDGET_SCENARIOS.slice(0, 6).map((s) => <a key={s.slug} className="cw-card" href={localizePath(`/budget/${s.slug}`, locale)}><span className="cw-pill cw-pill-ochre" style={{ alignSelf: "flex-start" }}>{s.sites}S · {s.bookings}B · {s.cycle}</span><h3>{s.title}</h3><p>{s.persona}</p></a>)}</div>
        </section>

        <section className="cw-band">
          <div className="cw-section-head"><div><h2>{m.featuredGuidesTitle}</h2><p>{m.featuredGuidesSub}</p></div><a className="cw-btn cw-btn-ghost cw-btn-sm" href={localizePath("/guides", guideLoc)}>{m.viewAll} →</a></div>
          <div className="cw-grid-2">{GUIDES.map((g) => <a key={g.slug} className="cw-card" href={localizePath(`/guides/${g.slug}`, guideLoc)}><h3>{g.title}</h3><p>{g.summary}</p></a>)}</div>
        </section>
      </main>
    </>
  );
}
