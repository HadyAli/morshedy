"use client";

import { useMemo, useState } from "react";
import { LeadButton } from "@/components/lead";

const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ",");

export default function Calculator({ start, plans, project }: { start: number; plans: { title: string; down: string; years: string }[]; project: string }) {
  const [planIdx, setPlanIdx] = useState(0);
  const [price, setPrice] = useState(start);
  const plan = plans[planIdx];
  const downPct = parseFloat(plan.down) / 100;
  const years = parseFloat(plan.years);
  const r = useMemo(() => {
    const down = price * downPct;
    const rest = price - down;
    return { down, quarterly: rest / (years * 4), monthly: rest / (years * 12) };
  }, [price, downPct, years]);
  const max = Math.round(start * 3.5);

  return (
    <div className="cut rounded-2xl bg-white p-6 sm:p-8 text-ink shadow-2xl">
      <h4 className="text-lg font-bold text-deep">احسب قسطك في {project}</h4>
      {plans.length > 1 && (
        <div className="mt-4 grid grid-cols-2 gap-2">
          {plans.map((p, i) => (
            <button key={p.title} onClick={() => setPlanIdx(i)} className={`rounded-xl border px-3 py-2 text-sm font-semibold ${i === planIdx ? "border-cta bg-cta text-white" : "border-ink/10 bg-cream text-ink/80"}`}>
              {p.title} — {p.down}
            </button>
          ))}
        </div>
      )}
      <label className="mt-5 block text-sm text-ink/60">سعر الوحدة التقريبي</label>
      <div className="mt-1 text-2xl font-bold text-deep">{fmt(price)} <span className="text-base font-medium">جنيه</span></div>
      <input type="range" min={start} max={max} step={50000} value={price} onChange={(e) => setPrice(+e.target.value)} className="mt-3 w-full accent-[var(--color-cta)]" />
      <div className="mt-5 grid grid-cols-3 gap-3 text-center">
        <div className="rounded-xl bg-tint p-3">
          <div className="text-xs text-ink/60">المقدم {plan.down}</div>
          <div className="mt-1 font-bold text-deep">{fmt(r.down)}</div>
        </div>
        <div className="rounded-xl bg-tint p-3">
          <div className="text-xs text-ink/60">قسط ربع سنوي</div>
          <div className="mt-1 font-bold text-deep">{fmt(r.quarterly)}</div>
        </div>
        <div className="rounded-xl bg-tint p-3">
          <div className="text-xs text-ink/60">ما يعادل شهريًا</div>
          <div className="mt-1 font-bold text-deep">{fmt(r.monthly)}</div>
        </div>
      </div>
      <p className="mt-3 text-xs text-ink/50">حساب تقريبي على {plan.years} سنوات بدون فوائد، والأرقام النهائية حسب الوحدة وعرض المطور.</p>
      <LeadButton source="calculator" project={project} title={`خطة سداد مفصلة — ${project}`} sub="هنبعتلك جدول السداد الفعلي للوحدة المناسبة لميزانيتك" cta="ابعتلي خطة السداد" className="mt-5 w-full rounded-xl bg-cta py-3.5 font-bold text-white hover:bg-cta-2">
        اطلب خطة السداد الفعلية
      </LeadButton>
    </div>
  );
}
