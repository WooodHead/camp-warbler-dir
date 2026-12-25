import { useEffect, useState } from "react";
import { CATEGORIES, items, pricedItems } from "../lib/catalog";
import { FEATURED_PRICE_USD, PRO_PRICE_USD, PROD_ORIGIN, PRODUCT_ID, WINDSEED_ORIGIN } from "../lib/constants";
import { fmt } from "../lib/i18n";
import type { Messages } from "../lib/i18n/en";
import { localizePath, type SiteLocale } from "../lib/i18n-prefix-seo";
import { catLabel } from "../lib/labels";

async function startGuestCheckout(planSlug: "pro" | "featured"): Promise<void> {
  const resp = await fetch(`${WINDSEED_ORIGIN}/api/account/guest-checkout`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ productId: PRODUCT_ID, planSlug }) });
  const data = (await resp.json()) as { checkoutUrl?: string; url?: string };
  const dest = data.checkoutUrl || data.url;
  if (dest) window.location.href = dest;
}

export function PricingView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [busy, setBusy] = useState("");
  const buy = async (plan: "pro" | "featured") => { setBusy(plan); try { await startGuestCheckout(plan); } finally { setBusy(""); } };
  return (
    <main className="cw-main" style={{ paddingTop: 26 }}>
      <div style={{ marginBottom: 24 }}><h1 style={{ fontSize: "clamp(28px, 3vw, 38px)", marginBottom: 8 }}>{m.pricingTitle}</h1><p style={{ color: "var(--cw-ink-muted)", margin: 0 }}>{m.pricingSub}</p></div>
      <div className="cw-grid-3">
        <div className="cw-panel"><span className="cw-pill">{m.pricingOneTime}</span><h2 style={{ fontSize: 20, margin: "10px 0 6px" }}>{m.pricingFreeTitle}</h2><div className="cw-mono" style={{ fontSize: 30, fontWeight: 700, marginBottom: 10 }}>$0</div><p style={{ color: "var(--cw-ink-muted)" }}>{fmt(m.pricingFreeDesc, { total: items.length })}</p><a className="cw-btn cw-btn-outline" href="/api/export/workbook?mode=sample">{m.pricingFreeCta}</a></div>
        <div className="cw-panel" style={{ borderColor: "var(--cw-moss)", borderTop: "4px solid var(--cw-moss)" }}><span className="cw-pill cw-pill-moss">{m.pricingOneTime}</span><h2 style={{ fontSize: 20, margin: "10px 0 6px" }}>{m.pricingProTitle}</h2><div className="cw-mono" style={{ fontSize: 30, fontWeight: 700, marginBottom: 10 }}>${PRO_PRICE_USD}</div><p style={{ color: "var(--cw-ink-muted)" }}>{fmt(m.pricingProDesc, { count: pricedItems.length })}</p><button type="button" className="cw-btn cw-btn-moss" disabled={busy === "pro"} onClick={() => buy("pro")}>{fmt(m.pricingProCta, { price: `$${PRO_PRICE_USD}` })}</button></div>
        <div className="cw-panel"><span className="cw-pill cw-pill-ochre">{m.pricingOneTime}</span><h2 style={{ fontSize: 20, margin: "10px 0 6px" }}>{m.pricingFeatTitle}</h2><div className="cw-mono" style={{ fontSize: 30, fontWeight: 700, marginBottom: 10 }}>${FEATURED_PRICE_USD}</div><p style={{ color: "var(--cw-ink-muted)" }}>{m.pricingFeatDesc}</p><button type="button" className="cw-btn cw-btn-outline" disabled={busy === "featured"} onClick={() => buy("featured")}>{fmt(m.pricingFeatCta, { price: `$${FEATURED_PRICE_USD}` })}</button></div>
      </div>
      <p className="cw-note-muted" style={{ marginTop: 18 }}><a style={{ color: "var(--cw-moss)" }} href={localizePath("/export", locale)}>{m.navExport}</a> · <a style={{ color: "var(--cw-moss)" }} href={localizePath("/submit", locale)}>{m.navSubmit}</a></p>
    </main>
  );
}

