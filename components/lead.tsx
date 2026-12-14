"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { X, Loader2, Send } from "lucide-react";
import { SITE, waLink } from "@/lib/site";

// ---------- tracking ----------
type Gtag = (...a: unknown[]) => void;
export function track(kind: "form" | "whatsapp" | "call", label?: string) {
  const w = window as unknown as { gtag?: Gtag };
  const sendTo = SITE.conversions[kind];
  if (w.gtag && sendTo) w.gtag("event", "conversion", { send_to: sendTo, event_label: label });
}

// ---------- context ----------
type Opts = { source: string; units?: string[]; unit?: string; title?: string; sub?: string; cta?: string; project?: string };
type Ctx = { open: (o: Opts) => void };
const LeadCtx = createContext<Ctx>({ open: () => {} });
export const useLead = () => useContext(LeadCtx);

let typing = false;

export function LeadProvider({ children }: { children: React.ReactNode }) {
  const [opts, setOpts] = useState<Opts | null>(null);
  const shown = useRef(false);
  const autoUnits = useRef<string[]>([]);

  const open = useCallback((o: Opts) => {
    shown.current = true;
    try { sessionStorage.setItem("lead-popup", "1"); } catch {}
    setOpts(o);
  }, []);

  // auto popup: 16s or 55% scroll, once per session, never while typing
  useEffect(() => {
    try { if (sessionStorage.getItem("lead-popup")) shown.current = true; } catch {}
    const el = document.querySelector("[data-popup-units]");
    autoUnits.current = el?.getAttribute("data-popup-units")?.split("|").filter(Boolean) ?? [];
    const project = el?.getAttribute("data-popup-project") ?? "";
    const fire = () => {
      if (shown.current || typing) return;
      open({ source: "auto-popup", units: autoUnits.current, project, title: "احصل على آخر الأسعار والمتاح", sub: "سيب رقمك ومستشار المبيعات هيكلمك بالأسعار وأنظمة السداد", cta: "ابعتلي الأسعار" });
    };
    const t = setTimeout(fire, 16000);
    const onScroll = () => {
      const h = document.documentElement;
      if ((h.scrollTop + h.clientHeight) / h.scrollHeight > 0.55) fire();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { clearTimeout(t); window.removeEventListener("scroll", onScroll); };
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = opts ? "hidden" : "";
  }, [opts]);

  return (
    <LeadCtx.Provider value={{ open }}>
      {children}
      {opts && (
        <div className="fixed inset-0 z-[80] flex items-end sm:items-center justify-center bg-ink/70 backdrop-blur-sm p-0 sm:p-4" onClick={() => setOpts(null)}>
          <div className="relative w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-2xl sm:cut p-6 sm:p-8 shadow-2xl max-h-[92vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <button aria-label="إغلاق" onClick={() => setOpts(null)} className="absolute top-4 left-4 grid size-9 place-items-center rounded-full bg-cream text-ink hover:bg-sand">
              <X className="size-5" />
            </button>
            <span className="eyebrow">{opts.project || SITE.brandAr}</span>
            <h3 className="mt-2 text-2xl font-bold text-deep">{opts.title ?? "سجّل اهتمامك"}</h3>
            <p className="mt-2 text-sm text-ink/70">{opts.sub ?? "سيب بياناتك وهنكلمك بالأسعار والمساحات المتاحة"}</p>
            <div className="mt-5">
              <LeadForm source={opts.source} units={opts.units} defaultUnit={opts.unit} cta={opts.cta} project={opts.project} />
            </div>
          </div>
        </div>
      )}
    </LeadCtx.Provider>
  );
}

// ---------- button ----------
export function LeadButton({ children, className, ...o }: Opts & { children: React.ReactNode; className?: string }) {
  const { open } = useLead();
  return (
    <button type="button" onClick={() => open(o)} className={className}>
      {children}
    </button>
  );
}

// ---------- form ----------
function getParams() {
  if (typeof window === "undefined") return {};
  const p = new URLSearchParams(window.location.search);
  const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid"];
  const out: Record<string, string> = {};
  keys.forEach((k) => { const v = p.get(k); if (v) out[k] = v; });
  return out;
}

export function LeadForm({ source, units = [], defaultUnit, cta = "احجز استشارتك", project, dark = false }: { source: string; units?: string[]; defaultUnit?: string; cta?: string; project?: string; dark?: boolean }) {
  const router = useRouter();
  const [unit, setUnit] = useState(defaultUnit ?? units[0] ?? "");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [hp, setHp] = useState("");
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (hp) return;
    const clean = phone.replace(/[^\d+]/g, "");
    if (name.trim().length < 2) return setErr("من فضلك اكتب اسمك");
    if (clean.replace("+", "").length < 10) return setErr("من فضلك اكتب رقم موبايل صحيح");
    setErr("");
    setLoading(true);
    const page = typeof window !== "undefined" ? window.location.pathname : "";
    const msg = `مرحبًا، أنا ${name} — مهتم بـ ${project ?? SITE.brandAr}${unit ? ` (${unit})` : ""}. رقمي: ${clean}`;
    track("form", source);
    if (!SITE.web3formsKey) {
      window.open(waLink(msg), "_blank");
      setLoading(false);
      router.push("/thank-you");
      return;
    }
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: SITE.web3formsKey,
          subject: `ليد جديد — ${project ?? SITE.brandAr}${unit ? ` — ${unit}` : ""}`,
          from_name: "Morshedy Landing",
          name, phone: clean, project: project ?? "", unit, source, page,
          ...getParams(),
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error();
      router.push("/thank-you");
    } catch {
      window.open(waLink(msg), "_blank");
      router.push("/thank-you");
    } finally {
      setLoading(false);
    }
  };

  const field = dark
    ? "w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3.5 text-white placeholder:text-white/50 outline-none focus:border-gold"
    : "w-full rounded-xl border border-ink/10 bg-cream px-4 py-3.5 text-ink placeholder:text-ink/40 outline-none focus:border-cta";

  return (
    <form onSubmit={submit} className="space-y-3" onFocus={() => (typing = true)} onBlur={() => (typing = false)}>
      {units.length > 0 && (
        <div className="grid grid-cols-2 gap-2">
          {units.map((u) => (
            <button
              type="button"
              key={u}
              onClick={() => setUnit(u)}
              className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                unit === u
                  ? "border-cta bg-cta text-white"
                  : dark ? "border-white/15 text-white/80 hover:border-gold" : "border-ink/10 bg-white text-ink/80 hover:border-cta"
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      )}
      <input className={field} placeholder="الاسم" value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" />
      <input className={field} placeholder="رقم الموبايل" inputMode="tel" dir="rtl" value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" />
      <input className="hidden" tabIndex={-1} autoComplete="off" value={hp} onChange={(e) => setHp(e.target.value)} name="botcheck" aria-hidden />
      {err && <p className={`text-sm ${dark ? "text-gold" : "text-red-600"}`}>{err}</p>}
      <button disabled={loading} className="flex w-full items-center justify-center gap-2 rounded-xl bg-cta px-5 py-4 font-bold text-white transition hover:bg-cta-2 disabled:opacity-70">
        {loading ? <Loader2 className="size-5 animate-spin" /> : <Send className="size-5 -scale-x-100" />}
        {cta}
      </button>
      <p className={`text-center text-xs ${dark ? "text-white/50" : "text-ink/50"}`}>بياناتك آمنة ولن تُستخدم إلا للتواصل معك بخصوص طلبك</p>
    </form>
  );
}
