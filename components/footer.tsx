import Link from "next/link";
import { SITE, PAGES } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-ink pb-24 pt-14 text-white/70 lg:pb-10">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 md:grid-cols-3">
        <div>
          <div className="font-[family-name:var(--font-head)] text-2xl font-bold text-white">{SITE.brandAr}</div>
          <div className="latin mt-1 text-xs text-gold">{SITE.brandEn}</div>
          <p className="mt-4 text-sm leading-7">صفحة تعريفية بمشروعات معمار المرشدي — أسعار وأنظمة سداد ومساحات متاحة.</p>
        </div>
        <div>
          <div className="font-bold text-white">المشروعات</div>
          <ul className="mt-4 grid gap-2 text-sm">
            {PAGES.map((p) => (
              <li key={p.slug}><Link href={`/${p.slug}`} className="hover:text-gold">{p.projects.map((x) => x.nameAr).join(" و ")}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-bold text-white">تواصل</div>
          <a href={`tel:${SITE.phoneIntl}`} className="mt-4 block text-lg font-bold text-white" dir="ltr">{SITE.phone}</a>
          <Link href="/privacy" className="mt-3 block text-sm hover:text-gold">سياسة الخصوصية وإخلاء المسؤولية</Link>
        </div>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/10 px-4 pt-6 text-xs leading-6 text-white/50 sm:px-6">
        <p>
          <b className="text-white/70">إفصاح:</b> هذا الموقع يديره فريق تسويق ومبيعات عقاري مستقل، وليس الموقع الرسمي لشركة معمار المرشدي (Morshedy Group). جميع العلامات التجارية والأسماء ملك لأصحابها.
        </p>
        <p className="mt-2">
          <b className="text-white/70">أسعار استرشادية:</b> الأسعار والمساحات وأنظمة السداد المعروضة استرشادية وقابلة للتغيير في أي وقت حسب سياسة المطور والوحدات المتاحة، والصور للتوضيح فقط.
        </p>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <span>© {new Date().getFullYear()} جميع الحقوق محفوظة</span>
          <a href={SITE.agencyUrl} target="_blank" rel="nofollow noopener" className="text-white/40 hover:text-white/70">Designed &amp; Managed by One Click</a>
        </div>
      </div>
    </footer>
  );
}