export function ExportView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [active, setActive] = useState(false);
  const [sites, setSites] = useState(75); const [bookings, setBookings] = useState(200);
  const [cycle, setCycle] = useState<"annual" | "monthly">("annual");
  useEffect(() => { fetch("/api/account/overview").then((r) => r.json()).then((d: unknown) => { if ((d as { active?: boolean }).active) setActive(true); }).catch(() => {}); }, []);
  const signInUrl = `${WINDSEED_ORIGIN}/api/account/google/start?returnTo=${encodeURIComponent(`${PROD_ORIGIN}${localizePath("/export", locale)}`)}`;
  return (
    <main className="cw-main" style={{ paddingTop: 26 }}>
      <h1 style={{ fontSize: "clamp(26px, 3vw, 36px)", marginBottom: 8 }}>{m.exportTitle}</h1>
      <p style={{ color: "var(--cw-ink-muted)", margin: "0 0 22px" }}>{m.exportSub}</p>
      <div className="cw-panel" style={{ marginBottom: 20 }}>
        <div className="cw-form-grid">
          <label className="cw-field"><span>{m.stripSites}</span><input className="cw-input" type="number" min={1} max={5000} value={sites} onChange={(e) => setSites(Math.max(1, Number(e.target.value) || 1))} /></label>
          <label className="cw-field"><span>{m.stripBookings}</span><input className="cw-input" type="number" min={0} max={50000} value={bookings} onChange={(e) => setBookings(Math.max(0, Number(e.target.value) || 0))} /></label>
        </div>
        <div className="cw-cycle" style={{ maxWidth: 260 }}><button type="button" aria-pressed={cycle === "annual"} onClick={() => setCycle("annual")}>{m.cycleAnnual}</button><button type="button" aria-pressed={cycle === "monthly"} onClick={() => setCycle("monthly")}>{m.cycleMonthly}</button></div>
      </div>
      <div className="cw-grid-2">
        <div className="cw-panel"><h2 style={{ fontSize: 20, marginBottom: 8 }}>{m.exportSampleHeading}</h2><p style={{ color: "var(--cw-ink-muted)" }}>{m.exportSampleBody}</p><a className="cw-btn cw-btn-outline" href={`/api/export/workbook?mode=sample&sites=${sites}&bookings=${bookings}&cycle=${cycle}`}>{m.calcSampleBtn}</a></div>
        <div className="cw-panel" style={{ borderColor: "var(--cw-moss)" }}><h2 style={{ fontSize: 20, marginBottom: 8 }}>{fmt(m.exportProHeading, { count: pricedItems.length })}</h2><p style={{ color: "var(--cw-ink-muted)" }}>{m.exportProBody}</p>{active ? <a className="cw-btn cw-btn-moss" href={`/api/export/workbook?mode=pro&sites=${sites}&bookings=${bookings}&cycle=${cycle}`}>{m.exportDownloadPro}</a> : <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}><button type="button" className="cw-btn cw-btn-moss" onClick={() => startGuestCheckout("pro")}>{fmt(m.exportUnlockPro, { price: `$${PRO_PRICE_USD}` })}</button><a className="cw-btn cw-btn-outline" href={signInUrl}>{m.accountSignIn}</a></div>}</div>
      </div>
    </main>
  );
}

export function SubmitView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [name, setName] = useState(""); const [url, setUrl] = useState("");
  const [category, setCategory] = useState("park-pms"); const [model, setModel] = useState("commercial");
  const [price, setPrice] = useState(""); const [email, setEmail] = useState("");
  const [summary, setSummary] = useState(""); const [tier, setTier] = useState<"free" | "featured">("free");
  const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  const signInUrl = `${WINDSEED_ORIGIN}/api/account/google/start?returnTo=${encodeURIComponent(`${PROD_ORIGIN}${localizePath("/submit", locale)}`)}`;
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setMsg(""); setErr("");
    if (!url.startsWith("https://") || name.trim().length < 2 || summary.trim().length < 10) { setErr(m.submitErr); return; }
    const resp = await fetch("/api/submissions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ toolName: name.trim(), website: url.trim(), category, pricingModel: model, startingPrice: price.trim(), contactEmail: email.trim(), summary: summary.trim(), tier }) });
    const data = (await resp.json().catch(() => ({}))) as { ok?: boolean; id?: string };
    if (!resp.ok || !data.ok) { setErr(m.submitErr); return; }
    setMsg(fmt(m.submitOk, { id: data.id || "ok" }));
    if (tier === "featured") await startGuestCheckout("featured");
  };
  return (
    <main className="cw-main" style={{ paddingTop: 26 }}>
      <div className="cw-panel" style={{ maxWidth: 740, margin: "0 auto" }}>
        <h1 style={{ fontSize: "clamp(26px, 3vw, 34px)", marginBottom: 8 }}>{m.submitTitle}</h1>
        <p style={{ color: "var(--cw-ink-muted)", margin: "0 0 18px" }}>{m.submitSub}</p>
        <form onSubmit={submit}>
          <div className="cw-form-grid">
            <label className="cw-field"><span>{m.submitName}</span><input className="cw-input" required value={name} onChange={(e) => setName(e.target.value)} /></label>
            <label className="cw-field"><span>{m.submitUrl}</span><input className="cw-input" required type="url" placeholder="https://" value={url} onChange={(e) => setUrl(e.target.value)} /></label>
            <label className="cw-field"><span>{m.submitCategory}</span><select className="cw-select" value={category} onChange={(e) => setCategory(e.target.value)}>{CATEGORIES.map((c) => <option key={c} value={c}>{catLabel(c, m)}</option>)}</select></label>
            <label className="cw-field"><span>{m.submitModel}</span><select className="cw-select" value={model} onChange={(e) => setModel(e.target.value)}><option value="commercial">{m.modelCommercial}</option><option value="freemium">{m.modelFreemium}</option><option value="oss">{m.modelOss}</option><option value="quote">{m.modelQuote}</option></select></label>
            <label className="cw-field"><span>{m.submitPrice}</span><input className="cw-input" value={price} onChange={(e) => setPrice(e.target.value)} /></label>
            <label className="cw-field"><span>{m.submitEmail}</span><input className="cw-input" required type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
          </div>
          <label className="cw-field"><span>{m.submitSummary}</span><textarea className="cw-input" style={{ height: 96, padding: 10 }} required value={summary} onChange={(e) => setSummary(e.target.value)} /></label>
          <label className="cw-field"><span>{m.submitTier}</span><select className="cw-select" value={tier} onChange={(e) => setTier(e.target.value as "free" | "featured")}><option value="free">{m.submitTierFree}</option><option value="featured">{fmt(m.submitTierFeatured, { price: `$${FEATURED_PRICE_USD}` })}</option></select></label>
          {err && <p style={{ color: "#b91c1c" }}>{err}</p>}{msg && <p style={{ color: "var(--cw-moss)" }}>{msg}</p>}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}><button type="submit" className="cw-btn cw-btn-moss">{m.submitBtn}</button><a className="cw-btn cw-btn-outline" href={signInUrl}>{m.accountSignIn}</a></div>
        </form>
      </div>
    </main>
  );
}

export function AccountView({ locale, m }: { locale: SiteLocale; m: Messages }) {
  const [ov, setOv] = useState<{ loggedIn?: boolean; active?: boolean; email?: string }>({});
  const [presets, setPresets] = useState<Array<{ id: string; label: string; sites: number; bookings: number; cycle: string }>>([]);
  useEffect(() => {
    fetch("/api/account/overview").then((r) => r.json()).then((d: unknown) => setOv(d as { loggedIn?: boolean; active?: boolean; email?: string })).catch(() => {});
    fetch("/api/presets").then((r) => r.json()).then((d: unknown) => { const o = d as { presets?: Array<{ id: string; label: string; sites: number; bookings: number; cycle: string }> }; if (Array.isArray(o.presets)) setPresets(o.presets); }).catch(() => {});
  }, []);
  const signInUrl = `${WINDSEED_ORIGIN}/api/account/google/start?returnTo=${encodeURIComponent(`${PROD_ORIGIN}${localizePath("/account", locale)}`)}`;
  const signOut = async () => { await fetch("/api/account/logout", { method: "POST" }); window.location.reload(); };
  return (
    <main className="cw-main" style={{ paddingTop: 26 }}>
      <div className="cw-panel" style={{ maxWidth: 740, margin: "0 auto" }}>
        <h1 style={{ fontSize: "clamp(26px, 3vw, 34px)", marginBottom: 8 }}>{m.accountTitle}</h1>
        <p style={{ color: "var(--cw-ink-muted)", margin: "0 0 18px" }}>{m.accountSub}</p>
        {ov.loggedIn ? (
          <div>
            <p><strong>{ov.email}</strong> — {ov.active ? m.accountActive : m.accountInactive}</p>
            <div style={{ display: "flex", gap: 8, marginBottom: 20 }}><a className="cw-btn cw-btn-moss" href={localizePath("/export", locale)}>{m.navExport}</a><button type="button" className="cw-btn cw-btn-outline" onClick={signOut}>{m.accountSignOut}</button></div>
            <h2 style={{ fontSize: 18, marginBottom: 10 }}>{m.accountPresets}</h2>
            {presets.length === 0 ? <p style={{ color: "var(--cw-ink-muted)" }}>{m.accountNoPresets}</p> : <ul>{presets.map((p) => <li key={p.id}><a style={{ color: "var(--cw-moss)" }} href={localizePath(`/?sites=${p.sites}&bookings=${p.bookings}&cycle=${p.cycle}`, locale)}>{p.label} ({p.sites}S · {p.bookings}B · {p.cycle})</a></li>)}</ul>}
          </div>
        ) : (
          <div><p style={{ color: "var(--cw-ink-muted)" }}>{m.accountSignedOut}</p><a className="cw-btn cw-btn-moss" href={signInUrl}>{m.accountSignIn}</a></div>
        )}
      </div>
    </main>
  );
}

export function InfoPageView({ kind, locale, m }: { kind: "privacy" | "terms" | "refund" | "media-credits"; locale: SiteLocale; m: Messages }) {
  const titles = { privacy: m.footerPrivacy, terms: m.footerTerms, refund: m.footerRefund, "media-credits": m.footerMediaCredits };
  const bodies = {
    privacy: "CampWarbler stores only minimal first-party session cookies when you sign in via Google on windseed.app, plus optional saved park presets and vendor submissions.",
    terms: "All pricing figures on CampWarbler are informational software references checked against public pages. Verify final contract terms directly with each vendor. This site does not provide land-use, zoning, or campground permitting legal advice, electrical/septic/water-utility code certification, fire safety certification, or PCI-DSS sign-off.",
    refund: "One-time digital workbook and featured review orders are processed by Dodo Payments via windseed.app. Contact support through the feedback form within 14 days if a file fails to download or contains a verified defect.",
    "media-credits": "Vendor logos and website preview captures are fetched from public product sites and GitHub OpenGraph cards and stored locally for reliable, fast loading. Trademarks belong to their respective owners.",
  };
  return <main className="cw-main" style={{ paddingTop: 26 }}><div className="cw-panel cw-prose" style={{ maxWidth: 740, margin: "0 auto" }}><p style={{ margin: "0 0 12px" }}><a className="cw-btn cw-btn-ghost cw-btn-sm" href={localizePath("/", locale)}>← {m.infoBack}</a></p><h1 style={{ marginBottom: 14 }}>{titles[kind]}</h1><p>{bodies[kind]}</p></div></main>;
}
